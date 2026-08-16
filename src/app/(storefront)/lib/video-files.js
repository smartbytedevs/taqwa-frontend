import fs from "node:fs";
import path from "node:path";

const VIDEOS_DIR = path.join(process.cwd(), "public", "videos");
const VIDEO_EXTENSIONS = new Set([".mp4", ".webm", ".ogg", ".ogv", ".mov"]);

/**
 * Server-side scan of `public/videos/`. Every supported video dropped into the
 * folder is picked up automatically — no filenames are hardcoded. A JPEG/PNG
 * poster with the same basename (e.g. `clip.mp4` + `clip.jpg`) is attached when
 * present; portrait and landscape clips are both handled gracefully by the
 * showcase's `object-fit: cover` cards.
 */
export function getVideoFiles() {
  if (!fs.existsSync(VIDEOS_DIR)) return [];
  return fs
    .readdirSync(VIDEOS_DIR)
    .filter((file) => VIDEO_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort()
    .map((file) => {
      const ext = path.extname(file);
      const base = file.slice(0, file.length - ext.length);
      const posterName = `${base}.jpg`;
      return {
        id: `video-${file}`,
        src: `/videos/${encodeURI(file)}`,
        poster: fs.existsSync(path.join(VIDEOS_DIR, posterName))
          ? `/videos/${encodeURI(posterName)}`
          : null,
      };
    });
}
