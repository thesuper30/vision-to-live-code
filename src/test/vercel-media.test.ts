import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { downloadMedia, mediaFileName, vercelMedia } from "../../scripts/vercel-media";
import config from "../../vercel.json";

const pointer = {
  asset_id: "example-asset",
  original_filename: "testimonial-1.mp4",
  url: "https://example.com/testimonial-1.mp4",
  content_type: "video/mp4",
};

beforeEach(() => vi.stubGlobal("AbortSignal", { timeout: vi.fn(() => undefined) }));
afterEach(() => vi.unstubAllGlobals());

describe("Vercel media hosting", () => {
  it("places videos in the deployed media directory", () => {
    expect(mediaFileName(pointer)).toBe("media/example-asset/testimonial-1.mp4");
    expect(vercelMedia().apply).toBe("build");
    expect(vercelMedia().enforce).toBe("post");
  });

  it("downloads the actual bytes for static hosting", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(new Uint8Array([1, 2, 3]), {
      headers: { "content-type": "video/mp4" },
    })));
    expect(await downloadMedia(pointer)).toEqual(new Uint8Array([1, 2, 3]));
  });

  it("fails deployment rather than silently packaging an HTML error page", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Not media", {
      headers: { "content-type": "text/html" },
    })));
    await expect(downloadMedia(pointer)).rejects.toThrow("Received an HTML page instead of media");
  });

  it("serves real files first and sends application deep links to index", () => {
    expect(config.routes[0]).toEqual({ handle: "filesystem" });
    expect(config.routes[1]).toEqual({ src: "/media/.*", status: 404 });
    expect(config.routes[2]).toEqual({ src: "/.*", dest: "/index.html" });
  });
});