"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

/*
 * Domain-warped fBm (five octaves) mixed from the ground into blue, then
 * coral, then lime. Around the cursor the domain is pushed outward like a
 * lens, with a soft glow on top, and a little film grain over everything.
 * Ported as-is from docs/bold-preview.html.
 */
const FRAGMENT = `precision highp float;
uniform vec2 r;
uniform float t;
uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=uv*vec2(r.x/r.y,1.)*1.6;
  vec2 mm=m*vec2(r.x/r.y,1.)*1.6;
  float d=length(p-mm);
  p+=(p-mm)*.35*exp(-d*d*2.2);
  float T=t*.08;
  vec2 q=vec2(fb(p+T),fb(p+vec2(5.2,1.3)-T));
  vec2 w=vec2(fb(p+3.*q+vec2(1.7,9.2)+T*1.5),fb(p+3.*q+vec2(8.3,2.8)-T));
  float f=fb(p+3.*w);
  vec3 bg=vec3(.027,.027,.043),blue=vec3(.24,.35,1.),coral=vec3(1.,.35,.21),lime=vec3(.84,1.,.23);
  vec3 c=mix(bg,blue,smoothstep(.25,.75,f));
  c=mix(c,coral,smoothstep(.45,.95,length(q))*.9);
  c=mix(c,lime,smoothstep(.72,.98,w.x)*.75);
  c+=vec3(.9,1.,.6)*exp(-d*d*9.)*.18;
  c*=.55+.6*f;
  float g=h(gl_FragCoord.xy+t)*.05;
  c+=g-.025;
  gl_FragColor=vec4(c,1.);
}`;

/** Fixed clock for the still frame shown under reduced motion. */
const STILL_TIME = 20;

/** Renderers that run on the CPU: animating a full-screen shader there would cook the device. */
const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i;

/** Below this frame rate the canvas steps its resolution down. */
const MIN_FPS = 40;
const MIN_SCALE = 0.3;

function isSoftwareRenderer(gl: WebGLRenderingContext) {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  return SOFTWARE_RENDERER.test(renderer);
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  // Status is not checked here: asking for it forces the compile to finish
  // on the spot. The program's link status is read once it is ready instead.
  gl.compileShader(shader);
  return shader;
}

/** Resolves when the program has linked, without blocking the main thread where the browser allows it. */
function whenLinked(gl: WebGLRenderingContext, program: WebGLProgram, signal: { cancelled: boolean }) {
  const parallel = gl.getExtension("KHR_parallel_shader_compile") as { COMPLETION_STATUS_KHR: number } | null;
  return new Promise<boolean>((resolve) => {
    const check = () => {
      if (signal.cancelled) return resolve(false);
      if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
        requestAnimationFrame(check);
        return;
      }
      resolve(Boolean(gl.getProgramParameter(program, gl.LINK_STATUS)));
    };
    check();
  });
}

/**
 * The liquid hero: a full-bleed WebGL1 canvas, one full-screen triangle, no
 * library.
 *
 * - Sets up once the browser is idle, and compiles the shader in the
 *   background where supported, so it never competes with the first paint or
 *   hydration.
 * - Renders at 0.75 × min(devicePixelRatio, 1.5) (0.5 × on touch screens);
 *   the blur in the image hides the difference and phones stay cool. If
 *   frames still come in under 40 fps, the resolution steps down further.
 * - Listens for the pointer on the nearest `[data-liquid-host]`, so content
 *   layered on top doesn't block it. Only a mouse or pen bends the liquid; a
 *   finger scrolling the page never drags it around.
 * - The loop runs only while the canvas is on screen and the tab is visible.
 * - With reduced motion on it draws one still frame and redraws only when the
 *   pointer moves.
 * - Without WebGL, or with WebGL running in software on the CPU, it renders
 *   nothing and the host's CSS gradient (`--liquid-fallback`) shows instead.
 *   The canvas fades in over that same gradient once its first frame is
 *   drawn, so there is never a black flash.
 */
