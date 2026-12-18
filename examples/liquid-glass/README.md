# LiquidShadcn 玻璃卡片

在本目录运行 `npm ci` 和 `npm run dev`。用 `npm run build` 做类型检查和生产构建。示例独立于上游 pnpm 工作区，使用 Vite、React 19、TypeScript、Tailwind CSS 4 和 shadcn/ui Button。

![桌面预览](preview.jpg)

拖动天气卡片穿过山脊，在右上角将背景模糊降至 0，再改变折射强度，观察边缘的形变。天气为静态示例。选择本地图片时，浏览器只在当前页面使用对象 URL。

参考[几荷 Geometry 的演示](https://www.bilibili.com/video/BV1t6K3zjEor/)中 01:18 的平面扭曲和 02:05–02:18 的材质分层。使用 [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass/tree/eb79ea775ff7f099145a2731c4468dc756337fbf) 的 GlassCard 与 WebGL2 引擎，MIT 授权附在组件目录。滑杆控制视觉强度，数值不代表物理折射率。无 WebGL2 时降级显示，无法呈现完整折射。

背景来自 Unsplash，按按钮顺序为 [山湖](https://images.unsplash.com/photo-1470770841072-f978cf4d019e)、[雪峰](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b)、[公路](https://images.unsplash.com/photo-1500530855697-b586d89ba3ee)、[日出](https://images.unsplash.com/photo-1470252649378-9c29740c9fa8)、[海浪](https://images.unsplash.com/photo-1518837695005-2083093ee35b)。

## 材质预设

顶部 L1–L9 只切换模糊和染色浓度。默认 L3、蓝灰、折射强度 25%。在右上角「材质调节」中选择 24 种颜色，手动修改折射后切换等级仍会保留该值。参数见 [等级](src/lib/glass-levels.ts) 和 [色板](src/lib/glass-colors.ts)。

![L6 玫瑰粉](palette.jpg)
