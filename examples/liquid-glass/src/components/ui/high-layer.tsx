"use client";
import { attachGlassDrag } from "@/lib/glass-drag";
import { useEffect, useRef, useState } from "react";
import {
  GlassLayer,
  type GlassOptics,
} from "@/components/liquid-glass/glass-layer";

// Keep pointer updates local to the material instead of rerendering the page.
export function HighLayer({
  elastic,
  fusion,
  optics,
  ...layer
}: {
  elastic: boolean;
  fusion: boolean;
  backdrop?: string;
  optics: GlassOptics;
  live?: boolean;
  blur: number;
  tint: number;
}) {
  const marker = useRef<HTMLSpanElement>(null);
  const power = useRef(0);
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const plate = marker.current;
    const host = plate?.parentElement;
    if (!plate || !host) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const detach = elastic ? attachGlassDrag(host, plate, media) : undefined;
    // The engine reads these values during its own frame. Queue no second
    // animation frame or React render between pointer input and paint.
    function queue(value: number) {
      if (power.current === value) return;
      power.current = value;
      if (!layer.live) plate?.dispatchEvent(new Event("glass-measure"));
    }
    function preference() {
      setReduce(media.matches);
      queue(0);
    }
    function move(e: PointerEvent) {
      if (media.matches) return;
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const dx = (e.clientX - rect.left) / rect.width - 0.5;
      const dy = (e.clientY - rect.top) / rect.height - 0.5;
      queue(Math.min(1, Math.hypot(dx, dy) * 1.6 + 0.15));
    }
    function leave() {
      queue(0);
    }
    preference();
    media.addEventListener("change", preference);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
    return () => {
      detach?.();

      media.removeEventListener("change", preference);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
    };
  }, [elastic, fusion, layer.live]);
  // Only the outer button receives pointer events. This keeps the engine's
  // fusion but prevents its built-in swell from stacking with the 2% hover.
  const glass = (
    <GlassLayer
      {...layer}
      swell={fusion}
      pull={false}
      except="[data-glass-plate]"
      optics={{
        ...optics,
        get caustic() {
          return (optics.caustic ?? 1) * (1 + power.current * 0.38);
        },
        get reflection() {
          return (optics.reflection ?? 1) * (1 + power.current * 0.24);
        },
        get mirror() {
          return (optics.mirror ?? 1) * (1 + power.current * 0.18);
        },
        cursorLight: !reduce,
      }}
    />
  );
  return (
    <span
      aria-hidden
      ref={marker}
      data-glass-host=""
      className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
    >
      {glass}
    </span>
  );
}
