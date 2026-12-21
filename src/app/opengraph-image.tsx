import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

/**
 * The default share image, generated at build time: dark ground, name, role,
 * and a slice of the neural field. Applies to every route that does not
 * declare its own.
 */
export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Small deterministic PRNG, so the network is identical on every build. */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function network() {
  const random = seeded(27);
  // Nodes concentrate on the right, behind where the text is not.
  const nodes = Array.from({ length: 64 }, () => ({
    x: 470 + random() * 730,
    y: random() * 630,
  }));
  const links: { x1: number; y1: number; x2: number; y2: number; o: number }[] = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
      if (d < 130) {
        links.push({
          x1: nodes[i].x,
          y1: nodes[i].y,
          x2: nodes[j].x,
          y2: nodes[j].y,
          o: (1 - d / 130) * 0.45,
        });
      }
    }
  }
  return { nodes, links };
}

export default function OpengraphImage() {
  const { nodes, links } = network();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#07090c",
          color: "#e8eef2",
        }}
      >
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", inset: 0 }}>
          {links.map((link, index) => (
            <line
              key={index}
              x1={link.x1}
              y1={link.y1}
              x2={link.x2}
              y2={link.y2}
              stroke={`rgba(125,249,196,${link.o.toFixed(3)})`}
              strokeWidth="1.2"
            />
          ))}
          {nodes.map((node, index) => (
            <circle
              key={index}
              cx={node.x}
              cy={node.y}
              r={index % 9 === 0 ? 3.6 : 2.2}
              fill={index % 9 === 0 ? "#c6ffe6" : "rgba(125,249,196,0.75)"}
            />
          ))}
        </svg>

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "linear-gradient(90deg, #07090c 0%, rgba(7,9,12,0.92) 42%, rgba(7,9,12,0.2) 75%, rgba(7,9,12,0) 100%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 80px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#7df9c4" }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                background: "#7df9c4",
                boxShadow: "0 0 16px #7df9c4",
              }}
            />
            {`// ${profile.status}`}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 96,
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
              }}
            >
              {profile.name.split(" ").map((word) => (
                <span key={word}>{word}</span>
              ))}
            </div>
            <div style={{ display: "flex", fontSize: 36, color: "#7df9c4" }}>{profile.role}</div>
          </div>

          <div style={{ display: "flex", fontSize: 24, color: "#a9b4bc", maxWidth: 640 }}>
            {profile.positioning}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
