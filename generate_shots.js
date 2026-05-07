#!/usr/bin/env node
/**
 * fal.ai Kling shot generator for UGC ad production.
 *
 * Usage:
 *   node generate_shots.js outputs/my_ad.md
 *   node generate_shots.js outputs/my_ad.md --shots 1,3,5
 *   node generate_shots.js outputs/my_ad.md --yes
 */

const fs = require("fs");
const path = require("path");
const readline = require("readline");

// ── .env loader ────────────────────────────────────────────────────────────────

function loadEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq < 1) continue;
    const key = t.slice(0, eq).trim();
    const val = t.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

// ── Markdown parser ────────────────────────────────────────────────────────────

function parseShots(mdContent) {
  // Find the KLING 3.0 PROMPTS section
  const sectionMatch = mdContent.match(/## KLING 3\.0 PROMPTS\n([\s\S]*?)(?=\n## |\n---\n##|$)/);
  if (!sectionMatch) throw new Error("Section '## KLING 3.0 PROMPTS' not found in file.");

  const section = sectionMatch[1];
  const shots = [];

  // Split on each ### SHOT N
  const shotBlocks = section.split(/(?=### SHOT \d+)/i).filter((b) => /### SHOT \d+/i.test(b));

  for (const block of shotBlocks) {
    const titleMatch = block.match(/### (SHOT (\d+)[^\n]*)/i);
    if (!titleMatch) continue;
    const shotNumber = parseInt(titleMatch[2], 10);
    const shotName = titleMatch[1].replace(/SHOT \d+ — /i, "").trim();

    // Extract the code block content
    const codeMatch = block.match(/```\n([\s\S]*?)```/);
    if (!codeMatch) continue;
    const code = codeMatch[1];

    // Positive prompt: everything between "POSITIVE PROMPT:" and "NEGATIVE PROMPT:"
    const posMatch = code.match(/POSITIVE PROMPT:\s*\n([\s\S]*?)(?=\nNEGATIVE PROMPT:)/);
    const positive = posMatch ? posMatch[1].trim() : "";

    // Negative prompt: everything between "NEGATIVE PROMPT:" and "FAL.AI PARAMETERS:"
    const negMatch = code.match(/NEGATIVE PROMPT:\s*\n([\s\S]*?)(?=\nFAL\.AI PARAMETERS:)/);
    const negative = negMatch ? negMatch[1].trim() : "";

    // Parameters block
    const paramMatch = code.match(/FAL\.AI PARAMETERS:\s*\n([\s\S]*)$/);
    const params = paramMatch ? paramMatch[1] : "";

    function getParam(key) {
      const m = params.match(new RegExp(`^${key}:\\s*"?([^"\\n]+)"?`, "m"));
      return m ? m[1].trim() : null;
    }

    const endpointUrl = getParam("endpoint") || "";
    // Strip https://fal.run/ to get the model ID fal-client expects
    const modelId = endpointUrl.replace(/^https?:\/\/fal\.run\//, "");

    shots.push({
      number: shotNumber,
      name: shotName,
      positive,
      negative,
      endpoint: modelId,
      aspectRatio: getParam("aspect_ratio") || "9:16",
      duration: getParam("duration") || "5",
      cfgScale: parseFloat(getParam("cfg_scale") || "0.5"),
      cameraMotion: getParam("camera_motion") || "static",
      outputFile: getParam("OUTPUT FILE") || `shot${shotNumber}_v1.mp4`,
      imageUrl: null, // populated externally for image-to-video
    });
  }

  return shots;
}

// ── Reference image helpers ────────────────────────────────────────────────────

function findReferenceImage(refsDir, shotNumber) {
  const padded = String(shotNumber).padStart(2, "0");
  const candidates = [
    `shot_${padded}.jpg`, `shot_${padded}.jpeg`, `shot_${padded}.png`,
    `shot_${shotNumber}.jpg`, `shot_${shotNumber}.jpeg`, `shot_${shotNumber}.png`,
  ];
  for (const name of candidates) {
    const fullPath = path.join(refsDir, name);
    if (fs.existsSync(fullPath)) return fullPath;
  }
  return null;
}

async function uploadToFal(fal, imagePath) {
  const fileContent = fs.readFileSync(imagePath);
  const ext = path.extname(imagePath).slice(1).toLowerCase();
  const mimeType = ext === "png" ? "image/png" : "image/jpeg";
  const blob = new Blob([fileContent], { type: mimeType });
  const file = new File([blob], path.basename(imagePath), { type: mimeType });
  return await fal.storage.upload(file);
}

// ── Video downloader ───────────────────────────────────────────────────────────

async function downloadFile(url, destPath) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed: ${res.status} ${res.statusText}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buffer);
}

// ── Shot generator ─────────────────────────────────────────────────────────────

async function generateShot(fal, shot, outputDir) {
  const isImageToVideo = shot.endpoint.includes("image-to-video");

  const input = {
    prompt: shot.positive,
    negative_prompt: shot.negative,
    aspect_ratio: shot.aspectRatio,
    duration: shot.duration,
    cfg_scale: shot.cfgScale,
    camera_motion: shot.cameraMotion,
  };

  if (isImageToVideo && shot.imageUrl) {
    input.image_url = shot.imageUrl;
  } else if (isImageToVideo && !shot.imageUrl) {
    // No reference image provided — fall back to text-to-video
    console.log(`    ⚠  image-to-video requested but no image URL — falling back to text-to-video`);
    shot.endpoint = shot.endpoint.replace(
      "pro/image-to-video",
      "standard/text-to-video"
    );
  }

  process.stdout.write(`    Submitting...`);

  const result = await fal.subscribe(shot.endpoint, {
    input,
    logs: false,
    onQueueUpdate(update) {
      if (update.status === "IN_QUEUE") process.stdout.write(".");
      if (update.status === "IN_PROGRESS") process.stdout.write("▶");
    },
  });

  const videoUrl = result?.data?.video?.url;
  if (!videoUrl) throw new Error(`No video URL in response: ${JSON.stringify(result)}`);

  process.stdout.write(` downloading...`);
  const destPath = path.join(outputDir, shot.outputFile);
  await downloadFile(videoUrl, destPath);

  process.stdout.write(` ✓\n`);
  return destPath;
}

// ── CLI helpers ────────────────────────────────────────────────────────────────

function ask(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => rl.question(question, (ans) => { rl.close(); resolve(ans.trim().toLowerCase()); }));
}

function parseArgs(argv) {
  const args = { inputFile: null, shots: null, yes: false, key: null };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--yes" || a === "-y") { args.yes = true; }
    else if (a === "--shots" && argv[i + 1]) { args.shots = argv[++i]; }
    else if (a === "--key" && argv[i + 1]) { args.key = argv[++i]; }
    else if (!a.startsWith("--")) { args.inputFile = a; }
  }
  return args;
}

// ── Main ───────────────────────────────────────────────────────────────────────

async function main() {
  loadEnv();

  const args = parseArgs(process.argv);

  if (!args.inputFile) {
    console.error("Usage: node generate_shots.js <output_file.md> [--shots 1,3] [--yes]");
    process.exit(1);
  }

  // API key
  const falKey = args.key || process.env.FAL_KEY;
  if (!falKey) {
    console.error("ERROR: FAL_KEY not set. Add it to .env file or pass --key <your-key>");
    process.exit(1);
  }

  // Load fal client
  let falModule;
  try {
    falModule = require("@fal-ai/client");
  } catch {
    console.error("ERROR: @fal-ai/client not installed. Run: npm install");
    process.exit(1);
  }
  const fal = falModule.fal || falModule.default || falModule;
  fal.config({ credentials: falKey });

  // Read and parse input file
  const inputPath = path.resolve(args.inputFile);
  if (!fs.existsSync(inputPath)) {
    console.error(`ERROR: File not found: ${inputPath}`);
    process.exit(1);
  }

  const mdContent = fs.readFileSync(inputPath, "utf8");
  let allShots;
  try {
    allShots = parseShots(mdContent);
  } catch (e) {
    console.error(`ERROR: ${e.message}`);
    process.exit(1);
  }

  if (!allShots.length) {
    console.error("ERROR: No shots found in file.");
    process.exit(1);
  }

  // Filter by --shots if specified
  let shots = allShots;
  if (args.shots) {
    const requested = new Set(args.shots.split(",").map((n) => parseInt(n.trim(), 10)));
    shots = allShots.filter((s) => requested.has(s.number));
    if (!shots.length) {
      console.error(`ERROR: None of the requested shots (${args.shots}) found in file.`);
      process.exit(1);
    }
  }

  // Output directory: outputs/Videos/<ad_name>/
  const adName = path.basename(inputPath, ".md");
  const outputDir = path.join(__dirname, "outputs", "Videos", adName);
  const refsDir = path.join(outputDir, "references");
  fs.mkdirSync(outputDir, { recursive: true });

  // Scan for reference images and upload them to fal.ai storage
  const hasRefs = fs.existsSync(refsDir);
  if (hasRefs) {
    console.log("\n  Scanning references folder for images...");
    for (const s of shots) {
      const imgPath = findReferenceImage(refsDir, s.number);
      if (imgPath) {
        process.stdout.write(`  Uploading ${path.basename(imgPath)}...`);
        try {
          s.imageUrl = await uploadToFal(fal, imgPath);
          s.endpoint = s.endpoint.replace("standard/text-to-video", "pro/image-to-video");
          if (!s.endpoint.includes("image-to-video")) {
            s.endpoint = "fal-ai/kling-video/v1.6/pro/image-to-video";
          }
          process.stdout.write(` ✓\n`);
        } catch (e) {
          process.stdout.write(` failed (${e.message}) — will use text-to-video\n`);
        }
      }
    }
  }

  // Print plan
  const LINE = "─".repeat(60);
  console.log(`\n${LINE}`);
  console.log(`  Ad:      ${adName}`);
  console.log(`  Shots:   ${shots.length} of ${allShots.length} total`);
  console.log(`  Output:  ${outputDir}`);
  console.log(LINE);
  for (const s of shots) {
    const mode = s.imageUrl ? "image-to-video [ref ✓]" : "text-to-video [no ref]";
    console.log(`\n  Shot ${s.number} — ${s.name}`);
    console.log(`    mode:    ${mode}`);
    console.log(`    motion:  ${s.cameraMotion}  |  duration: ${s.duration}s`);
    console.log(`    output:  ${s.outputFile}`);
  }
  console.log(`\n${LINE}\n`);

  // Confirm
  if (!args.yes) {
    const ans = await ask(`  Submit ${shots.length} shot(s) to fal.ai? [y/N] `);
    if (ans !== "y") { console.log("Cancelled."); process.exit(0); }
    console.log();
  }

  // Generate
  const failed = [];
  for (const s of shots) {
    console.log(`→ Shot ${s.number} — ${s.name}`);
    try {
      const dest = await generateShot(fal, s, outputDir);
      console.log(`    saved → ${path.basename(dest)}`);
    } catch (e) {
      console.log(`    FAILED: ${e.message}`);
      failed.push(s.number);
    }
  }

  // Summary
  console.log(`\n${LINE}`);
  console.log(`  Done: ${shots.length - failed.length}/${shots.length} shots generated`);
  if (failed.length) {
    console.log(`  Failed: ${failed.join(", ")}`);
    console.log(`  Retry:  node generate_shots.js "${args.inputFile}" --shots ${failed.join(",")}`);
  }
  console.log(`  Clips:  ${outputDir}`);
  console.log(LINE + "\n");
}

main().catch((e) => { console.error("Fatal:", e.message); process.exit(1); });
