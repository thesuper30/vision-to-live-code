import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";

type MediaPointer = { asset_id: string; original_filename: string; url: string; content_type: string };

export function mediaFileName(pointer: MediaPointer): string {
  return `media/${pointer.asset_id}/${path.basename(pointer.original_filename)}`;
}

async function pointerFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? pointerFiles(file) : Promise.resolve(file.endsWith(".asset.json") ? [file] : []);
  }));
  return files.flat();
}

export async function downloadMedia(pointer: MediaPointer): Promise<Uint8Array> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(pointer.url, { signal: AbortSignal.timeout(120_000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const contentType = response.headers.get("content-type") ?? "";
      if (contentType.includes("text/html")) throw new Error("Received an HTML page instead of media");
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes.length === 0) throw new Error("Received an empty media file");
      return bytes;
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error(`Cannot package ${pointer.original_filename}: ${String(lastError)}`);
}

/** Package public media at build time; leave Lovable preview pointers unchanged. */
export function vercelMedia(): Plugin {
  let root = process.cwd();
  const pointers = new Map<string, MediaPointer>();
  return {
    name: "vercel-static-media",
    apply: "build",
    enforce: "post",
    configResolved(config) { root = config.root; },
    async buildStart() {
      const files = await pointerFiles(path.join(root, "src/assets"));
      let next = 0;
      await Promise.all(Array.from({ length: Math.min(4, files.length) }, async () => {
        while (next < files.length) {
          const file = files[next++];
          const pointer: MediaPointer = JSON.parse(await readFile(file, "utf8"));
          pointers.set(file, pointer);
          this.emitFile({ type: "asset", fileName: mediaFileName(pointer), source: await downloadMedia(pointer) });
        }
      }));
      this.info(`Packaged ${files.length} public media files for same-origin hosting.`);
    },
    transform(_source, id) {
      const pointer = pointers.get(id.split("?")[0]);
      if (!pointer) return null;
      return { code: `export default ${JSON.stringify({ ...pointer, url: `/${mediaFileName(pointer)}` })};`, map: null };
    },
  };
}