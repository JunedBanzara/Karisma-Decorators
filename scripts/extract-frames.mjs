import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import ffmpegPath from 'ffmpeg-static';

const rootDir = process.cwd();
const videoPath = path.join(rootDir, 'Video', 'karisma_Scroll_Video.mp4');
const framesDir = path.join(rootDir, 'public', 'frames');
const imagesDir = path.join(rootDir, 'public', 'images');

if (!fs.existsSync(videoPath)) {
  console.error('Source video not found:', videoPath);
  process.exit(1);
}

fs.mkdirSync(framesDir, { recursive: true });
fs.mkdirSync(imagesDir, { recursive: true });

// Clean previous frames if re-running
for (const file of fs.readdirSync(framesDir)) {
  if (file.endsWith('.webp')) {
    fs.unlinkSync(path.join(framesDir, file));
  }
}

console.log('Extracting 180 optimized WebP frames at 1920x1080...');
execFileSync(
  ffmpegPath,
  [
    '-y',
    '-i',
    videoPath,
    '-vf',
    'fps=30,scale=1920:1080:flags=lanczos',
    '-c:v',
    'libwebp',
    '-lossless',
    '0',
    '-compression_level',
    '4',
    '-q:v',
    '82',
    '-start_number',
    '1',
    path.join(framesDir, 'frame-%03d.webp')
  ],
  { stdio: 'inherit' }
);

const extracted = fs
  .readdirSync(framesDir)
  .filter((f) => /^frame-\d{3}\.webp$/.test(f))
  .sort();

let totalBytes = 0;
for (const f of extracted) {
  totalBytes += fs.statSync(path.join(framesDir, f)).size;
}

console.log(`Extracted ${extracted.length} frames. Total size: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);

// Extract high-quality final frame (frame 180) for the Hero section
console.log('Extracting hero completed interior visual (final frame)...');
execFileSync(
  ffmpegPath,
  [
    '-y',
    '-sseof',
    '-0.05',
    '-i',
    videoPath,
    '-frames:v',
    '1',
    '-c:v',
    'libwebp',
    '-lossless',
    '0',
    '-compression_level',
    '6',
    '-q:v',
    '92',
    path.join(imagesDir, 'hero-completed-living.webp')
  ],
  { stdio: 'inherit' }
);

// Write a small manifest for frame count & dimensions
const manifest = {
  frameCount: extracted.length,
  width: 1920,
  height: 1080,
  fps: 30,
  durationSeconds: 6,
  pattern: '/frames/frame-{index}.webp'
};
fs.writeFileSync(path.join(framesDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log('Saved manifest.json');
