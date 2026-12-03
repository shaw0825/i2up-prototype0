# i2up 容灾备份产品需求原型设计框架

基于 **Vue 3 + TypeScript + Vite + Element Plus + Pinia + Vue Router** 构建的容灾备份控制台前端原型框架，参考 `image.png` 的视觉规范与信息架构实现。

## 目录结构

```text
src/
├── config/menu.ts                 # 左侧多级导航菜单树与各模块原型元信息（统一路由驱动）
├── layouts/
│   ├── MainLayout.vue             # 控制台主框架（侧边栏 + 顶栏 + 面包屑 + 内容区 + 底部状态栏）
│   └── components/                # AppSidebar / AppHeader / AppBreadcrumb / AppStatusBar
├── components/
│   ├── BrandLogo.vue              # i2 information2 品牌标识
│   ├── NodeRoleIcons.vue          # 节点角色微型图标组
│   ├── PrototypePageShell.vue     # 标准列表页卡片壳子（工具栏 + 表格 + 右下角分页）
│   └── PrototypeScaffoldView.vue  # 未细化模块的交互骨架 & 需求字段清单脚手架
├── mock/nodes.ts                  # 节点管理示例数据
├── stores/app.ts                  # 全局状态（主题色、语言、锁屏、异步调用、同步调用日志）
├── styles/                        # tokens.scss / element-override.scss / main.scss
└── views/
    ├── overview/OverviewView.vue              # 总览工作台 & 原型模块地图
    ├── resource/NodeManagementView.vue        # 节点管理高保真原型页（含增删改查、详情抽屉、列配置）
    └── common/ModulePrototypeView.vue         # 通用原型占位视图
```

## 快速开发与预览

```bash
npm install
npm run dev
```

生产构建与类型检查：

```bash
npm run typecheck
npm run build
```

## 如何基于本框架快速新增一个需求原型页面

1. **配置菜单与需求元信息**：在 `src/config/menu.ts` 中找到对应菜单项（或新增菜单节点），补充 `componentKey` 与 `prototype` 说明。
2. **创建高保真页面组件**：在 `src/views/<领域>/` 下新建 `.vue` 页面，推荐使用 `<PrototypePageShell>` 组件复用标准工具栏、卡片容器与分页样式。
3. **注册路由映射**：在 `src/router/index.ts` 的 `explicitViewMap` 中添加 `componentKey` 到页面组件的映射即可。
4. **未编码模块的快速评审**：凡未注册 `explicitViewMap` 的菜单路由，均会自动渲染 `PrototypeScaffoldView`，根据 `menu.ts` 中的 `suggestedColumns` 和 `suggestedActions` 自动生成交互线框与需求字段清单，便于前期需求评审。
