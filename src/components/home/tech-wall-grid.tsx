import type { TechTile } from "@/components/home/tech-wall";

/**
 * A dark grid of glyphs. Marks sit at 40% opacity in the text colour and turn
 * mint at full strength on hover — one colour system instead of a wall of
 * competing brand colours. Concepts with no logo (RAG, embeddings…) render as
 * typographic tiles in the same grid.
 *
 * No client JavaScript: the hover is CSS, and the tiles are real list items.
 */
export function TechWallGrid({ tiles }: { tiles: TechTile[] }) {
  return (
    <ul className="grid grid-cols-3 border-l border-t border-line md:grid-cols-4 lg:grid-cols-6">
      {tiles.map((tile) => (
        <li
          key={tile.name}
          className="group relative flex aspect-square flex-col items-center justify-center gap-2.5 border-b border-r border-line px-2 text-center sm:aspect-[4/3] sm:gap-3 transition-colors duration-300 hover:bg-accent/[0.04]"
        >
          {tile.path ? (
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="h-7 w-7 fill-fg opacity-40 transition-[opacity,fill,transform] duration-300 group-hover:scale-110 group-hover:fill-accent group-hover:opacity-100"
            >
              <path d={tile.path} />
            </svg>
          ) : (
            <span
              aria-hidden
              className="flex h-7 min-w-7 items-center justify-center rounded-md border border-fg/40 px-1.5 font-mono text-[0.6875rem] text-fg opacity-60 transition-[opacity,color,border-color] duration-300 group-hover:border-accent group-hover:text-accent group-hover:opacity-100"
            >
              {tile.label.slice(0, 3).toLowerCase()}
            </span>
          )}
          <span className="font-mono text-[0.6875rem] leading-tight text-fg-subtle transition-colors duration-300 group-hover:text-fg sm:text-xs">
            {tile.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * One slow row of large words. Purely decorative (the grid above carries the
 * same information), so the whole row is hidden from assistive tech. The CSS
 * animation stops under reduced motion.
 */
export function TechMarquee({ words }: { words: string[] }) {
  const sequence = [...words, ...words];

  return (
    <div aria-hidden className="relative overflow-hidden border-y border-line py-6 [contain:paint]">
      <div className="marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {sequence.map((word, index) => (
              <span key={`${copy}-${index}`} className="flex items-center">
                <span className="font-display text-[clamp(1.75rem,4vw,3rem)] font-medium tracking-[-0.03em] text-fg/80">
                  {word}
                </span>
                <span className="mx-6 h-2 w-2 rounded-full bg-accent/70 sm:mx-10" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[10%] bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[10%] bg-gradient-to-l from-void to-transparent" />
    </div>
  );
}