export default function LiquidField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const signal = { cancelled: false };
    let teardown: (() => void) | undefined;

    const setup = async () => {
      const host = canvas.closest<HTMLElement>("[data-liquid-host]") ?? canvas.parentElement;
      const gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
      });
      if (!gl || !host || isSoftwareRenderer(gl)) return;

      const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
      const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
      const program = gl.createProgram();
      if (!vertex || !fragment || !program) return;
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      const linked = await whenLinked(gl, program, signal);
      if (!linked || signal.cancelled) return;
      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      const uResolution = gl.getUniformLocation(program, "r");
      const uTime = gl.getUniformLocation(program, "t");
      const uMouse = gl.getUniformLocation(program, "m");

      const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const origin = performance.now();
      let scale = Math.min(window.devicePixelRatio || 1, 1.5) * (coarse ? 0.5 : 0.75);

      let mouse: [number, number] = [0.5, 0.5];
      const eased: [number, number] = [0.5, 0.5];
      let raf = 0;
      let onScreen = true;
      let shown = false;
      let lost = false;

      const size = () => {
        const width = Math.max(1, Math.round(canvas.clientWidth * scale));
        const height = Math.max(1, Math.round(canvas.clientHeight * scale));
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
      };

      const clock = () =>
        reducedQuery.matches ? STILL_TIME : (performance.now() - origin) / 1000 + STILL_TIME;

      const draw = (time: number) => {
        if (lost) return;
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform1f(uTime, time);
        gl.uniform2f(uMouse, eased[0], eased[1]);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (!shown) {
          shown = true;
          canvas.style.opacity = "1";
        }
      };

      // Frame-time watchdog: average 30 frames; if they run slow, drop the
      // resolution a step. The blur hides it long before it reads as low-res.
      let last = 0;
      let sampled = 0;
      let elapsed = 0;
      const watch = (now: number) => {
        if (last) {
          elapsed += now - last;
          sampled += 1;
        }
        last = now;
        if (sampled < 30) return;
        if (elapsed / sampled > 1000 / MIN_FPS && scale > MIN_SCALE) {
          scale = Math.max(MIN_SCALE, scale * 0.75);
          size();
        }
        sampled = 0;
        elapsed = 0;
      };

      const frame = (now: number) => {
        eased[0] += (mouse[0] - eased[0]) * 0.06;
        eased[1] += (mouse[1] - eased[1]) * 0.06;
        draw((now - origin) / 1000 + STILL_TIME);
        watch(now);
        raf = requestAnimationFrame(frame);
      };

      const stop = () => {
        cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
      };

      const start = () => {
        stop();
        if (reducedQuery.matches) {
          eased[0] = mouse[0];
          eased[1] = mouse[1];
          draw(STILL_TIME);
          return;
        }
        if (onScreen && !document.hidden) raf = requestAnimationFrame(frame);
      };

      let pending = 0;
      const onMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const rect = canvas.getBoundingClientRect();
        mouse = [(event.clientX - rect.left) / rect.width, 1 - (event.clientY - rect.top) / rect.height];
        if (reducedQuery.matches && !pending) {
          pending = requestAnimationFrame(() => {
            pending = 0;
            eased[0] = mouse[0];
            eased[1] = mouse[1];
            draw(STILL_TIME);
          });
        }
      };

      const io = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) start();
        else stop();
      });
      const ro = new ResizeObserver(() => {
        size();
        // A resize clears the drawing buffer; repaint at once rather than
        // showing a blank frame until the loop comes round.
        draw(clock());
      });
      const onVisibility = () => (document.hidden ? stop() : start());
      const onContextLost = (event: Event) => {
        event.preventDefault();
        lost = true;
        stop();
        canvas.style.opacity = "0";
      };

      size();
      start();
      ro.observe(canvas);
      io.observe(canvas);
      host.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      reducedQuery.addEventListener("change", start);
      canvas.addEventListener("webglcontextlost", onContextLost);

      teardown = () => {
        stop();
        cancelAnimationFrame(pending);
        ro.disconnect();
        io.disconnect();
        host.removeEventListener("pointermove", onMove);
        document.removeEventListener("visibilitychange", onVisibility);
        reducedQuery.removeEventListener("change", start);
        canvas.removeEventListener("webglcontextlost", onContextLost);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vertex);
        gl.deleteShader(fragment);
      };
    };

    // Wait for a quiet moment after load before handing work to the GPU.
    const idle =
      window.requestIdleCallback?.bind(window) ??
      ((callback: () => void) => window.setTimeout(callback, 200));
    const cancelIdle = window.cancelIdleCallback?.bind(window) ?? window.clearTimeout;
    const idleHandle = idle(() => void setup(), { timeout: 1500 });

    return () => {
      signal.cancelled = true;
      cancelIdle(idleHandle);
      teardown?.();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn("block h-full w-full opacity-0 transition-opacity duration-700", className)}
    />
  );
}
