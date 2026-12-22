import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

/**
 * The default share image, generated at build time: the hero's blue, coral
 * and lime liquid as layered gradients, with the name in Unbounded and the
 * role. Applies to every route that does not declare its own.
 *
 * Fonts are static WOFF files kept in `_og/` (a private folder, never a
 * route): the image renderer reads neither WOFF2 nor variable fonts.
 */
export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) => readFile(path.join(process.cwd(), "src/app/_og", file));

export default async function OpengraphImage() {
  const [unbounded, inter] = await Promise.all([
    font("unbounded-latin-900.woff"),
    font("inter-latin-500.woff"),
  ]);
  const parts = profile.name.split(" ");
  const lines = [parts[0], parts[parts.length - 1]].map((part) => part.toUpperCase());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#07070b",
          color: "#f4f4f8",
          fontFamily: "Inter",
        }}
      >
        {/* The liquid: heavily blurred blobs of the three brand colours, drawn
            as SVG (the renderer takes one CSS gradient per box, not a stack). */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="70" />
            </filter>
          </defs>
          <g filter="url(#blur)">
            <ellipse cx="250" cy="120" rx="330" ry="230" fill="#3d5afe" />
            <ellipse cx="820" cy="170" rx="300" ry="210" fill="#ff5a36" />
            <ellipse cx="560" cy="360" rx="260" ry="150" fill="#3d5afe" opacity="0.7" />
            <ellipse cx="1110" cy="500" rx="190" ry="150" fill="#d7ff3a" opacity="0.75" />
            <ellipse cx="1080" cy="40" rx="200" ry="120" fill="#3d5afe" opacity="0.8" />
          </g>
        </svg>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage: "linear-gradient(180deg, rgba(7,7,11,0) 30%, rgba(7,7,11,0.92) 100%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            width: "100%",
            padding: "0 72px 64px",
          }}
        >
          {lines.map((line) => (
            <div
              key={line}
              style={{
                display: "flex",
                fontFamily: "Unbounded",
                fontSize: 128,
                lineHeight: 1,
                letterSpacing: "-0.04em",
              }}
            >
              {line}
            </div>
          ))}
          <div style={{ display: "flex", marginTop: 28, fontSize: 40, color: "#d7ff3a" }}>
            {profile.role}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Unbounded", data: unbounded, weight: 900, style: "normal" },
        { name: "Inter", data: inter, weight: 500, style: "normal" },
      ],
    },
  );
}
