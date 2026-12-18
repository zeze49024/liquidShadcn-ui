import { HighLayer } from "./high-layer";
import type { ComponentProps, CSSProperties } from "react";
import {
  GlassLayer,
  type GlassOptics,
} from "@/components/liquid-glass/glass-layer";
import { glassColors } from "@/lib/glass-colors";
import {
  defaultLevel,
  defaultRefraction,
  glassLevels,
} from "@/lib/glass-levels";
import { cn } from "@/lib/utils";

export type GlassQuality = "L" | "M" | "H";
export type GlassLevel = `${GlassQuality}${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}`;
export type GlassColor = (typeof glassColors)[number]["key"] | `#${string}`;
export type GlassProps = {
  glass?: boolean | GlassLevel;
  glassColor?: GlassColor;
  glassBlur?: number;
  glassTint?: number;
  glassRefraction?: number;
  glassLive?: boolean;
  glassBackdrop?: string;
  glassDispersion?: number;
  glassCaustics?: boolean;
  glassElastic?: boolean;
};

const optics: GlassOptics = {
  bendMode: "radial",
  bendDepth: 0.48,
  bendCurve: 8,
  frostMix: 1,
  frostEdge: 0.3,
  dispersion: 0.08,
  magnify: 0,
  light: 0.32,
  rim: 0.52,
  rimWidth: 0.5,
  inner: 0.28,
  reflection: 0.55,
  cursorLight: true,
  borderAlpha: 0,
  outlineAlpha: 0.32,
  outlineColor: "#ffffff",
  outlineWidth: 0.85,
  saturation: 1.12,
  shadow: 0,
};

// Presets alter the lighting and the rim independently of blur, tint and refraction.
const profiles: Record<GlassQuality, GlassOptics> = {
  L: optics,
  M: {
    ...optics,
    realtimeReflection: true,
    light: 0.49,
    rim: 0.61,
    rimWidth: 0.5,
    inner: 0.31,
    reflection: 1.06,
    fresnel: 1.2,
    caustic: 1.12,
    mirror: 1.48,
    bevel: 1.02,
    dispersion: 0.12,
    outlineAlpha: 0.26,
  },
  H: {
    ...optics,
    realtimeReflection: true,
    light: 0.64,
    rim: 0.66,
    rimWidth: 0.52,
    inner: 0.35,
    reflection: 1.17,
    fresnel: 1.55,
    caustic: 1.42,
    mirror: 1.75,
    bevel: 1.06,
    dispersion: 0.17,
    outlineAlpha: 0.22,
  },
};

export function resolveOptics({
  glass,
  glassDispersion,
  glassCaustics,
}: GlassProps) {
  const quality = typeof glass === "string" ? (glass[0] as GlassQuality) : "L";
  const preset = profiles[quality] ?? optics;
  return {
    ...preset,
    dispersion: Math.max(0, glassDispersion ?? preset.dispersion ?? 0),
    caustic: glassCaustics === false ? 0 : preset.caustic,
  };
}

export function resolveGlass({
  glass,
  glassColor = "slate",
  glassBlur,
  glassTint,
  glassRefraction,
}: GlassProps) {
  const preset =
    typeof glass === "string"
      ? (glassLevels[Number(glass.slice(1)) - 1] ?? defaultLevel)
      : defaultLevel;
  const color =
    glassColors.find((c) => c.key === glassColor)?.hex ??
    (/^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(glassColor)
      ? glassColor
      : glassColors[0].hex);
  const tint = Math.min(100, Math.max(0, glassTint ?? preset.tint)) / 100;
  const blur = Math.max(0, glassBlur ?? preset.blur);
  const refraction = Math.max(0, glassRefraction ?? defaultRefraction) / 100;
  return { blur, tint, color, refraction };
}

// Strip material options even when disabled, so they never reach the DOM.
export function splitGlass<P extends GlassProps & { style?: CSSProperties }>(
  input: P,
  button = false,
) {
  const {
    glass,
    glassColor,
    glassBlur,
    glassTint,
    glassRefraction,
    glassLive,
    glassBackdrop,
    glassDispersion,
    glassCaustics,
    glassElastic,
    ...props
  } = input;
  if (!glass) return { props, host: {}, layer: null, className: undefined };
  const { blur, tint, color, refraction } = resolveGlass({
    glass,
    glassColor,
    glassBlur,
    glassTint,
    glassRefraction,
  });
  const profile = resolveOptics({ glass, glassDispersion, glassCaustics });
  const high = typeof glass === "string" && glass.startsWith("H");
  const elastic = glassElastic ?? high;
  const fusion = button && high && elastic;
  const filter = "blur(" + blur + "px) saturate(115%)";
  const host = {
    "data-glass-host": "",
    "data-glass-plate": high ? "" : undefined,
    "data-glass-level": glass === true ? "L3" : glass,
    style: {
      backgroundColor:
        "color-mix(in srgb, " + color + " " + tint * 100 + "%, transparent)",
      backdropFilter: filter,
      WebkitBackdropFilter: filter,
      ...input.style,
    },
  };
  const options = {
    backdrop: glassBackdrop,
    live: glassLive ?? profile.realtimeReflection,
    blur,
    tint,
    optics: { ...profile, tintColor: color, refraction },
  };
  const layer = high ? (
    <HighLayer {...options} fusion={fusion} elastic={elastic} />
  ) : (
    <GlassLayer {...options} swell={false} />
  );
  return {
    props,
    host,
    layer,
    elastic,
    className: cn(
      elastic &&
        "motion-safe:transition-[scale] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.2,.85,.3,1.22)] motion-safe:hover:scale-[1.02] disabled:scale-100",
      high &&
        "has-[[data-glass-ready]]:bg-transparent! has-[[data-glass-ready]]:backdrop-filter-none! has-[[data-glass-tone=light]]:text-neutral-900",
      "isolate border-transparent text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
    ),
  };
}

type SurfaceProps = Omit<ComponentProps<"div">, "color"> &
  GlassProps & { level?: GlassLevel; color?: GlassColor };
export function Glass({
  level,
  color,
  className,
  children,
  ...input
}: SurfaceProps) {
  const {
    props,
    host,
    layer,
    className: tone,
  } = splitGlass({
    ...input,
    glass: level ?? input.glass ?? true,
    glassColor: color ?? input.glassColor,
  });
  return (
    <div {...props} {...host} className={cn("rounded-3xl", tone, className)}>
      {layer}
      {children}
    </div>
  );
}
