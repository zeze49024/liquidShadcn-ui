import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Layers,
  SlidersHorizontal,
  Upload,
  Navigation,
  Cloud,
  Sun,
  CloudSun,
  CloudRain,
  RotateCcw,
  Move,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Compare, qualities } from "./compare";
import { Samples } from "./samples";
import type { GlassLevel, GlassProps } from "@/components/ui/glass";
import {
  defaultLevel,
  defaultRefraction,
  glassLevels,
} from "@/lib/glass-levels";
import { glassColors } from "@/lib/glass-colors";
import "./style.css";

const scenes = ["山湖", "雪峰", "公路", "日出", "海浪"];
const defaults = [defaultLevel.blur, defaultLevel.tint, defaultRefraction];
const forecast = [CloudSun, Sun, Sun, CloudSun, Cloud, CloudRain];
function App() {
  const [bg, setBg] = useState("/0.jpg");
  const [color, setColor] = useState<(typeof glassColors)[number]>(
    glassColors[0],
  );
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<number[]>(defaults);
  const active = glassLevels.findIndex(
    ({ blur, tint }) => blur === values[0] && tint === values[1],
  );
  const [favorites, setFavorites] = useState<string[]>([]);
  const [mode, setMode] = useState(2);
  const [quality, setQuality] = useState<(typeof qualities)[number]>("L");
  const material: GlassProps = {
    glass: (quality + (active < 0 ? 3 : active + 1)) as GlassLevel,
    glassBlur: values[0],
    glassTint: values[1],
    glassRefraction: values[2],
    glassColor: color.key,
  };
  const [position, setPosition] = usePosition();
  const file = useRef<HTMLInputElement>(null);
  const drag = useRef<[number, number] | null>(null);
  useEffect(
    () => () => {
      if (bg.startsWith("blob:")) {
        URL.revokeObjectURL(bg);
        setFavorites((prev) => prev.filter((url) => url !== bg));
      }
    },
    [bg],
  );
  function reset() {
    setValues(defaults);
    setQuality("L");
    setColor(glassColors[0]);
    setPosition([0, 0]);
  }
  return (
    <main className="relative isolate grid h-dvh min-h-[630px] place-items-center overflow-hidden text-white select-none">
      <img
        alt=""
        className="absolute inset-0 size-full object-cover"
        src={bg}
      />
      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-5 sm:px-10 sm:py-8">
        <h1 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
          <Layers size={28} />
          LiquidShadcn{" "}
          <small className="hidden text-xs font-medium min-[1080px]:block">
            V1.01.0
          </small>
        </h1>
        <Button
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="surface h-11 rounded-full px-5"
        >
          {open ? <X /> : <SlidersHorizontal />}材质调节
        </Button>
        <div
          role="group"
          aria-label="玻璃等级"
          className="levels surface absolute left-1/2 flex w-[min(94vw,392px)] -translate-x-1/2 gap-0 min-[420px]:gap-1 xl:w-max rounded-full p-1"
        >
          {glassLevels.map(({ name, blur, tint }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={active === index}
              title={name + " · " + blur + " px / " + tint + "%"}
              onClick={() =>
                setValues(([, , refraction]) => [blur, tint, refraction])
              }
              className="flex h-9 flex-1 items-center justify-center gap-1 rounded-full xl:px-3 text-sm whitespace-nowrap hover:bg-white/15 aria-pressed:bg-white aria-pressed:text-slate-900 aria-pressed:[text-shadow:none]"
            >
              <span className="text-xs font-semibold">
                {mode === 2 ? "" : quality}
                {index + 1}
              </span>
              <span className="hidden xl:inline">{name}</span>
            </button>
          ))}
        </div>
        {open && (
          <section className="settings surface max-h-[calc(100dvh-125px)] overflow-y-auto absolute top-full right-5 w-68 rounded-3xl p-5 text-sm sm:right-10">
            <div className="mb-4 flex justify-between border-b border-white/20 pb-3 font-medium">
              玻璃等级
              <span>
                {active < 0
                  ? "自定义"
                  : (mode === 2 ? "等级 " : quality) +
                    (active + 1) +
                    " · " +
                    glassLevels[active].name}
              </span>
            </div>
            <div className="mb-3 flex items-center justify-between">
              玻璃颜色
              <span className="text-xs">
                {color.name}　{color.hex}
              </span>
            </div>
            <div
              role="group"
              aria-label="玻璃染色"
              className="palette mb-4 grid grid-cols-6 gap-y-1"
            >
              {glassColors.map((item) => (
                <button
                  type="button"
                  key={item.hex}
                  title={item.name + " " + item.hex}
                  aria-label={item.name}
                  aria-pressed={color === item}
                  onClick={() => setColor(item)}
                  className="group grid h-9 place-items-center rounded-full"
                >
                  <span
                    style={{ backgroundColor: item.hex }}
                    className="size-6 rounded-full border border-white/25 shadow-sm transition-transform group-hover:scale-110 group-aria-pressed:outline-2 group-aria-pressed:outline-offset-2 group-aria-pressed:outline-white"
                  />
                </button>
              ))}
            </div>
            {["背景模糊", "染色浓度", "折射强度"].map((label, i) => (
              <label key={label} className="mb-4 block">
                {label}
                <span className="float-right">
                  {values[i]}
                  {i ? "%" : " px"}
                </span>
                <input
                  className="mt-2 block w-full accent-white"
                  type="range"
                  max={[16, 85, 120][i]}
                  step={i ? 1 : 0.25}
                  value={values[i]}
                  onChange={(e) =>
                    setValues(
                      values.map((v, n) => (n === i ? +e.target.value : v)),
                    )
                  }
                />
              </label>
            ))}
            <Button
              className="w-full rounded-full bg-white/15 hover:bg-white/25"
              onClick={reset}
            >
              <RotateCcw />
              恢复默认并居中
            </Button>
          </section>
        )}
      </header>
      <div
        role="group"
        aria-label="预览模式"
        className="views surface absolute flex rounded-full p-1 text-sm"
      >
        {mode !== 2 && (
          <>
            <div role="group" aria-label="视觉质量" className="flex">
              {qualities.map((q) => (
                <button
                  key={q}
                  aria-pressed={quality === q}
                  onClick={() => setQuality(q)}
                  className="w-9 rounded-full font-semibold aria-pressed:bg-white aria-pressed:text-black"
                >
                  {q}
                </button>
              ))}
            </div>
            <span className="mx-1 my-2 border-r border-white/35" />
          </>
        )}
        {["组件", "天气卡片", "三档对比"].map((name, i) => (
          <button
            type="button"
            key={name}
            className="rounded-full px-4 py-2 aria-pressed:bg-white aria-pressed:text-black"
            aria-pressed={mode === i}
            onClick={() => setMode(i)}
          >
            {name}
          </button>
        ))}
      </div>
      {mode === 2 ? (
        <Compare material={material} bg={bg} active={active} />
      ) : mode === 0 ? (
        <Samples
          favorites={favorites}
          setFavorites={setFavorites}
          bg={bg}
          change={setBg}
          material={material}
          label={
            (active < 0
              ? "自定义"
              : quality + (active + 1) + " " + glassLevels[active].name) +
            " · " +
            color.name +
            " " +
            color.hex
          }
        />
      ) : (
        <Card
          key={bg}
          {...material}
          glassLive
          style={{
            translate: position[0] + "px " + position[1] + "px",
          }}
          className="widget relative gap-0 w-[min(390px,90vw)] touch-none rounded-[38px] px-7 py-6 sm:px-8"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = [e.clientX - position[0], e.clientY - position[1]];
          }}
          onPointerMove={(e) => {
            if (!drag.current) return;
            const limit = (v: number, max: number) =>
              Math.min(max, Math.max(-max, v));
            setPosition([
              limit(
                e.clientX - drag.current[0],
                (innerWidth - e.currentTarget.offsetWidth) / 2,
              ),
              limit(
                e.clientY - drag.current[1],
                Math.max(
                  0,
                  (innerHeight - e.currentTarget.offsetHeight) / 2 - 72,
                ),
              ),
            ]);
          }}
          onLostPointerCapture={() => (drag.current = null)}
          aria-label="天气示例，拖动查看折射"
        >
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-[21px] font-medium">
              杭州
              <Navigation size={16} fill="currentColor" />
            </h2>
            <Move size={18} opacity={0.7} />
          </div>
          <div className="flex items-center justify-between pb-5">
            <div className="text-[88px] leading-[1.12] font-extralight tracking-tighter">
              24°
            </div>
            <div className="flex flex-col items-end">
              <div className="relative h-14 w-19">
                <div className="sun" />
                <Cloud
                  className="absolute bottom-0 left-0 size-14"
                  fill="white"
                  color="white"
                  strokeWidth={1}
                />
              </div>
              <p className="text-lg">晴间多云</p>
              <p className="text-sm">最高 27°　最低 18°</p>
            </div>
          </div>
          <div className="flex justify-between border-t border-white/35 pt-4">
            {forecast.map((Icon, i) => (
              <div className="grid justify-items-center gap-2" key={i}>
                <span className="text-xs">{i ? 13 + i + ":00" : "现在"}</span>
                <Icon
                  size={21}
                  strokeWidth={1.8}
                  color={Icon === Sun ? "#ffdc74" : "white"}
                />
                <span>{[24, 26, 27, 26, 24, 22][i]}°</span>
              </div>
            ))}
          </div>
        </Card>
      )}
      <nav
        aria-label="更换背景"
        className="surface absolute bottom-[5%] flex items-center gap-[min(2vw,8px)] rounded-full p-2 sm:gap-3 sm:p-3"
      >
        {scenes.map((name, i) => (
          <button
            key={name}
            aria-label={name}
            title={name}
            aria-pressed={bg === "/" + i + ".jpg"}
            onClick={() => setBg("/" + i + ".jpg")}
            className="size-[min(9.6vw,48px)] overflow-hidden rounded-full transition hover:scale-105 aria-pressed:ring-2 aria-pressed:ring-white aria-pressed:ring-offset-2 aria-pressed:ring-offset-transparent"
          >
            <img
              className="size-full object-cover"
              alt=""
              src={"/" + i + ".jpg"}
            />
          </button>
        ))}
        <div className="mx-0.5 h-7 w-px bg-white/30" />
        <Button
          title="上传本地背景"
          aria-label="上传本地背景"
          className="size-[min(9.6vw,48px)] rounded-full bg-white/15 hover:bg-white/30"
          size="icon"
          onClick={() => file.current?.click()}
        >
          <Upload className="size-5" />
        </Button>
        <input
          hidden
          type="file"
          accept="image/*"
          ref={file}
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            e.target.value = "";
            const img = new Image();
            img.src = URL.createObjectURL(f);
            try {
              await img.decode();
              setBg(img.src);
            } catch {
              URL.revokeObjectURL(img.src);
              alert("无法读取这张图片，请选择其他图片");
            }
          }}
        />
      </nav>
    </main>
  );
}
function usePosition() {
  const state = useState([0, 0]);
  const set = state[1];
  useEffect(() => {
    const center = () => set([0, 0]);
    window.addEventListener("resize", center);
    return () => window.removeEventListener("resize", center);
  }, [set]);
  return state;
}
createRoot(document.getElementById("root")!).render(<App />);
