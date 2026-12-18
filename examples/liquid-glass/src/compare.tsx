import { useEffect, useState } from "react";
import { Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { GlassProps, GlassLevel } from "@/components/ui/glass";

export const qualities = ["L", "M", "H"] as const;
const descriptions = ["基础折射", "环境反射", "弹性融合"];
function FrameRate() {
  const [rate, setRate] = useState(0);
  useEffect(() => {
    let start = performance.now(),
      count = 0,
      id = 0;
    function tick(t: number) {
      count++;
      if (t - start >= 1000) {
        setRate(Math.round((count * 1000) / (t - start)));
        start = t;
        count = 0;
      }
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <span
      className="tabular-nums"
      title="浏览器每秒动画帧回调次数，非单个材质的 GPU 帧率"
    >
      {rate || "–"} FPS
    </span>
  );
}

export function Compare({
  material,
  bg,
  active,
}: {
  material: GlassProps;
  bg: string;
  active: number;
}) {
  const [gap, setGap] = useState(2);
  const [liked, setLiked] = useState(false);
  const [starred, setStarred] = useState(false);
  return (
    <section
      className="compare grid w-[min(94vw,1080px)] justify-items-center gap-4"
      aria-label="同图对比"
    >
      <div className="grid w-full grid-cols-3 gap-4 max-md:gap-1.5">
        {qualities.map((q, i) => {
          const level = (q + (active < 0 ? 3 : active + 1)) as GlassLevel;
          const props = {
            ...material,
            glass: level,
            glassBackdrop: ".comparison-scene",
          };
          return (
            <div
              key={q}
              className="comparison-scene relative isolate flex flex-col items-center justify-center gap-5 overflow-hidden rounded-[28px] border border-white/40 py-8 shadow-xl"
            >
              <img
                key={bg}
                src={bg}
                alt=""
                className="absolute inset-0 size-full object-cover"
              />
              <Card
                {...props}
                className="w-[82%] items-center gap-2 rounded-[26px] py-6 text-center"
              >
                <strong className="text-3xl tracking-tight">
                  {active < 0 ? q : level}
                </strong>
                <span className="text-sm font-medium">{descriptions[i]}</span>
              </Card>
              <div className="flex justify-center" style={{ gap }}>
                <Button
                  {...props}
                  className="size-12 rounded-full"
                  aria-pressed={liked}
                  aria-label={q + " 收藏"}
                  onClick={() => setLiked(!liked)}
                  size="icon"
                >
                  <Heart
                    fill={liked ? "currentColor" : "none"}
                    className="size-5"
                  />
                </Button>
                <Button
                  {...props}
                  className="size-12 rounded-full"
                  aria-pressed={starred}
                  aria-label={q + " 星标"}
                  onClick={() => setStarred(!starred)}
                  size="icon"
                >
                  <Star
                    fill={starred ? "currentColor" : "none"}
                    className="size-5"
                  />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="surface flex items-center gap-3 rounded-full px-5 py-3 text-sm">
        <label className="flex items-center gap-3">
          按钮间距
          <input
            className="w-[min(25vw,180px)] accent-white"
            type="range"
            min="0"
            max="24"
            value={gap}
            onChange={(e) => setGap(+e.target.value)}
          />
          <span className="w-10 tabular-nums">{gap} px</span>
        </label>
        <span className="h-4 border-r border-white/40" />
        <FrameRate />
      </div>
    </section>
  );
}
