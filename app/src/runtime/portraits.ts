/* Resolves an asset path (as authored in the content JSON, e.g.
 * "riven/riven-neutral.png" or "background.mp4") to a bundled, content-hashed
 * URL. Assets live in src/assets/ and are pulled in via Vite's glob import so
 * creators reference stable, human-readable paths and Vite handles hashing. */

const modules = import.meta.glob("../assets/**/*.{png,mp4,webm}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const byRelPath: Record<string, string> = {};
for (const [key, url] of Object.entries(modules)) {
  byRelPath[key.replace("../assets/", "")] = url;
}

export function assetUrl(relPath: string | undefined): string | undefined {
  if (!relPath) return undefined;
  return byRelPath[relPath];
}

/** Back-compat alias for portrait lookups. */
export const portraitUrl = assetUrl;
