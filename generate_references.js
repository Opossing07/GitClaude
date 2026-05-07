#!/usr/bin/env node
/**
 * generate_references.js
 *
 * Generates shot-specific reference images from one approved base character image.
 * Uses fal-ai/consistent-character to maintain face consistency across all shots.
 *
 * Usage:
 *   node generate_references.js <base_image> <production_md>
 *   node generate_references.js character.jpg outputs/my_ad.md
 *   node generate_references.js character.jpg outputs/my_ad.md --shots 1,3,5
 *   node generate_references.js character.jpg outputs/my_ad.md --yes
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

// ── Shot Breakdown parser ──────────────────────────────────────────────────────

function parseShotBreakdown(mdContent) {
  // Find the SHOT BREAKDOWN code block
  const sectionMatch = mdContent.match(/## SHOT BREAKDOWN\n\n```\n([\s\S]*?)```/);
  if (!sectionMatch) throw new Error("Section '## SHOT BREAKDOWN' not found.");

  const content = sectionMatch[1];
  const shots = [];

  // Split on each SHOT N block
  const blocks = content
    .split(/(?=SHOT \d+ —)/i)
    .filter((b) => /SHOT \d+ —/i.test(b));

  for (const block of blocks) {
    const numMatch = block.match(/SHOT (\d+) — ([^\n]+)/i);
    if (!numMatch) continue;

    const number = parseInt(numMatch[1], 10);
    const name = numMatch[2].trim();

    function field(label) {
      const m = block.match(new RegExp(`${label}:\\s*([^\n]+)`, "i"));
      return m ? m[1].trim() : null;
    }

    const mode = (field("Mode") || "text-to-video").toLowerCase();
    const framing = field("Framing");
    const actorAction = field("Actor action");
    const environment = field("Environment");

    shots.push({ number, name, framing, actorAction, environment, mode });
  }

  return shots;
}

// ── Prompt builder ─────────────────────────────────────────────────────────────

function buildPrompt(shot) {
  const parts = [];
  if (shot.actorAction) parts.push(shot.actorAction);
  if (shot.framing) parts.push(shot.framing);
  if (shot.environment) parts.push(shot.environment);
  parts.push(
    "natural window light, handheld iPhone UGC aesthetic, candid authentic look, no studio lighting, no ring light"
  );
  return parts.join(". ");
}

const NEGATIVE =
  "studio lighting, beauty filter, ring light, CGI skin, airbrushed, plastic look, " +
  "different face, different person, different skin tone, different hair, stock photo pose, " +
  "stiff posture, corporate look, green screen";

// ── fal.ai helpers ─────────────────────────────────────────────────────────────

async function uploadImage(fal, imagePath) {
  const fileContent = fs.readFileSync(imagePath);
  const ext = path.extname(imagePath).slice(1).toLowerCase();
  const mimeType = ext === "png" ? "image/png" : "image/jpeg";
  const blob = new Blob([fileContent], { type: mimeType });
  const file = new File([blob], path.basename(imagePath), { type: mimeType });
  return await fal.storage.upload(file);
}

async function downloadImage(url, destPath) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed: ${res.status} ${res.statusText}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buffer);
}

function extractImageUrl(result) {
  // Handle different response shapes from fal.ai models
  return (
    result?.data?.images?.[0]?.url ||
    result?.data?.image?.url ||
    result?.data?.output?.[0] ||
    result?.images?.[0]?.url ||
    null
  );
}

// ── Reference generator ────────────────────────────────────────────────────────

async function generateReference(fal, shot, baseImageUrl, refsDir) {
  const prompt = buildPrompt(shot);
  const outputName = `shot_${String(shot.number).padStart(2, "0")}.jpg`;
  const destPath = path.join(refsDir, outputName);

  process.stdout.write(`    Submitting...`);

  const result = await fal.subscribe("fal-ai/pulid", {
    input: {
      reference_images: [{ image_url: baseImageUrl }],
      prompt,
      negative_prompt: NEGATIVE,
      num_images: 1,
    },
    logs: false,
    onQueueUpdate(update) {
      if (update.status === "IN_QUEUE") process.stdout.write(".");
      if (update.status === "IN_PROGRESS") process.stdout.write("▶");
    },
  });

  const imageUrl = extractImageUrl(result);
  if (!imageUrl) throw new Error(`No image URL in response: ${JSON.stringify(result)}`);

  process.stdout.write(` downloading...`);
  await downloadImage(imageUrl, destPath);
  process.stdout.write(` ✓\n`);

  return destPath;
}

// ── CLI helpers ────────────────────────────────────────────────────────────────

function ask(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) =>
    rl.question(question, (ans) => { rl.close(); resolve(ans.trim().toLowerCase()); })
  );
}

function parseArgs(argv) {
  const args = { baseImage: null, inputFile: null, shots: null, yes: false, key: null };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--yes" || a === "-y") { args.yes = true; }
    else if (a === "--shots" && argv[i + 1]) { args.shots = argv[++i]; }
    else if (a === "--key" && argv[i + 1]) { args.key = argv[++i]; }
    else if (!a.startsWith("--")) {
      if (!args.baseImage) args.baseImage = a;
      else if (!args.inputFile) args.inputFile = a;
    }
  }
  return args;
}

// ── Main ───────────────────────────────────────────────────────────────────────

async function main() {
  loadEnv();
  const args = parseArgs(process.argv);

  if (!args.baseImage || !args.inputFile) {
    console.error(
      "Usage: node generate_references.js <base_image> <production_md> [--shots 1,3] [--yes]"
    );
    process.exit(1);
  }

  // API key
  const falKey = args.key || process.env.FAL_KEY;
  if (!falKey) {
    console.error("ERROR: FAL_KEY not set. Add to .env or pass --key <key>");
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

  // Validate inputs
  const basePath = path.resolve(args.baseImage);
  if (!fs.existsSync(basePath)) {
    console.error(`ERROR: Base image not found: ${basePath}`);
    process.exit(1);
  }

  const mdPath = path.resolve(args.inputFile);
  if (!fs.existsSync(mdPath)) {
    console.error(`ERROR: Production file not found: ${mdPath}`);
    process.exit(1);
  }

  // Parse shots
  const mdContent = fs.readFileSync(mdPath, "utf8");
  let allShots;
  try {
    allShots = parseShotBreakdown(mdContent);
  } catch (e) {
    console.error(`ERROR: ${e.message}`);
    process.exit(1);
  }

  if (!allShots.length) {
    console.error("ERROR: No shots found in Shot Breakdown.");
    process.exit(1);
  }

  // Only process image-to-video shots
  let shots = allShots.filter((s) => s.mode.includes("image-to-video"));

  // Apply --shots filter
  if (args.shots) {
    const requested = new Set(args.shots.split(",").map((n) => parseInt(n.trim(), 10)));
    shots = shots.filter((s) => requested.has(s.number));
  }

  if (!shots.length) {
    console.log("No image-to-video shots to process.");
    process.exit(0);
  }

  // Setup output directory
  const adName = path.basename(mdPath, ".md");
  const refsDir = path.join(__dirname, "outputs", "Videos", adName, "references");
  fs.mkdirSync(refsDir, { recursive: true });

  // Print plan
  const LINE = "─".repeat(60);
  console.log(`\n${LINE}`);
  console.log(`  Ad:         ${adName}`);
  console.log(`  Base image: ${path.basename(basePath)}`);
  console.log(`  Shots:      ${shots.length} reference images to generate`);
  console.log(`  Output:     ${refsDir}`);
  console.log(LINE);

  for (const s of shots) {
    console.log(`\n  Shot ${s.number} — ${s.name}`);
    console.log(`    pose:  ${s.actorAction?.slice(0, 70)}...`);
    console.log(`    env:   ${s.environment?.slice(0, 60)}...`);
    console.log(`    saves: shot_${String(s.number).padStart(2, "0")}.jpg`);
  }
  console.log(`\n${LINE}\n`);

  // Confirm
  if (!args.yes) {
    const ans = await ask(`  Generate ${shots.length} reference image(s)? [y/N] `);
    if (ans !== "y") { console.log("Cancelled."); process.exit(0); }
    console.log();
  }

  // Upload base image
  process.stdout.write(`  Uploading base image to fal.ai...`);
  let baseImageUrl;
  try {
    baseImageUrl = await uploadImage(fal, basePath);
    process.stdout.write(` ✓\n\n`);
  } catch (e) {
    console.error(`\n  ERROR uploading base image: ${e.message}`);
    process.exit(1);
  }

  // Generate references
  const failed = [];
  for (const s of shots) {
    console.log(`→ Shot ${s.number} — ${s.name}`);
    try {
      const dest = await generateReference(fal, s, baseImageUrl, refsDir);
      console.log(`    saved → ${path.basename(dest)}`);
    } catch (e) {
      console.log(`    FAILED: ${e.message}`);
      failed.push(s.number);
    }
  }

  // Summary
  const succeeded = shots.length - failed.length;
  console.log(`\n${LINE}`);
  console.log(`  Done: ${succeeded}/${shots.length} reference images generated`);
  if (failed.length) {
    console.log(`  Failed: ${failed.join(", ")}`);
    console.log(
      `  Retry: node generate_references.js "${args.baseImage}" "${args.inputFile}" --shots ${failed.join(",")}`
    );
  }
  console.log(`  Folder: ${refsDir}`);
  console.log(`\n  Next step:`);
  console.log(`  node generate_shots.js "${args.inputFile}"`);
  console.log(`  → will auto-detect references and use image-to-video for all shots`);
  console.log(LINE + "\n");
}

main().catch((e) => { console.error("Fatal:", e.message); process.exit(1); });
