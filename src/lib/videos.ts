import fs from "node:fs";
import path from "node:path";
import type { VideoAsset } from "@/types/video";

const VIDEO_MIME_MAP: Record<string, string> = {
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".m4v": "video/x-m4v",
  ".ogv": "video/ogg",
};

const IMAGE_MIME_MAP: Record<string, string> = {
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
};

interface CuratedMeta {
  title: string;
  category: VideoAsset["category"];
  description: string;
  featured: boolean;
  order: number;
  accentHue: VideoAsset["accentHue"];
}

/**
 * Optional editorial metadata enrichment for existing assets.
 * Any newly dropped video files not listed here are still discovered automatically.
 */
const CURATED_VIDEO_METADATA: Record<string, CuratedMeta> = {
  "WhatsApp Video 2026-12-14 at 1.45.50 PM.mp4": {
    title: "Curry Canva — AI UGC Studio Reel",
    category: "Brand Promotional",
    description:
      "Warm cinematic storytelling showcasing instant AI UGC video production with natural studio lighting and brand-first pacing.",
    featured: true,
    order: 1,
    accentHue: "orange",
  },
  "WhatsApp Video 2026-12-14 at 1.45.50 PM (1).mp4": {
    title: "GlowZOR Advanced Peptide Cleanser",
    category: "Product Ad",
    description:
      "High-converting skincare product commercial featuring AI presenter scenes, orbital ingredient callouts, and water-splash packshots.",
    featured: true,
    order: 2,
    accentHue: "amber",
  },
  "WhatsApp Video 2026-12-14 at 1.45.51 PM.mp4": {
    title: "GlowZOR Skin Radiance Moisturizer",
    category: "Product Ad",
    description:
      "Luxury beauty campaign blending macro texture visuals, golden particle trails, and warm editorial skin tones.",
    featured: true,
    order: 3,
    accentHue: "amber",
  },
  "WhatsApp Video 2026-12-14 at 1.45.51 PM (1).mp4": {
    title: "Activated Charcoal Face Wash Ad",
    category: "AI UGC",
    description:
      "Bilingual brand commercial combining mirror-shot lifestyle aesthetics with volcanic stone product staging and golden light orbits.",
    featured: true,
    order: 4,
    accentHue: "orange",
  },
  "WhatsApp Video 2026-12-14 at 1.45.51 PM (2).mp4": {
    title: "Tasha Natural Neem Soap Reel",
    category: "Social Media Reel",
    description:
      "Botanical fresh-leaf narrative designed for vertical social feeds with floating water droplets and golden studio highlights.",
    featured: false,
    order: 5,
    accentHue: "crimson",
  },
};

export function getAssestRoot(): string {
  return path.join(process.cwd(), "assest");
}

export function getVideoDirectories(): string[] {
  const root = getAssestRoot();
  const candidates = [
    path.join(root, "sample-videos"),
    path.join(root, "sample-vidos"),
  ];
  return candidates.filter((dir) => {
    try {
      return (
        fs.existsSync(/*turbopackIgnore: true*/ dir) &&
        fs.statSync(/*turbopackIgnore: true*/ dir).isDirectory()
      );
    } catch {
      return false;
    }
  });
}

export function resolveVideoFilePath(filename: string): {
  fullPath: string;
  mimeType: string;
} | null {
  const safeName = path.basename(filename);
  if (!safeName || safeName !== filename) {
    return null;
  }

  const ext = path.extname(safeName).toLowerCase();
  const mimeType = VIDEO_MIME_MAP[ext];
  if (!mimeType) {
    return null;
  }

  for (const dir of getVideoDirectories()) {
    const fullPath = path.join(dir, safeName);
    if (
      fs.existsSync(/*turbopackIgnore: true*/ fullPath) &&
      fs.statSync(/*turbopackIgnore: true*/ fullPath).isFile()
    ) {
      return { fullPath, mimeType };
    }
  }
  return null;
}

