# 求职申请进度看板

一款轻量、实用的求职进度追踪工具，帮你管理多家公司的投递状态，不再遗漏截止时间和面试节点。

## 技术栈

| 技术 | 说明 |
|---|---|
| React 18 | UI 框架 |
| TypeScript | 类型安全 |
| Vite 5 | 构建工具 |
| localStorage | 本地持久化，无需后端 |
| 原生 HTML5 拖拽 | 拖拽排序，无额外依赖 |

## 快速开始

```bash
# 安装依赖
npm install

# 本地开发
npm run dev
# 打开 http://localhost:5173

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

## 核心功能

### 看板阶段

- 已投递
- 笔试中
- 面试中
- 已拿 Offer
- 已拒绝

### 申请卡片字段

- 公司名称、岗位名称、岗位方向
- 投递日期、截止日期
- 优先级（高 / 中 / 低）
- 当前备注、下一步行动

### 交互操作

- **新增 / 编辑 / 删除**申请
- **拖拽卡片**在各阶段之间移动
- **7 天内截止**高亮提醒（黄色边框 + ⚡ 标记）
- **过期截止**红色标注
- 按 **截止日期 / 优先级 / 投递时间** 排序
- 按**岗位方向**筛选

### 数据统计面板

- 总申请数
- 面试转化率
- 已拿 Offer 数
- 7 天内到期数
- 各阶段数量分布
- 岗位方向 Top 5 分布

## 数据持久化

所有数据保存在浏览器 `localStorage` 中（key: `job-board-v1`），**不需要后端，不上传任何数据**。

刷新页面后数据完整保留。如需迁移数据，可在浏览器开发者工具中导出 localStorage 内容。

首次访问会自动加载 10 条虚构示例数据，方便直接体验功能。

## 目录结构

```
src/
├── types/
│   └── index.ts        # 类型定义（JobApplication、Stage、Priority 等）
├── data/
│   └── seedData.ts     # 示例种子数据
├── hooks/
│   └── useJobStore.ts  # 数据状态管理（localStorage 读写、增删改查、统计）
├── components/
│   ├── Header.tsx      # 顶部导航栏（标题、排序、筛选、新增按钮）
│   ├── StatsBar.tsx    # 统计信息栏
│   ├── KanbanBoard.tsx # 看板容器（五列布局）
│   ├── KanbanColumn.tsx# 单列（拖拽放置目标）
│   ├── JobCard.tsx     # 申请卡片（可拖拽）
│   └── JobModal.tsx    # 新增/编辑表单弹窗
├── App.tsx             # 根组件
└── main.tsx            # 应用入口
```

## 后续优化建议

- [ ] 数据导出为 CSV / JSON
- [ ] 历史操作记录（Undo/Redo）
- [ ] 截止时间浏览器通知（Notification API）
- [ ] 看板内卡片拖拽排序（同列内上下排序）
- [ ] 移动端手势优化
- [ ] 多看板 / 多季度切换
