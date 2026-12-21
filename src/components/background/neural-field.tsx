"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type Node = { x: number; y: number; vx: number; vy: number };

interface NeuralFieldProps {
  className?: string;
  /** Area in px² per node. Lower is denser. */
  density?: number;
  /** Hard cap on node count, whatever the size. */
  maxNodes?: number;
}

const LINK_DISTANCE = 120;
const CURSOR_RADIUS = 180;
const ACCENT = "125,249,196";

/**
 * A drifting node network that leans toward the cursor.
 *
 * The canvas listens on its parent, so content layered on top can set
 * `pointer-events: none` and the field still sees the pointer.
 *
 * - Only a mouse pulls the nodes; touch input is ignored, so a scroll gesture
 *   on a phone never drags the network around.
 * - The loop runs only while the canvas is on screen and the tab is visible.
 * - With reduced motion on, the field draws one still frame, and redraws only
 *   to light the nodes near the cursor.
 */
export function NeuralField({ className, density = 9000, maxNodes = 160 }: NeuralFieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let onScreen = false;
    const nodes: Node[] = [];
    let mouse = { x: -9999, y: -9999 };

    const spawn = (): Node => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    });

    const size = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const prevW = width || rect.width;
      const prevH = height || rect.height;
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Rescale what is there rather than reseeding, so a mobile address bar
      // showing or hiding does not reshuffle the whole network.
      const sx = width / prevW;
      const sy = height / prevH;
      for (const node of nodes) {
        node.x *= sx;
        node.y *= sy;
      }

      const target = Math.min(maxNodes, Math.round((width * height) / density));
      if (nodes.length > target) nodes.length = target;
      while (nodes.length < target) nodes.push(spawn());
    };

    const step = () => {
      for (const p of nodes) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.min(width, Math.max(0, p.x));
        p.y = Math.min(height, Math.max(0, p.y));

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        if (dx * dx + dy * dy < CURSOR_RADIUS * CURSOR_RADIUS) {
          p.x += dx * 0.012;
          p.y += dy * 0.012;
        }
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      const linkSq = LINK_DISTANCE * LINK_DISTANCE;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq >= linkSq) continue;
          const alpha = (1 - Math.sqrt(dSq) / LINK_DISTANCE) * 0.35;
          ctx.strokeStyle = `rgba(${ACCENT},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      const cursorSq = CURSOR_RADIUS * CURSOR_RADIUS;
      for (const p of nodes) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const near = dx * dx + dy * dy < cursorSq;
        ctx.fillStyle = near ? "#c6ffe6" : `rgba(${ACCENT},0.7)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, near ? 2.6 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      step();
      render();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (reduced) {
        render();
        return;
      }
      if (onScreen && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    let pending = 0;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      mouse = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      // Still frame: repaint once per frame at most, only to light nearby nodes.
      if (reduced && !pending) {
        pending = requestAnimationFrame(() => {
          pending = 0;
          render();
        });
      }
    };

    const onLeave = () => {
      mouse = { x: -9999, y: -9999 };
      if (reduced) render();
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });

    const ro = new ResizeObserver(() => {
      size();
      if (reduced || !raf) render();
    });

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    size();
    render();
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    ro.observe(canvas);
    io.observe(canvas);

    return () => {
      stop();
      cancelAnimationFrame(pending);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced, density, maxNodes]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