export function resolveLogoAsset(): {
  fullPath: string;
  mimeType: string;
  filename: string;
} | null {
  const logoDir = path.join(getAssestRoot(), "logo");
  try {
    if (
      !fs.existsSync(/*turbopackIgnore: true*/ logoDir) ||
      !fs.statSync(/*turbopackIgnore: true*/ logoDir).isDirectory()
    ) {
      return null;
    }
    const files = fs.readdirSync(/*turbopackIgnore: true*/ logoDir).sort();
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      const mimeType = IMAGE_MIME_MAP[ext];
      if (!mimeType) continue;
      const fullPath = path.join(logoDir, file);
      if (fs.statSync(/*turbopackIgnore: true*/ fullPath).isFile()) {
        return { fullPath, mimeType, filename: file };
      }
    }
  } catch {
    return null;
  }
  return null;
}

function formatDuration(seconds: number | null): string {
  if (!seconds || !Number.isFinite(seconds) || seconds <= 0) {
    return "Reel";
  }
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function parseMp4HeaderMetadata(filePath: string): {
  width: number | null;
  height: number | null;
  durationSeconds: number | null;
} {
  try {
    const stat = fs.statSync(/*turbopackIgnore: true*/ filePath);
    // Read up to 2MB from start (covers moov atom at head) and tail if needed
    const headBytes = Math.min(stat.size, 2 * 1024 * 1024);
    const fd = fs.openSync(/*turbopackIgnore: true*/ filePath, "r");
    let buffer = Buffer.alloc(headBytes);
    fs.readSync(fd, buffer, 0, headBytes, 0);

    let mvhdIndex = buffer.indexOf(Buffer.from("mvhd"));
    let tkhdIndex = buffer.indexOf(Buffer.from("tkhd"));

    if ((mvhdIndex === -1 || tkhdIndex === -1) && stat.size > headBytes) {
      const tailSize = Math.min(stat.size, 2 * 1024 * 1024);
      buffer = Buffer.alloc(tailSize);
      fs.readSync(fd, buffer, 0, tailSize, stat.size - tailSize);
      if (mvhdIndex === -1) mvhdIndex = buffer.indexOf(Buffer.from("mvhd"));
      if (tkhdIndex === -1) tkhdIndex = buffer.indexOf(Buffer.from("tkhd"));
    }
    fs.closeSync(fd);

    let durationSeconds: number | null = null;
    if (mvhdIndex !== -1 && mvhdIndex + 28 < buffer.length) {
      const version = buffer[mvhdIndex + 4];
      if (version === 0 && mvhdIndex + 24 < buffer.length) {
        const timescale = buffer.readUInt32BE(mvhdIndex + 16);
        const duration = buffer.readUInt32BE(mvhdIndex + 20);
        if (timescale > 0) durationSeconds = duration / timescale;
      } else if (version === 1 && mvhdIndex + 36 < buffer.length) {
        const timescale = buffer.readUInt32BE(mvhdIndex + 24);
        const duration = Number(buffer.readBigUInt64BE(mvhdIndex + 28));
        if (timescale > 0) durationSeconds = duration / timescale;
      }
    }

    let width: number | null = null;
    let height: number | null = null;
    let searchPos = 0;
    while (true) {
      const idx = buffer.indexOf(Buffer.from("tkhd"), searchPos);
      if (idx === -1 || idx + 92 >= buffer.length) break;
      const version = buffer[idx + 4];
      const dimOffset = idx + 4 + (version === 0 ? 76 : 88);
      if (dimOffset + 8 <= buffer.length) {
        const rawW = buffer.readUInt32BE(dimOffset) >> 16;
        const rawH = buffer.readUInt32BE(dimOffset + 4) >> 16;
        if (rawW > 0 && rawH > 0) {
          width = rawW;
          height = rawH;
          break;
        }
      }
      searchPos = idx + 4;
    }

    return { width, height, durationSeconds };
  } catch {
    return { width: null, height: null, durationSeconds: null };
  }
}

function buildFallbackPosterUri(
  title: string,
  category: string,
  accentHue: VideoAsset["accentHue"]
): string {
  const accentHex =
    accentHue === "amber"
      ? "#F59E0B"
      : accentHue === "crimson"
        ? "#E11D2E"
        : "#FF5A1F";
  const safeTitle = title
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .slice(0, 34);
  const safeCategory = category
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 854" width="480" height="854">
    <defs>
      <radialGradient id="g" cx="50%" cy="35%" r="65%">
        <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.28"/>
        <stop offset="60%" stop-color="#14151C" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#070709" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="480" height="854" fill="url(#g)"/>
    <circle cx="240" cy="390" r="52" fill="rgba(255,255,255,0.06)" stroke="${accentHex}" stroke-opacity="0.45" stroke-width="1.5"/>
    <text x="240" y="510" text-anchor="middle" fill="${accentHex}" font-family="system-ui,sans-serif" font-size="14" letter-spacing="3">${safeCategory.toUpperCase()}</text>
    <text x="240" y="546" text-anchor="middle" fill="#F8FAFC" font-family="system-ui,sans-serif" font-size="20" font-weight="600">${safeTitle}</text>
    <text x="240" y="582" text-anchor="middle" fill="#94A3B8" font-family="system-ui,sans-serif" font-size="13">CURRY CANVA STUDIO</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function humanizeFilename(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, "");
  return withoutExt
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function discoverSampleVideos(): VideoAsset[] {
  const dirs = getVideoDirectories();
  const seenFiles = new Set<string>();
  const discovered: Array<VideoAsset & { sortOrder: number }> = [];

  for (const dir of dirs) {
    let entries: string[] = [];
    try {
      entries = fs.readdirSync(/*turbopackIgnore: true*/ dir).sort();
    } catch {
      continue;
    }

    for (const filename of entries) {
      if (seenFiles.has(filename)) continue;
      const ext = path.extname(filename).toLowerCase();
      const mimeType = VIDEO_MIME_MAP[ext];
      if (!mimeType) continue;

      const fullPath = path.join(dir, filename);
      let stat: fs.Stats;
      try {
        stat = fs.statSync(/*turbopackIgnore: true*/ fullPath);
        if (!stat.isFile() || stat.size === 0) continue;
      } catch {
        continue;
      }

      seenFiles.add(filename);
      const curated = CURATED_VIDEO_METADATA[filename];
      const mp4Meta =
        ext === ".mp4" || ext === ".m4v" || ext === ".mov"
          ? parseMp4HeaderMetadata(fullPath)
          : { width: null, height: null, durationSeconds: null };

      const width = mp4Meta.width;
      const height = mp4Meta.height;
      let orientation: VideoAsset["orientation"] = "portrait";
      if (width && height) {
        if (width > height * 1.1) orientation = "landscape";
        else if (Math.abs(width - height) <= width * 0.1) orientation = "square";
      }

      const title = curated?.title ?? humanizeFilename(filename);
      const category = curated?.category ?? "AI Video Production";
      const accentHue = curated?.accentHue ?? "orange";
      const description =
        curated?.description ??
        "AI-generated creative video showcase produced by Curry Canva.";

      const id = filename
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      discovered.push({
        id,
        filename,
        title,
        category,
        description,
        url: `/api/assets/videos/${encodeURIComponent(filename)}`,
        mimeType,
        sizeBytes: stat.size,
        width,
        height,
        durationSeconds: mp4Meta.durationSeconds,
        durationLabel: formatDuration(mp4Meta.durationSeconds),
        orientation,
        featured: curated?.featured ?? true,
        posterDataUri: buildFallbackPosterUri(title, category, accentHue),
        accentHue,
        sortOrder: curated?.order ?? 100,
      });
    }
  }

  return discovered
    .sort((a, b) => a.sortOrder - b.sortOrder || a.filename.localeCompare(b.filename))
    .map((entry) => {
      const { sortOrder, ...asset } = entry;
      void sortOrder;
      return asset;
    });
}
