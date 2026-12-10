import { readFile } from "node:fs/promises";
import type { SatoriOptions } from "satori";

const PAPER = "#fbfaf6";
const INK = "#1a1915";
const MUTED = "#6f6a60";
const LINE = "#e1dcd1";
const ACCENT = "#a4401e";

type CardInput = {
  kicker: string;
  title: string;
  footerLeft: string;
  footerRight: string;
};

const toArrayBuffer = (buf: Buffer): ArrayBuffer =>
  buf.buffer.slice(
    buf.byteOffset,
    buf.byteOffset + buf.byteLength
  ) as ArrayBuffer;

export const ogSize = { width: 1200, height: 630 };

let fontCache: SatoriOptions["fonts"] | null = null;

async function loadFonts() {
  if (fontCache) return fontCache;

  const [sans, mono, monoBold] = await Promise.all([
    readFile("src/assets/fonts/InstrumentSans-SemiBold.ttf").then(
      toArrayBuffer
    ),
    readFile("src/assets/fonts/GoogleSansCode-Regular.ttf").then(toArrayBuffer),
    readFile("src/assets/fonts/GoogleSansCode-Bold.ttf").then(toArrayBuffer),
  ]);

  fontCache = [
    {
      name: "Instrument Sans",
      data: sans,
      weight: 600 as const,
      style: "normal" as const,
    },
    {
      name: "Google Sans Code",
      data: mono,
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Google Sans Code",
      data: monoBold,
      weight: 700 as const,
      style: "normal" as const,
    },
  ];

  return fontCache;
}

/** Shared editorial card used by the site and per-post OG images. */
export async function renderOgCard({
  kicker,
  title,
  footerLeft,
  footerRight,
}: CardInput) {
  const fonts = await loadFonts();

  return {
    width: ogSize.width,
    height: ogSize.height,
    embedFont: true,
    fonts,
    node: {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: PAPER,
          color: INK,
        },
        children: [
          {
            type: "div",
            props: {
              style: { display: "flex", alignItems: "center", gap: "18px" },
              children: [
                {
                  type: "div",
                  props: {
                    style: { width: "52px", height: "2px", background: ACCENT },
                  },
                },
                {
                  type: "div",
                  props: {
                    style: {
                      fontFamily: "Google Sans Code",
                      fontSize: 22,
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      color: MUTED,
                    },
                    children: kicker,
                  },
                },
              ],
            },
          },
          {
            type: "div",
            props: {
              style: {
                fontFamily: "Instrument Sans",
                fontWeight: 600,
                fontSize: 118,
                lineHeight: 1,
                letterSpacing: "-0.035em",
                maxHeight: "320px",
                overflow: "hidden",
              },
              children: title,
            },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "40px",
                borderTop: `1px solid ${LINE}`,
                paddingTop: "26px",
                fontFamily: "Google Sans Code",
                fontSize: 22,
                color: MUTED,
              },
              children: [
                {
                  type: "div",
                  props: {
                    style: { maxWidth: "620px", lineHeight: 1.45 },
                    children: footerLeft,
                  },
                },
                {
                  type: "div",
                  props: {
                    style: { flexShrink: 0 },
                    children: footerRight,
                  },
                },
              ],
            },
          },
        ],
      },
    },
  };
}
