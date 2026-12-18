# LiquidShadcn UI · [V1.01.0](https://github.com/zeze49024/liquidShadcn-ui/releases/tag/V1.01.0)

为 [shadcn/ui](https://github.com/shadcn-ui/ui) 的按钮、按钮组、卡片和弹窗加入 Liquid Glass 材质。用一个 `glass` 属性开启玻璃效果，再按需调整模糊、染色和边缘折射。

> [!WARNING]
> **这是基于 shadcn/ui 深度改造的非官方实验性分支，稳定性仍需验证。** 目前仅适配下方列出的组件。用于生产环境前，请在目标设备上验证渲染性能、交互和文字对比度。

[效果对比](#效果对比) · [运行演示](#运行演示) · [接入已有项目](#接入已有项目) · [组件示例](#组件示例) · [属性](#属性) · [材质等级](#材质等级) · [颜色](#颜色) · [常见问题](#常见问题) · [查看源码](https://github.com/zeze49024/liquidShadcn-ui/tree/V1.01.0/examples/liquid-glass)

**数字选通透度，字母选视觉效果。** 以 `M5` 为例，数字 `5` 决定背景模糊（7.75 px）与染色浓度（42%），字母 `M` 让玻璃实时反射周围颜色。把它换成 `H5`，模糊和染色不变，同时获得动态光照与弹性反馈。

> [!TIP]
> - **推荐同一应用或网站最多选取三个数字等级**，例如用 3、5、7 分别处理工具栏、内容卡片和弹窗。字母等级按需调整，同一页面可以同时使用 L3、M3 和 H3。
> - **为保证内容可读性，推荐选取 3 级及以上。** 1、2 级适合装饰或低信息量场景。浅色照片上的小字仍需单独检查对比度。
> - **按钮使用带颜色的 Liquid Glass 时，推荐将染色浓度设为 50% 及以上。** 可直接选 7 级（54%），或保留原有模糊并用 `glassTint={50}` 覆盖浓度。

```tsx
<Button glass="L3">工具栏</Button>
<Card glass="M5">相册</Card>
<Button glass="H7" glassColor="blue">保存</Button>
```

## 效果对比

![同一山湖背景上的 L3、M3、H3 玻璃卡片和按钮](./docs/quality-3.jpg)

### 字母等级决定哪些效果

| 系列 | 可见效果 | 怎么体验 | 适用场景 |
| --- | --- | --- | --- |
| **L · Low（低配）** | 保留 V1.00.0 的折射、染色、基础高光与按需刷新的反射 | 观察山脊穿过圆角时的弯曲 | 静态背景、重复出现的控件 |
| **M · Medium（中配）** | 增强环境色反射和表面高光，默认逐帧采样，取消反射等待和渐变 | 切换日出和海浪，比较玻璃边缘的暖色与冷色 | 导航栏、照片上的卡片 |
| **H · High（高配）** | 在 M 的基础上加强动态光照，加入约 2% 悬停膨胀、拖拽形变、回弹和相邻按钮融合 | 移动指针，再按住按钮拖动。把按钮间距从 12 px 拉到 0，观察两颗按钮的连接处 | 重点操作、浮动控件、可拖动卡片 |

静态截图主要展示通透度与高光。要看动态差异，请[运行演示](#运行演示)，选择「三档对比」。三列使用相同的背景裁切、色板和数字等级。下方 FPS 是页面动画帧回调速率，不能代表某一档单独的 GPU 性能。

<details>
<summary>展开查看其余八组对比图（每行从左到右为 Low、Medium、High）</summary>

**1 级 · 清透**

![L1、M1、H1 同图对比](./docs/quality-1.jpg)

**2 级 · 轻透**

![L2、M2、H2 同图对比](./docs/quality-2.jpg)

**4 级 · 柔雾**

![L4、M4、H4 同图对比](./docs/quality-4.jpg)

**5 级 · 中雾**

![L5、M5、H5 同图对比](./docs/quality-5.jpg)

**6 级 · 浓雾**

![L6、M6、H6 同图对比](./docs/quality-6.jpg)

**7 级 · 深雾**

![L7、M7、H7 同图对比](./docs/quality-7.jpg)

**8 级 · 厚雾**

![L8、M8、H8 同图对比](./docs/quality-8.jpg)

**9 级 · 重雾**

![L9、M9、H9 同图对比](./docs/quality-9.jpg)

</details>

### 数字等级怎么选

| 数字 | 视觉特点 | 建议用途 |
| --- | --- | --- |
| 1–2 | 纹理清晰，背景对前景影响最大 | 装饰、低信息量图形，避免承载正文 |
| 3–4 | 保留场景轮廓，减轻小纹理干扰 | 工具栏、天气信息、短标题 |
| 5–6 | 背景逐渐柔化，色相更明显 | 相册、带说明文字的卡片 |
| 7–9 | 默认染色浓度达到 54%–72% | 染色按钮、弹窗、阅读面板 |

例如相册只用 **3、5、7** 三个数字。列表工具栏用 L3，普通卡片用 M5，详情弹窗用 M7，收藏按钮用 H7。想给收藏按钮减少动效时可换成 M7，继续沿用原本的 12 px 模糊和 54% 染色。

## 运行演示

下载版本 ZIP 后，解压至独立目录，运行 `npm ci` 和 `npm run dev`，也可用本地 HTTP 服务将 `dist/` 作为站点根目录。

组件和演示位于 [feat/liquid-glass](https://github.com/zeze49024/liquidShadcn-ui/tree/feat/liquid-glass/examples/liquid-glass) 分支。使用 Node.js 22.12+ 和 npm，在演示目录独立安装依赖。

```bash
git clone --depth 1 --branch feat/liquid-glass https://github.com/zeze49024/liquidShadcn-ui.git
cd liquidShadcn-ui/examples/liquid-glass
npm ci
npm run dev
```

打开终端输出的本地地址。默认进入「三档对比」，切换到「组件」或「天气卡片」后可单独选择 L、M、H。先用底部缩略图切换背景，也可以选择一张本地图片。点击顶部的 **1–9** 对比通透度，再打开 **材质调节** 选择颜色。切换等级会保留颜色和手动设置的折射强度。

| [材质调节面板](./palette.jpg) | [详情弹窗](./dialog.jpg) |
| --- | --- |
| ![L6 浓雾搭配玫瑰粉，右侧面板展示色板和三个滑杆](./palette.jpg) | ![玻璃弹窗展示当前模糊、染色和折射参数](./dialog.jpg) |

**观察折射**　切换到「天气卡片」，把背景模糊降到 0，沿山脊拖动卡片。保持位置不变，将折射强度从 25% 调到 0%，对比边缘处的山脊轮廓。[查看手机预览](./mobile.jpg)

### 用演示页验证一个设计

1. **选背景。** 底部依次提供山湖、雪峰、公路、日出和海浪。上传按钮会在当前浏览器内打开本地图片。刷新页面后需要重新选择。
2. **选一档作为基准。** 默认是 L3。点击「材质调节」查看等级名称、当前色值和三个数值。单独拖动模糊或染色滑杆后，如果数值不再匹配任一预设，面板会显示「自定义」。
3. **验证不同尺寸。** 先看相册卡片，再看窄小的箭头按钮组、爱心按钮和文字按钮。点击「查看详情」检查同一套参数在弹窗上的效果。按 Esc 可以返回触发按钮。
4. **验证动态效果。** 切到天气卡片，把玻璃拖过纹理明显的位置。两个视图共用参数。天气信息是静态示例，收藏操作只保存在当前页面。
5. **记录参数。** 把面板里的色值和百分数填入下方组件属性。点击「恢复默认并居中」会恢复默认 3 级、蓝灰色、25% 折射和卡片初始位置，保留当前背景。

<details>
<summary>查看天气卡片与窄屏布局</summary>

| 可拖动的天气卡片 | 手机宽度下的相册 |
| --- | --- |
| <img src="./docs/weather.jpg" alt="L3 天气卡片" width="410"> | <img src="./mobile.jpg" alt="手机宽度下的玫瑰粉相册" width="245"> |

</details>

## 接入已有项目

本项目采用 React 19、TypeScript、Tailwind CSS 4 和 Radix。当前通过复制源码接入，官方 shadcn CLI 安装的同名组件不包含这里的 `glass` 属性。

1. 在已配置 shadcn/ui 的项目中确认 `@/` 指向源码目录，保留主题样式和 `@/lib/utils` 中的 `cn`。
2. 复制 [渲染引擎及其许可证](https://github.com/zeze49024/liquidShadcn-ui/tree/V1.01.0/examples/liquid-glass/src/components/liquid-glass) 到 `components/liquid-glass/`，复制 [glass-levels.ts](https://github.com/zeze49024/liquidShadcn-ui/blob/V1.01.0/examples/liquid-glass/src/lib/glass-levels.ts) 和 [glass-colors.ts](https://github.com/zeze49024/liquidShadcn-ui/blob/V1.01.0/examples/liquid-glass/src/lib/glass-colors.ts) 到 `lib/`，同时复制 `lib/glass-drag.ts`。
3. 从 [组件目录](https://github.com/zeze49024/liquidShadcn-ui/tree/V1.01.0/examples/liquid-glass/src/components/ui) 复制 `glass.tsx`、`high-layer.tsx` 和所需组件到 `components/ui/`。按钮组还依赖 `separator.tsx`，弹窗依赖 `button.tsx`。已有同名组件时请合并改动，以保留本地定制。
4. 按需补齐依赖，版本可参考 [package.json](https://github.com/zeze49024/liquidShadcn-ui/blob/V1.01.0/examples/liquid-glass/package.json)。

```bash
npm install radix-ui lucide-react class-variance-authority clsx tailwind-merge
```

### 按需复制文件

下面的路径以演示项目的 `src/` 为起点。已有 `cn` 工具函数的项目可沿用自己的实现。无需引入演示页的全局样式、天气数据或相册图片。

```text
src/
├── components/
│   ├── liquid-glass/       渲染引擎、背景采样和许可证
│   └── ui/
│       ├── glass.tsx       公共属性、预设解析和通用容器
│       ├── high-layer.tsx  H 级动态光照与交互
│       ├── button.tsx
│       ├── button-group.tsx
│       ├── separator.tsx
│       ├── card.tsx
│       └── dialog.tsx
└── lib/
    ├── glass-drag.ts       拖拽阻力和回弹
    ├── glass-levels.ts     九档参数和默认折射强度
    ├── glass-colors.ts     色板标识、中文名称和 HEX 值
    └── utils.ts            cn 工具函数
```

| 想使用的组件 | 在公共材质文件之外还需复制 | 材质属性放在哪里 |
| --- | --- | --- |
| `Glass` | 无 | `Glass` 自身 |
| `Button` | `button.tsx` | 每个独立按钮 |
| `ButtonGroup` | `button-group.tsx`、`separator.tsx`、`button.tsx` | 一体化按钮组的外层 |
| `Card` | `card.tsx` | `Card`，内部标题、说明和操作区沿用原结构 |
| `DialogContent` | `dialog.tsx`、`button.tsx` | `DialogContent`，触发按钮另行设置 |

### 先验证一个按钮

把下面的组件放在页面中。背景中的斜线可以帮助观察按钮边缘的折射。比较两个按钮，确认项目能解析 `@/` 别名、Tailwind 工具类以及修改后的组件。

```tsx
import { Button } from "@/components/ui/button"

export function GlassCheck() {
  return (
    <div
      className="flex min-h-48 items-center justify-center gap-4 rounded-3xl"
      style={{
        background: "repeating-linear-gradient(120deg, #183152 0 30px, #4c95a8 30px 60px)",
      }}
    >
      <Button>普通按钮</Button>
      <Button glass="L3" glassColor="slate">玻璃按钮</Button>
    </div>
  )
}
```

## 组件示例

### 染色按钮

下面两种蓝色按钮都使用 `blue`（`#155DFC`）。第一种保留 5 级的 7.75 px 模糊，单独把染色提高到 50%。第二种沿用 7 级的 12 px 模糊与 54% 染色。设置的是染色浓度，不要给整个按钮设置 `opacity`，否则文字与图标也会一起变淡。

```tsx
import { Button } from "@/components/ui/button"

export function TintedActions() {
  return (
    <div className="flex gap-3">
      <Button glass="M5" glassColor="blue" glassTint={50}>存为草稿</Button>
      <Button glass="H7" glassColor="blue">发布</Button>
    </div>
  )
}
```

### Button · 图标、状态与链接

按钮继续支持 `variant`、`size`、`disabled`、`asChild` 和原生事件。示例用 `aria-pressed` 表达收藏状态，图标按钮用 `aria-label` 提供可读名称。链接通过 `asChild` 保留锚点语义。

```tsx
"use client"

import { useState } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FavoriteButton() {
  const [saved, setSaved] = useState(false)

  return (
    <div className="flex items-center gap-3">
      <Button
        type="button"
        glass="H7"
        glassColor={saved ? "rose" : "slate"}
        size="icon"
        className="rounded-full"
        aria-label="收藏照片"
        aria-pressed={saved}
        onClick={() => setSaved(value => !value)}
      >
        <Heart aria-hidden fill={saved ? "currentColor" : "none"} />
      </Button>
      <Button asChild glass="L5">
        <a href="#album">查看相册</a>
      </Button>
    </div>
  )
}
```

### ButtonGroup · 共用一层玻璃

不给按钮传 `glass` 时保留原有样式。连续按钮只需在组上设置一次材质，整组共用一层玻璃。

```tsx
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"

export function GalleryActions() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="outline">取消</Button>
      <Button glass="M5" glassColor="blue" glassTint={50}>保存</Button>
      <ButtonGroup glass="M7" glassColor="teal" aria-label="翻页">
        <Button variant="ghost">上一张</Button>
        <ButtonGroupSeparator />
        <Button variant="ghost">下一张</Button>
      </ButtonGroup>
    </div>
  )
}
```

需要竖排工具栏时，在 `ButtonGroup` 上加 `orientation="vertical"`，同时把 `ButtonGroupSeparator` 改成 `orientation="horizontal"`。若想让两个按钮分别折射背景，使用普通的布局容器，并分别给按钮传入 `glass`。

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

卡片可以继续组合 `CardHeader`、`CardTitle`、`CardDescription`、`CardAction`、`CardContent` 和 `CardFooter`。如果内部某个区块设置了不透明背景，它会遮挡下方的玻璃。遇到浅色说明文字难以辨认时，先检查该区块的文字颜色是否覆盖了容器颜色。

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

保留 `DialogTitle` 和 `DialogDescription`，让辅助技术能够描述弹窗。默认的关闭按钮位于右上角。若传入 `showCloseButton={false}`，可在底部用 `DialogClose asChild` 包住自己的关闭按钮。

### 多个组件共用一套参数

把面板数值保存为一个 `GlassProps` 对象，就能在卡片、按钮和弹窗之间复用。下面的按钮单独提高染色浓度，卡片仍使用 L5 的默认值。使用对象展开时，后写的同名属性优先。

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { GlassProps } from "@/components/ui/glass"

const material = {
  glass: "L5",
  glassColor: "teal",
  glassRefraction: 25,
} satisfies GlassProps

export function SharedMaterial() {
  return (
    <section className="grid gap-4">
      <Card {...material}>
        <CardContent>当前选择 · 青碧</CardContent>
      </Card>
      <Button {...material} glassTint={54}>应用到相册</Button>
    </section>
  )
}
```

## 属性

[共享材质实现](https://github.com/zeze49024/liquidShadcn-ui/blob/V1.01.0/examples/liquid-glass/src/components/ui/glass.tsx) · [完整交互示例](https://github.com/zeze49024/liquidShadcn-ui/blob/V1.01.0/examples/liquid-glass/src/samples.tsx)

| 属性 | 类型或取值 | 默认行为 |
| --- | --- | --- |
| `glass` | 布尔值或 `L1–L9`、`M1–M9`、`H1–H9` | 四个适配组件默认关闭，`true` 采用 L3 |
| `glassColor` | 预设色名、`#RGB` 或 `#RRGGBB` | `slate` · `#29384A` |
| `glassBlur` | 数值，单位 px | 跟随等级 |
| `glassTint` | 0–100，单位 % | 跟随等级 |
| `glassRefraction` | 非负数，单位 % | 25，表示视觉强度 |
| `glassLive` | 布尔值 | L 默认关闭，M、H 默认开启。显式传入 `false` 可以减少持续采样 |
| `glassDispersion` | 非负数 | 覆盖边缘色散，L、M、H 分别为 0.08、0.12、0.17 |
| `glassCaustics` | 布尔值 | 传入 `false` 可关闭模拟焦散 |
| `glassElastic` | 布尔值 | H 默认开启，设为 `false` 可关闭弹性及按钮融合 |
| `glassBackdrop` | CSS 选择器 | 限定采样的祖先容器，对比页按各列分别采样 |

通用容器 `Glass` 默认启用材质，支持 `level` 和 `color` 简写。单独传入的模糊、染色和折射数值优先，包括 `0`。百分数直接传数字，例如 `glassTint={42}` 表示 42%。

### 参数如何生效

1. **启用材质。** 普通组件需要显式传入 `glass`。只传 `glassColor` 或 `glassBlur` 不会开启玻璃。通用容器 `Glass` 则默认开启。
2. **读取预设。** `glass` 和 `glass={true}` 都使用 L3。指定 `glass="L5"` 时，起点变成 7.75 px 模糊和 42% 染色。
3. **应用覆盖值。** `glass="L5" glassBlur={0}` 会保留 42% 染色和 25% 折射，只关闭背景模糊。`glassTint={0}` 则只去掉染色。
4. **选择颜色。** `Glass` 同时收到 `level` 和 `glass` 时优先使用 `level`，同时收到 `color` 和 `glassColor` 时优先使用 `color`。建议在一个组件上只用一套写法。

### 从面板数值到代码

| 希望得到的效果 | JSX 属性 | 保持不变的部分 |
| --- | --- | --- |
| L3 基础上去掉折射 | `glass glassRefraction={0}` | 1.75 px 模糊、22% 染色 |
| L6 改成 35% 染色 | `glass="L6" glassTint={35}` | 12 px 模糊、25% 折射 |
| 用品牌色替换蓝灰 | `glass="L4" glassColor="#007AFF"` | 5 px 模糊、34% 染色 |
| 背景在持续运动 | `glass="L4" glassLive` | L4 的材质参数 |

## 材质等级

数字等级只改变背景模糊和染色浓度。九档的默认折射强度均为 **25%**。

| 等级 | 名称 | 背景模糊 | 染色浓度 |
| --- | --- | ---: | ---: |
| L1 / M1 / H1 | 清透 | 0 px | 6% |
| L2 / M2 / H2 | 轻透 | 0.75 px | 13% |
| L3 / M3 / H3 | 标准 | 1.75 px | 22% |
| L4 / M4 / H4 | 柔雾 | 5 px | 34% |
| L5 / M5 / H5 | 中雾 | 7.75 px | 42% |
| L6 / M6 / H6 | 浓雾 | 12 px | 48% |
| L7 / M7 / H7 | 深雾 | 12 px | 54% |
| L8 / M8 / H8 | 厚雾 | 12.25 px | 64% |
| L9 / M9 / H9 | 重雾 | 14 px | 72% |

### 两组适合做对照的档位

- **L6 与 L7** 都是 12 px 模糊。来回切换时，染色从 48% 增加到 54%，可观察同一颜色对背景明暗的影响。
- **L8 与 L9** 同时提高模糊和染色。要单独观察模糊差异，可用 L8 作基准，再给 L9 指定 `glassTint={64}`。此时两者只相差 1.75 px 模糊。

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
| `red` | 樱桃红 `#DB234D` | `blue` | 钴蓝 `#155DFC` |
| `coral` | 珊瑚 `#FF685E` | `indigo` | 靛蓝 `#4036B5` |
| `orange` | 橘橙 `#F98419` | `violet` | 紫罗兰 `#8547EB` |
| `amber` | 琥珀 `#E5A213` | `lavender` | 薰衣草 `#C39CFF` |
| `yellow` | 柠檬黄 `#FFDE45` | `magenta` | 洋红 `#D239BE` |
| `lime` | 青柠 `#A5D832` | `rose` | 玫瑰粉 `#FF79AB` |

### 自定义颜色与文字对比度

- `glassColor="blue"` 使用色板中的钴蓝，`glassColor="#007AFF"` 则使用指定的品牌色。支持三位和六位十六进制颜色。透明度通过 `glassTint` 单独设置。
- 玻璃层会根据亮暗切换默认前景色。子元素若写死 `text-white` 或 `text-black`，就可能无法跟随容器变化。可以先用 `text-inherit` 检查继承效果。
- 测试同一颜色时，先固定背景和等级。切换到浅色、深色背景各检查一次，特别留意细线图标、小字号说明和键盘焦点。

## 渲染与性能

材质由组件本身和其下方的玻璃绘制层组成。普通的文字、链接和按钮仍使用原生 DOM。玻璃层采样可见背景，通过 WebGL2 改变边缘附近的取样位置，再叠加模糊、染色和高光。中心区域保留更多原始结构，靠近圆角的线条更容易观察到弯曲。

| 调整项 | 画面变化 | 适合观察的背景 |
| --- | --- | --- |
| 模糊 | 细节变柔，远处的大色块仍然可见 | 树叶、建筑、细小纹理 |
| 染色 | 背景逐渐偏向目标颜色 | 同时包含亮部和暗部的照片 |
| 折射 | 穿过边缘的线条发生弯曲 | 山脊、窗框、道路标线 |
| 实时采样 | 背景变化时持续更新玻璃画面 | 拖动卡片、持续运动的背景 |

静态界面优先用 L 系列，连续工具栏可在按钮组外层启用一次玻璃。M、H 默认实时刷新；当页面同时显示大量控件时，可传入 `glassLive={false}` 降低开销。测试列表或多个弹窗时，逐步增加可见玻璃数量，并在目标设备上检查滚动、拖动和窗口缩放是否顺畅。

## 常见问题

<details>
<summary>克隆仓库后为什么找不到演示的 package.json？</summary>

默认分支 `main` 放置首页文档及截图。若已克隆默认分支，可以在工作区干净时执行以下命令获取演示分支。

```bash
git fetch origin feat/liquid-glass:refs/remotes/origin/feat/liquid-glass
git switch feat/liquid-glass
cd examples/liquid-glass
npm ci
npm run dev
```

</details>

<details>
<summary>TypeScript 提示 Button 上没有 glass 属性，应该检查哪里？</summary>

先跳转到 `Button` 的定义，确认导入的文件包含 `GlassProps` 和 `splitGlass`。若仍指向上游组件，请合并本项目的修改，并确认编辑器和构建工具使用相同的 `@/` 别名。再次用官方 CLI 覆盖组件之前，应先检查本地差异。

</details>

<details>
<summary>为什么只有一层颜色，看不出折射？</summary>

先换成包含明显直线的背景，再把模糊和染色暂时调低。检查玻璃前面是否还有覆盖整个区域的不透明元素。浏览器开发者工具中，启用材质的元素应带有 `data-glass-host`，引擎完成绘制后会出现 `data-glass-ready`。若迟迟未出现，检查 WebGL2 可用性及浏览器控制台中的资源加载错误。

</details>

<details>
<summary>切换了等级，为什么模糊或染色没有变化？</summary>

查看调用处是否始终传入 `glassBlur` 或 `glassTint`。固定值会覆盖等级中的对应参数，包括数值 0。删除覆盖属性或传入 `undefined` 即可恢复跟随等级。

</details>

<details>
<summary>能直接给 Input、Select 或其他 shadcn/ui 组件加 glass 吗？</summary>

当前只有 Button、ButtonGroup、Card 和 DialogContent 接入了该属性。其他组件可以先用 `Glass` 包裹，检查子元素背景是否透明。通过 Portal 挂载到页面其他位置的浮层不会自动继承外层玻璃。

</details>

## 兼容性与验证

- WebGL2 可用时，组件采样背景并模拟边缘折射。无 WebGL2 时回退到 CSS 染色和背景模糊，实际效果取决于浏览器支持。
- 浅色背景搭配低染色浓度时，文字可能难以辨认。建议用实际图片检查浅色和深色场景。开启 `glassLive` 会增加渲染开销。
- 在演示目录运行 `npm test` 检查材质预设、属性覆盖和组件结构，运行 `npm run build` 检查类型和生产构建。跨设备性能和长期稳定性仍需验证。

### 本地检查

在 `examples/liquid-glass` 目录运行以下命令。

```bash
npm test
npm run build
```

| 检查方式 | 覆盖内容 |
| --- | --- |
| 自动化测试 | 三系列 × 九档 × 24 色的 648 种组合、实时反射开关、显式零值、关闭玻璃时的输出、链接语义和按钮组画布数量 |
| 类型与构建 | TypeScript 类型检查及 Vite 生产构建 |
| 建议手动检查 | 本地图片切换、玻璃拖动、窄屏布局、键盘焦点、Esc 关闭弹窗、禁用 WebGL2 后的可读性 |

发现问题时，请附上浏览器、设备、所在分支或提交号、组件类型、等级、颜色和复现步骤。遇到画面异常时，附一张能看到背景和组件边缘的截图会更容易定位。

## 来源与许可

背景来自 Unsplash，按按钮顺序为 [山湖](https://images.unsplash.com/photo-1470770841072-f978cf4d019e)、[雪峰](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b)、[公路](https://images.unsplash.com/photo-1500530855697-b586d89ba3ee)、[日出](https://images.unsplash.com/photo-1470252649378-9c29740c9fa8)、[海浪](https://images.unsplash.com/photo-1518837695005-2083093ee35b)。


基于 [shadcn/ui](https://github.com/shadcn-ui/ui) 改造，保留 [MIT 许可证](https://github.com/zeze49024/liquidShadcn-ui/blob/V1.01.0/LICENSE.md)。渲染使用 [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass/tree/eb79ea775ff7f099145a2731c4468dc756337fbf) 的 GlassLayer 和 WebGL2 引擎，随源码保留[原作者许可证](https://github.com/zeze49024/liquidShadcn-ui/blob/V1.01.0/examples/liquid-glass/src/components/liquid-glass/LICENSE)。材质演示参考[几荷 Geometry 的讲解](https://www.bilibili.com/video/BV1t6K3zjEor/)。背景图片来源见[演示说明](https://github.com/zeze49024/liquidShadcn-ui/blob/V1.01.0/examples/liquid-glass/README.md)。

---

**最后修改时间**　2026-12-18 14:11:59（北京时间，UTC+8）
