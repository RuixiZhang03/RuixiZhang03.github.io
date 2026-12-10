import type { APIRoute } from "astro";
import satori from "satori";
import sharp from "sharp";
import config from "@/config";
import { renderOgCard, ogSize } from "@/utils/ogCard";

export const GET: APIRoute = async () => {
  const { node, ...options } = await renderOgCard({
    kicker: "ML systems · AI infrastructure",
    title: config.site.title,
    footerLeft: "Notes on kernels, schedulers and compilers",
    footerRight: new URL(config.site.url).hostname,
  });

  const svg = await satori(node as never, {
    ...options,
    ...ogSize,
  });
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(pngBuffer), {
    headers: { "Content-Type": "image/png" },
  });
};
