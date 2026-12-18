import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Info,
  ImageIcon,
  Check,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/components/ui/button-group";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Glass, type GlassProps } from "@/components/ui/glass";

const titles = ["山间湖畔", "雪峰之下", "峡谷公路", "晨光初照", "海浪与风"];
type Props = {
  material: GlassProps;
  bg: string;
  change: (bg: string) => void;
  label: string;
  favorites: string[];
  setFavorites: (next: string[]) => void;
};
export function Samples({
  material,
  bg,
  change,
  label,
  favorites,
  setFavorites,
}: Props) {
  const saved = favorites.includes(bg);
  const index = titles.findIndex((_, i) => bg === "/" + i + ".jpg");
  const title = titles[index] ?? "本地图片";
  function step(offset: number) {
    const next =
      index < 0
        ? offset > 0
          ? 0
          : titles.length - 1
        : (index + offset + titles.length) % titles.length;
    change("/" + next + ".jpg");
  }
  return (
    <section
      aria-label="组件示例"
      className="samples flex w-[min(390px,91vw)] flex-col items-center gap-5"
    >
      <Card
        {...material}
        className="w-full gap-7 rounded-[34px] px-7 py-7 shadow-xl"
      >
        <div className="flex items-center justify-between text-sm font-medium">
          <span className="flex items-center gap-2">
            <ImageIcon size={18} />
            风景相册
          </span>
          <span className="tabular-nums">
            {index < 0 ? "本地" : "0" + (index + 1) + " / 05"}
          </span>
        </div>
        <div aria-live="polite">
          <CardTitle className="text-3xl font-semibold tracking-tight">
            {title}
          </CardTitle>
          <CardDescription className="mt-2 text-sm text-inherit opacity-90">
            {label}
          </CardDescription>
        </div>
      </Card>
      <div className="flex w-full items-center justify-between gap-2">
        <ButtonGroup
          {...material}
          aria-label="切换照片"
          className="rounded-full"
        >
          <Button
            variant="ghost"
            className="size-12 rounded-l-full"
            aria-label="上一张"
            onClick={() => step(-1)}
          >
            <ArrowLeft className="size-5" />
          </Button>
          <ButtonGroupSeparator className="my-3! bg-current/25" />
          <Button
            variant="ghost"
            className="size-12 rounded-r-full"
            aria-label="下一张"
            onClick={() => step(1)}
          >
            <ArrowRight className="size-5" />
          </Button>
        </ButtonGroup>
        <Button
          {...material}
          size="icon"
          className="size-12 rounded-full"
          aria-label="收藏"
          aria-pressed={saved}
          onClick={() =>
            setFavorites(
              saved ? favorites.filter((f) => f !== bg) : [...favorites, bg],
            )
          }
        >
          <Heart className="size-5" fill={saved ? "#ff4963" : "none"} />
        </Button>
        <Dialog>
          <DialogTrigger asChild>
            <Button {...material} className="h-12 rounded-full px-5">
              <Info />
              查看详情
              <ChevronRight />
            </Button>
          </DialogTrigger>
          <DialogContent {...material} className="rounded-[28px] sm:max-w-md">
            <DialogTitle className="text-xl">{title}</DialogTitle>
            <DialogDescription className="text-inherit">
              {label}
            </DialogDescription>
            <div className="grid grid-cols-3 gap-2 border-y border-current/20 py-4 text-center text-sm">
              <span>
                背景模糊
                <br />
                {material.glassBlur} px
              </span>
              <span>
                染色浓度
                <br />
                {material.glassTint}%
              </span>
              <span>
                折射强度
                <br />
                {material.glassRefraction}%
              </span>
            </div>
            <DialogClose asChild>
              <Button
                variant="ghost"
                className="rounded-full bg-white/20 hover:bg-white/30"
              >
                <Check />
                完成
              </Button>
            </DialogClose>
          </DialogContent>
        </Dialog>
      </div>
      <Glass
        {...material}
        className="flex items-center gap-2 rounded-full px-4 py-2 text-xs"
      >
        <Heart size={14} />
        已收藏 {favorites.length} 张
      </Glass>
    </section>
  );
}
