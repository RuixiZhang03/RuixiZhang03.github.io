import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import satori from "satori";
import sharp from "sharp";
import { getPostSlug } from "@/utils/getPostPaths";
import config from "@/config";
import { renderOgCard, ogSize } from "@/utils/ogCard";

export async function getStaticPaths() {
  if (!config.features.dynamicOgImage) {
    return [];
  }

  const posts = await getCollection("posts").then(p =>
    p.filter(({ data }) => !data.draft && !data.ogImage)
  );

  return posts.map(post => ({
    params: { slug: getPostSlug(post.id, post.filePath) },
    props: post,
  }));
}

const isAscii = (value: string) => /^[\x20-\x7E]*$/.test(value);

export const GET: APIRoute = async ({ props }) => {
  if (!config.features.dynamicOgImage) {
    return new Response(null, { status: 404, statusText: "Not found" });
  }

  const { title, pubDatetime, tags, timezone } = props.data;
  const date = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: timezone ?? "Asia/Shanghai",
  })
    .format(new Date(pubDatetime))
    .replace(/-/g, ".");
  // Satori only has latin fonts here, so non-latin titles fall back to the
  // site name instead of rendering a row of tofu boxes.
  const safeTitle = isAscii(title) ? title : config.site.title;
  const safeTags = tags?.filter(isAscii).slice(0, 3).join(" · ");

  const { node, ...options } = await renderOgCard({
    kicker: isAscii(title) ? `Note · ${date}` : `Notes · ${date}`,
    title: safeTitle,
    footerLeft: safeTags || "Notes on kernels, schedulers and compilers",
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
