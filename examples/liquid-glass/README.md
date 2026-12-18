# LiquidShadcn 组件演示

在本目录运行 `npm ci` 和 `npm run dev`。用 `npm run build` 做类型检查和生产构建。示例独立于上游 pnpm 工作区，使用 Vite、React 19、TypeScript、Tailwind CSS 4 和 shadcn/ui（Radix）。运行 `npm test` 检查预设、组件属性与渲染结构。

![桌面预览](preview.jpg)

默认进入风景相册。用箭头按钮组更换背景，用爱心按钮收藏，点击「查看详情」打开材质参数弹窗。收藏仅在当前页面有效，离开本地图片时释放该图片和它的收藏状态。

切换至「天气卡片」，拖动天气卡片穿过山脊，在右上角将背景模糊降至 0，再改变折射强度，观察边缘的形变。天气为静态示例。选择本地图片时，浏览器只在当前页面使用对象 URL。

参考[几荷 Geometry 的演示](https://www.bilibili.com/video/BV1t6K3zjEor/)中 01:18 的平面扭曲和 02:05–02:18 的材质分层。使用 [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass/tree/eb79ea775ff7f099145a2731c4468dc756337fbf) 的 GlassLayer 与 WebGL2 引擎，MIT 授权附在组件目录。滑杆控制视觉强度，数值不代表物理折射率。无 WebGL2 时降级显示，无法呈现完整折射。

背景来自 Unsplash，按按钮顺序为 [山湖](https://images.unsplash.com/photo-1470770841072-f978cf4d019e)、[雪峰](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b)、[公路](https://images.unsplash.com/photo-1500530855697-b586d89ba3ee)、[日出](https://images.unsplash.com/photo-1470252649378-9c29740c9fa8)、[海浪](https://images.unsplash.com/photo-1518837695005-2083093ee35b)。

## 材质预设

顶部 L1–L9 只切换模糊和染色浓度。默认 L3、蓝灰、折射强度 25%。在右上角「材质调节」中选择 24 种颜色，手动修改折射后切换等级仍会保留该值。参数见 [等级](src/lib/glass-levels.ts) 和 [色板](src/lib/glass-colors.ts)。

![L6 玫瑰粉](palette.jpg)

## 在组件中使用

```tsx
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Card } from "@/components/ui/card"
import { Glass } from "@/components/ui/glass"
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"

export function Example() {
  return (
    <>
      <Button>普通按钮</Button>
      <Button glass>默认 L3</Button>
      <Button glass="L5" glassColor="blue">提交</Button>
      <ButtonGroup glass="L4" glassColor="teal" aria-label="切换页面">
        <Button>上一页</Button>
        <Button>下一页</Button>
      </ButtonGroup>
      <Card glass="L6" glassColor="rose">卡片内容</Card>
      <Card glass="L5" glassColor="#007AFF" glassBlur={8} glassTint={45} glassRefraction={30}>单独覆盖参数</Card>
      <Glass level="L4" color="blue" className="p-4">任意内容</Glass>
      <Dialog>
        <DialogTrigger asChild><Button glass>打开弹窗</Button></DialogTrigger>
        <DialogContent glass="L7">
          <DialogTitle>材质预览</DialogTitle>
          <DialogDescription>按 Esc 关闭</DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  )
}
```

- Button、ButtonGroup、Card、DialogContent 省略 `glass` 或传入 `false` 时保留原有行为。按钮组只需给外层设置材质。通用容器 Glass 默认启用。
- `glassColor` 支持色板中的英文 key、#RGB 和 #RRGGBB。模糊以 CSS px 为单位，染色和折射使用百分数，可以显式传入 0。拖动组件、动态背景可开启 `glassLive`，会增加渲染开销。
- 其他 React 19 + Tailwind 4 项目可复制本目录下的 `src/components/ui`、`src/components/liquid-glass`（含 LICENSE）、`src/lib/glass-levels.ts` 和 `src/lib/glass-colors.ts`，已有同名组件请合并修改。需要 `@/` 别名、shadcn 的 `@/lib/utils` 中的 cn 和项目的主题 CSS。依赖见 package.json，演示页的 style.css 无需复制。
- 当前实现位于本 Fork 的 examples/liquid-glass 下，未改动官方 CLI 的默认组件源。

[手机预览](mobile.jpg) · [弹窗预览](dialog.jpg)
