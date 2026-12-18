# LiquidShadcn UI

为 [shadcn/ui](https://github.com/shadcn-ui/ui) 的按钮、按钮组、卡片和弹窗加入 Liquid Glass 材质。用一个 `glass` 属性开启玻璃效果，再按需调整模糊、染色和边缘折射。

> [!WARNING]
> **这是基于 shadcn/ui 深度改造的非官方实验性分支，稳定性仍需验证。** 目前仅适配下方列出的组件。用于生产环境前，请在目标设备上验证渲染性能、交互和文字对比度。

[运行演示](#运行演示) · [组件示例](#组件示例) · [属性](#属性) · [材质等级](#材质等级) · [颜色](#颜色) · [查看源码](https://github.com/zeze49024/liquidShadcn-ui/tree/cacff6df2f9344f464ddf36236a385c4d9e0af84/examples/liquid-glass)

![L3 标准蓝灰材质下的相册卡片、翻页按钮组、收藏按钮和详情入口](./examples/liquid-glass/preview.jpg)

```tsx
<Button glass>默认玻璃</Button>
<Button glass="L5" glassColor="blue">保存</Button>
<Card glass="L6" glassColor="#007AFF">相册</Card>
```

## 运行演示

组件和演示位于 [feat/liquid-glass](https://github.com/zeze49024/liquidShadcn-ui/tree/feat/liquid-glass/examples/liquid-glass) 分支。使用 Node.js 22.12+ 和 npm，在演示目录独立安装依赖。

```bash
git clone --depth 1 --branch feat/liquid-glass https://github.com/zeze49024/liquidShadcn-ui.git
cd liquidShadcn-ui/examples/liquid-glass
npm ci
npm run dev
```

打开终端输出的本地地址。先用底部缩略图切换背景，也可以选择一张本地图片。点击顶部的 **L1–L9** 对比通透度，再打开 **材质调节** 选择颜色。切换等级会保留颜色和手动设置的折射强度。

| [材质调节面板](./examples/liquid-glass/palette.jpg) | [详情弹窗](./examples/liquid-glass/dialog.jpg) |
| --- | --- |
| ![L6 浓雾搭配玫瑰粉，右侧面板展示色板和三个滑杆](./examples/liquid-glass/palette.jpg) | ![玻璃弹窗展示当前模糊、染色和折射参数](./examples/liquid-glass/dialog.jpg) |

**观察折射**　切换到「天气卡片」，把背景模糊降到 0，沿山脊拖动卡片。保持位置不变，将折射强度从 25% 调到 0%，对比边缘处的山脊轮廓。[查看手机预览](./examples/liquid-glass/mobile.jpg)

## 接入已有项目

本项目采用 React 19、TypeScript、Tailwind CSS 4 和 Radix。当前通过复制源码接入，官方 shadcn CLI 安装的同名组件不包含这里的 `glass` 属性。

1. 在已配置 shadcn/ui 的项目中确认 `@/` 指向源码目录，保留主题样式和 `@/lib/utils` 中的 `cn`。
2. 复制 [渲染引擎及其许可证](https://github.com/zeze49024/liquidShadcn-ui/tree/cacff6df2f9344f464ddf36236a385c4d9e0af84/examples/liquid-glass/src/components/liquid-glass) 到 `components/liquid-glass/`，复制 [glass-levels.ts](https://github.com/zeze49024/liquidShadcn-ui/blob/cacff6df2f9344f464ddf36236a385c4d9e0af84/examples/liquid-glass/src/lib/glass-levels.ts) 和 [glass-colors.ts](https://github.com/zeze49024/liquidShadcn-ui/blob/cacff6df2f9344f464ddf36236a385c4d9e0af84/examples/liquid-glass/src/lib/glass-colors.ts) 到 `lib/`。
3. 从 [组件目录](https://github.com/zeze49024/liquidShadcn-ui/tree/cacff6df2f9344f464ddf36236a385c4d9e0af84/examples/liquid-glass/src/components/ui) 复制 `glass.tsx` 和所需组件到 `components/ui/`。按钮组还依赖 `separator.tsx`，弹窗依赖 `button.tsx`。已有同名组件时请合并改动，以保留本地定制。
4. 按需补齐依赖，版本可参考 [package.json](https://github.com/zeze49024/liquidShadcn-ui/blob/cacff6df2f9344f464ddf36236a385c4d9e0af84/examples/liquid-glass/package.json)。

```bash
npm install radix-ui lucide-react class-variance-authority clsx tailwind-merge
```

## 组件示例

### Button 与 ButtonGroup

不给按钮传 `glass` 时保留原有样式。连续按钮只需在组上设置一次材质，整组共用一层玻璃。

```tsx
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"

export function GalleryActions() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="outline">取消</Button>
      <Button glass="L5" glassColor="blue">保存</Button>
      <ButtonGroup glass="L4" glassColor="teal" aria-label="翻页">
        <Button variant="ghost">上一张</Button>
        <ButtonGroupSeparator />
        <Button variant="ghost">下一张</Button>
      </ButtonGroup>
    </div>
  )
}
```

### Card 与 Glass

已有卡片可直接指定等级。普通内容可以用 `Glass` 包裹。下例覆盖卡片的模糊和染色，保留默认折射。

```tsx
import { Card, CardContent } from "@/components/ui/card"
import { Glass } from "@/components/ui/glass"

export function Album() {
  return (
    <div className="grid gap-4">
      <Card glass="L5" glassColor="#007AFF" glassBlur={8} glassTint={45}>
        <CardContent>山间湖畔</CardContent>
      </Card>
      <Glass level="L4" color="rose" className="w-fit rounded-full px-4 py-2">
        已收藏 3 张
      </Glass>
    </div>
  )
}
```

### DialogContent

把材质设置在弹窗内容层。触发按钮可以独立选择另一个等级。

```tsx
import { Button } from "@/components/ui/button"
import {
  Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"

export function PhotoDetails() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button glass="L3">查看详情</Button>
      </DialogTrigger>
      <DialogContent glass="L7" glassColor="slate" glassRefraction={30}>
        <DialogTitle>山间湖畔</DialogTitle>
        <DialogDescription>风景相册中的第一张照片。</DialogDescription>
      </DialogContent>
    </Dialog>
  )
}
```

## 属性

[共享材质实现](https://github.com/zeze49024/liquidShadcn-ui/blob/cacff6df2f9344f464ddf36236a385c4d9e0af84/examples/liquid-glass/src/components/ui/glass.tsx) · [完整交互示例](https://github.com/zeze49024/liquidShadcn-ui/blob/cacff6df2f9344f464ddf36236a385c4d9e0af84/examples/liquid-glass/src/samples.tsx)

| 属性 | 类型或取值 | 默认行为 |
| --- | --- | --- |
| `glass` | 布尔值或 `"L1"` 至 `"L9"` | 四个适配组件默认关闭，`true` 采用 L3 |
| `glassColor` | 预设色名、`#RGB` 或 `#RRGGBB` | `slate` · `#29384A` |
| `glassBlur` | 数值，单位 px | 跟随等级 |
| `glassTint` | 0–100，单位 % | 跟随等级 |
| `glassRefraction` | 非负数，单位 % | 25，表示视觉强度 |
| `glassLive` | 布尔值 | 默认关闭，拖动组件或背景持续变化时可开启 |

通用容器 `Glass` 默认启用材质，支持 `level` 和 `color` 简写。单独传入的模糊、染色和折射数值优先，包括 `0`。百分数直接传数字，例如 `glassTint={42}` 表示 42%。

## 材质等级

等级只改变背景模糊和染色浓度。九档的默认折射强度均为 **25%**。

| 等级 | 名称 | 背景模糊 | 染色浓度 |
| --- | --- | ---: | ---: |
| L1 | 清透 | 0 px | 6% |
| L2 | 轻透 | 0.75 px | 13% |
| L3 | 标准 | 1.75 px | 22% |
| L4 | 柔雾 | 5 px | 34% |
| L5 | 中雾 | 7.75 px | 42% |
| L6 | 浓雾 | 12 px | 48% |
| L7 | 深雾 | 12 px | 54% |
| L8 | 厚雾 | 12.25 px | 64% |
| L9 | 重雾 | 14 px | 72% |

## 颜色

24 种预设色可与九档材质自由组合。传入表中的英文标识即可，例如 `glassColor="rose"`。

| 标识 | 颜色 | 标识 | 颜色 |
| --- | --- | --- | --- |
| `slate` | 蓝灰 `#29384A` | `green` | 草绿 `#4AB747` |
| `black` | 墨黑 `#101114` | `forest` | 松绿 `#087454` |
| `graphite` | 石墨 `#555862` | `mint` | 薄荷 `#50E3AB` |
| `silver` | 银灰 `#A8B1BD` | `teal` | 青碧 `#08A5A1` |
| `ivory` | 象牙白 `#FFF1D8` | `ice` | 冰蓝 `#67DEFF` |
| `white` | 雪白 `#FFFFFF` | `sky` | 天蓝 `#299AF6` |
| `red` | 樱桃红 `#DB234D` | `blue` | 钴蓝 `#285AED` |
| `coral` | 珊瑚 `#FF685E` | `indigo` | 靛蓝 `#4036B5` |
| `orange` | 橘橙 `#F98419` | `violet` | 紫罗兰 `#8547EB` |
| `amber` | 琥珀 `#E5A213` | `lavender` | 薰衣草 `#C39CFF` |
| `yellow` | 柠檬黄 `#FFDE45` | `magenta` | 洋红 `#D239BE` |
| `lime` | 青柠 `#A5D832` | `rose` | 玫瑰粉 `#FF79AB` |

## 兼容性与验证

- WebGL2 可用时，组件采样背景并模拟边缘折射。无 WebGL2 时回退到 CSS 染色和背景模糊，实际效果取决于浏览器支持。
- 浅色背景搭配低染色浓度时，文字可能难以辨认。建议用实际图片检查浅色和深色场景。开启 `glassLive` 会增加渲染开销。
- 在演示目录运行 `npm test` 检查材质预设、属性覆盖和组件结构，运行 `npm run build` 检查类型和生产构建。跨设备性能和长期稳定性仍需验证。

## 来源与许可

基于 [shadcn/ui](https://github.com/shadcn-ui/ui) 改造，保留 [MIT 许可证](./LICENSE.md)。渲染使用 [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass/tree/eb79ea775ff7f099145a2731c4468dc756337fbf) 的 GlassLayer 和 WebGL2 引擎，随源码保留[原作者许可证](https://github.com/zeze49024/liquidShadcn-ui/blob/cacff6df2f9344f464ddf36236a385c4d9e0af84/examples/liquid-glass/src/components/liquid-glass/LICENSE)。材质演示参考[几荷 Geometry 的讲解](https://www.bilibili.com/video/BV1t6K3zjEor/)。背景图片来源见[演示说明](https://github.com/zeze49024/liquidShadcn-ui/blob/cacff6df2f9344f464ddf36236a385c4d9e0af84/examples/liquid-glass/README.md)。
