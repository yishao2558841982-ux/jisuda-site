# 首页改版设计规范（homepage-redesign-spec）

> 适用对象：仅 `index.html` 首页的视觉排版改版；站点 `https://jisuda.cc` 已上线，原生 HTML/CSS/JS，无构建步骤。
> 样式唯一来源：`src/css/tokens.css`（98 个变量，已冻结）。本规范**不新增色系、不改设计基调**，所有色/字号/间距/圆角/动效一律引用现有变量。
> 文案边界：展示类占位（`[实训室名称]`、邮箱、数字、人名、成立年份等）**保持不动**；本轮唯一强制文案改动是首页 H1 → 「欢迎来到智能网联汽车研究中心」。新增区块的示例文字仅为结构占位，正式文案由 content-strategist / 老板确认，前端不得自行编写事实性内容。

---

## 一、改版目标与约束

**一句话目标**：在**不碰 tokens、不动其余 4 页**的前提下，把首页从"信息罗列式"重排为小马智行式的大首屏 + 大留白 + 场景大图排版，并完成 H1 换文案与 3 张食速达图片的落位。

### 1.1 设计方向（三形容词 + 参照物）

> **极简、开阔、工程感 —— 参照小马智行（Pony.ai）官网首页。**

理由：Pony.ai 用「超大标题 + 大幅场景图 + 大面积留白 + 克制用色」传达技术自信，与本站"智能网联汽车实训与科研平台"的气质同构；其深色、低饱和、青蓝点缀的观感，与本站已冻结的深色青色 tokens 高度契合——**改的是版式骨架，不是颜色皮肤**，这正是"不动 tokens"能成立的前提。

### 1.2 三项具体目标

| # | 目标 | 落点 |
|---|---|---|
| 1 | H1 换文案 | 首屏 `<h1>` → 「欢迎来到智能网联汽车研究中心」 |
| 2 | Pony.ai 式排版 | 大首屏（图/文分栏）+ 四栏特性区 + 展示区 + 大留白节奏 |
| 3 | 3 张食速达图落位 | `shisuda-hero.png` / `shisuda-side.png` / `shisuda-campus.png` |

### 1.3 硬约束（不可越界）

1. **不引入新色系**：主色青 `#38BDF8`、辅色紫 `#A78BFA`、深色底 `#0B1120` 全部沿用；不新增 HEX、不新增字体栈。
2. **tokens.css 尽量不动**：字号、间距、圆角、动效均用现有变量；"可选微调"只在第七节作为待拍板项列出。
3. **只改首页**：`research.html` / `projects.html` / `team.html` / `contact.html` / `404.html` 不改。
4. **占位不回填**：实训室名称、邮箱、数字、人名、年份等保持原样，前端不得替换。
5. **无构建步骤**：图片与样式均为静态文件，前端改动是"改 HTML 结构 + 加 CSS 类 + 放图片文件"三件事。
6. **合规水印不可裁切/遮盖**（v1.1 新增）：`shisuda-side.png` / `shisuda-campus.png` 右下角含主理人指定的「AI生成 WORK BUDDY」合规水印（位于底部约 7%，y≈950–1010/1024），**必须完整保留、不得裁掉或遮盖**。该约束优先级高于视觉裁切偏好——凡与水印冲突的裁剪方案一律让位（详见 §3.3 / §5.1 的 1:1 修订）。

> **版本记录**：v1.1（本轮修订）——依据 frontend-engineer 实测反馈，修正展示图裁切比例（4:3 → 1:1）与 §四响应式表格笔误，使文档与实现对齐；其余条款不变。

---

## 二、新版首页区块结构

### 2.1 区块顺序（自上而下阅读顺序）

| 顺序 | 区块名 | 用途 | 相对现状 |
|---|---|---|---|
| 0 | 站点导航 `header.site-header` | 全站导航 | 保持，不动 |
| 1 | **Hero 大首屏** | H1 换文案 + 副标题 + 主/次按钮 + 食速达大图 | 改造（单列→图文分栏 + 加图） |
| 2 | **四栏特性区** | PERCEPTION / DECISION / COOPERATION / OPERATION 四大词 + 小标题 + 要点 | 新增；并把原"我们做什么 + 数据条"下移嵌入本区尾部，**数字占位不动** |
| 3 | **食速达展示区** | 用 `shisuda-side.png` / `shisuda-campus.png` 展示无人配送车与校园场景 | 新增 |
| 4 | **五个研究方向速览** | 5 张方向卡 | 保留内容，统一卡片网格排版 |
| 5 | **正在做的项目速览** | 3 张项目卡 | 保留，不动 |
| 6 | **合作与联系 CTA** | `cta-panel` + 复制邮箱 | 保留，不动 |
| 7 | **页脚** | 三栏页脚 | 保留，不动 |

> 说明：原「区块 2：我们做什么」的**文字段**保留并精简后作为四栏特性区的导语；其**四个数据占位**（研究方向数/设备台套数/课题数/教师数）随 `.stats` 数据条一并移入四栏特性区底部，占位文字原样保留，不删、不填。

### 2.2 首页线框（桌面 ≥1280，12 列心智栅格）

阅读顺序：先被 Hero 大图+大标题抓住 → 横扫四栏建立能力认知 → 数据条佐证 → 食速达场景建立具象印象 → 方向/项目卡片提供深度入口 → CTA 转化 → 页脚兜底。
**视觉重心：Hero 大图（右 7 列）与 H1（左 5 列）形成的第一屏对角张力。**

```
┌───────────────────────────────────────────────────────────────┐
│ 导航  ◇ [实训室名称]        首页 研究方向 项目成果 团队成员  联系 │  sticky · 64px
├───────────────────────────────────────────────────────────────┤
│ 区块1 HERO  ────────────────────────────────────────────────  │
│ ┌─────────────── 5 col ──────────────┬── 7 col ────────────┐ │
│ │ [eyebrow 可选]                      │                      │ │
│ │ 欢迎来到智能网联汽车研究中心  ←H1   │   shisuda-hero.png   │ │
│ │ （超大标题，最多两行）               │   （3:2 大图，cover）│ │
│ │ 副标题（沿用现有 hero__lead）        │                      │ │
│ │ [看研究方向]  [浏览项目成果]         │   视觉重心 ★★★       │ │
│ │ caption 数据说明（占位保留）         │                      │ │
│ └──────────────────────────────────────┴──────────────────────┘ │
├───────────────────────────────────────────────────────────────┤
│ 区块2 四栏特性区  (section--alt 深底)                          │
│ eyebrow · H2「我们做什么」导语                                  │
│ ┌────────┬────────┬────────┬────────┐                          │
│ │PERCEPT │DECISION│COOPERA │OPERATIO│  ←大词 mono/青           │
│ │ 感知   │ 决策   │ 协同   │ 运营   │  ←中文小标题              │
│ │ · 要点 │ · 要点 │ · 要点 │ · 要点 │  ←2-3 条 caption          │
│ │ · 要点 │ · 要点 │ · 要点 │ · 要点 │                          │
│ └────────┴────────┴────────┴────────┘                          │
│ ── 数据条 .stats（4 个占位数字，原样保留）─────────────────────  │
├───────────────────────────────────────────────────────────────┤
│ 区块3 食速达展示区                                             │
│ eyebrow · H2「食速达无人配送」 · 简短说明（文案待确认）           │
│ ┌────── 左：文字 ──────┬── 右：图组（1:1 并排，含合规水印）──┐ │
│ │ 一句定位 + 2-3 要点   │ ┌──────────┬──────────┐            │ │
│ │ [了解项目 →]          │ │  side    │  campus  │            │ │
│ │                      │ │ (1:1)    │ (1:1)    │            │ │
│ │                      │ └──────────┴──────────┘            │ │
│ └───────────────────────┴────────────────────────────────────┘ │
├───────────────────────────────────────────────────────────────┤
│ 区块4 五个研究方向（卡片网格 3 列 × 2 行，末行 2 张）             │
│ ┌────────┬────────┬────────┐                                   │
│ │ 01 ... │ 02 ... │ 03 ... │                                   │
│ ├────────┼────────┴────────┴── 查看研究方向详情 →                │
│ │ 04 ... │ 05 ... │                                            │
│ └────────┴────────┘                                            │
├───────────────────────────────────────────────────────────────┤
│ 区块5 项目成果（3 卡）  │ 区块6 CTA 面板（保留）                 │
├───────────────────────────────────────────────────────────────┤
│ 页脚：品牌 / 页面导航 / 联系方式 + 备案行                        │
└───────────────────────────────────────────────────────────────┘
```

> 内页（research / projects / team / contact）：本轮不改版，沿用现有线框与组件，故不出内页线框。

---

## 三、逐区块视觉说明

> 通用：所有 `.container` 用 `--container-max: 1200px`、`--container-pad`（20/32/40px 分档）；区块纵向间距 `--section-gap`（56/80/96/112px 分档）；栅格 gutter `--grid-gap`（16/24px）；卡片内边距 `--card-pad`（20/24px）。这些变量已是响应式分档，区块内**不得再写死 px 间距**。

### 3.1 Hero 大首屏

| 项 | 规范 |
|---|---|
| 布局 | 桌面 ≥1024：`grid-template-columns: minmax(0, 5fr) minmax(0, 7fr)`，`align-items: center`，`gap: var(--space-8)`（64px）；容器仍用 `.container`。<768：单列，图片在标题与按钮**之后**（见第四节）。 |
| H1 | 文案「欢迎来到智能网联汽车研究中心」；`font-size: var(--fs-h1)`、`line-height: var(--lh-h1)`、`letter-spacing: var(--ls-h1)`、`font-weight: var(--fw-bold)`、`color: var(--color-text)`；建议 `max-width: 12em` 强制两行内断行，避免长行拉宽。 |
| 副标题 | 沿用现有 `.hero__lead`（`--fs-lead` / `--lh-body` / `--color-text-body`，`max-width: var(--text-measure)`），文案不动。 |
| 主/次按钮 | 复用 `.button--primary`（实底青 `--color-accent`，字 `--color-on-accent`）与 `.button--secondary`（透明+`--color-border-strong` 描边）；`min-height: var(--tap-min)` 44px；间距 `gap: var(--space-3)` 12px。 |
| caption | 现有 `.hero__note`（`--fs-caption` / `--color-text-caption`），占位文字原样保留。 |
| 图片位 | `.hero__media`：右侧 7 列，`aspect-ratio: 3 / 2`，`width: 100%`，`object-fit: cover`，`object-position: center`；`border-radius: var(--radius-lg)` 16px；`border: 1px solid var(--color-border)`。 |
| 悬浮/聚焦 | 图片不悬浮；按钮沿用既有四态（见 3.6）；`:focus-visible` 全局 2px `--color-focus` 描边 + 2px offset，不得覆盖。 |
| 装饰渐变 | 保留现有 `.hero::before` 顶部青紫渐变线（`opacity: .55`）。 |

### 3.2 四栏特性区

| 项 | 规范 |
|---|---|
| 布局 | `<section class="section section--alt">`；头部 `.section__head`（eyebrow `CAPABILITIES` + H2 + 导语）；四栏 `grid-template-columns: repeat(4, minmax(0,1fr))`，`gap: var(--grid-gap)`。 |
| 卡片 | 复用 `.card`，内边距 `--card-pad`，`min-height: 240px`；无图，纯文字卡；hover 沿用 `.card:hover`（青描边 + `shadow-card-hover`）。 |
| 大词 | `PERCEPTION / DECISION / COOPERATION / OPERATION`，用 `<p class="feature__word">`（**不得用标题标签**，避免破坏 H 层级）：`font-family: var(--font-mono)`、`font-size: var(--fs-h4)`、`font-weight: var(--fw-semibold)`、`letter-spacing: var(--ls-caption)`、`color: var(--color-accent-soft-text)`、`text-transform: uppercase`。 |
| 中文小标题 | `<h3 class="feature__title">`：感知 / 决策 / 协同 / 运营；`--fs-h3`、`--fw-semibold`、`--color-text`。 |
| 要点 | `<ul class="feature__list">` 2–3 条；`--fs-caption` / `--lh-caption` / `--color-text-body`；每条前置 `::before` 小方点 `var(--color-accent)`，左内边距 16px。 |
| 图标 | 复用现有 `.direction-card__icon` 的 SVG 规格（`28×28`、`--color-accent-2`，hover 变 `--color-accent`），或省略图标仅保留大词；二选一，全站统一。 |
| 要点内容 | 复用现有 `index.html` 已有表述，不新增事实：感知＝多传感器融合/定位/目标识别；决策＝决策规划/路径规划；协同＝车联网 V2X/OBU·RSU/C-V2X/车路协同；运营＝实训设备/课程实验/校企联合培养。正式文案由 content-strategist 定稿。 |
| 数据条 | 四栏下方接 `.stats`（`grid-template-columns: repeat(4, minmax(0,1fr))` ≥1280，2 列 <1280），`--stat` 数值/标签字号沿用现有 `.stat__value`/`.stat__label`；**四个占位原样保留**。 |

### 3.3 食速达展示区

| 项 | 规范 |
|---|---|
| 布局 | `<section class="section">`；`grid-template-columns: minmax(0,5fr) minmax(0,7fr)` ≥1024，`gap: var(--space-8)`；左侧文字，右侧两张图（`aspect-ratio: 1/1`），桌面/平板**并排**、手机单列上下。 |
| 左文 | eyebrow `SHISUDA` + H2「食速达无人配送」+ 一句定位 + 2–3 要点（`--fs-body` / `--lh-body`）；一个 `.button--link`「了解项目 →」（链接到 `projects.html` 或待确认）。示例描述复用现有「低速自动驾驶感知与决策平台 / 园区场景自主循迹」，正式文案待确认。 |
| 右图组 | `.showcase__grid`：两张图各 `aspect-ratio: 1 / 1`（side 与 campus 原图即 1024×1024，1:1 下 `object-fit: cover` 不产生裁切），`border-radius: var(--radius-md)` 10px，`gap: var(--grid-gap)`；≥768 两图并排，<768 单列上下。**不得用 4:3 裁切**：原图 1:1，4:3 cover 会切掉上下各 12.5%（底部自 y≈896 起切），必然裁掉 y≈950–1010 的「AI生成 WORK BUDDY」合规水印；改贴底定位又会切掉车顶传感器/学生头部。1:1 是兼顾水印与主体的唯一解。 |
| 悬浮/聚焦 | 图片不悬浮；文字链按钮沿用 `.button--link` hover（青色加下划线加粗）。 |

### 3.4 五个研究方向速览

| 项 | 规范 |
|---|---|
| 布局 | 沿用 `.direction-grid`。桌面 ≥1280 三列（5 张卡呈 3+2 排布），768–1279 两列，<768 单列；`gap: var(--grid-gap)`。 |
| 卡片 | 沿用 `.card.direction-card`：`min-height: 220px`、内边距 `--card-pad`、图标 28px、索引 `--fs-mini` mono、标题 `--fs-h3`、摘要 `--fs-caption` 两行截断、标签 `.tag`。 |
| 悬浮 | 沿用 `.direction-card:hover { transform: translateY(-2px) }` + 青描边 + `shadow-card-hover`；`prefers-reduced-motion` 下位移被全局降级取消。 |
| 内容 | 5 张卡的标题/摘要/标签全部保留，不改写。 |

### 3.5 项目成果 / 联系 CTA / 页脚（保留）

| 项 | 规范 |
|---|---|
| 项目成果 | 沿用 `.project-grid`（3 卡）+ `.placeholder--project`（3:2）；占位配图不动；`section--alt` 深底。 |
| 联系 CTA | 沿用 `.cta-panel`（`--radius-lg` 16px、`--color-surface` 底），`.button--mailto` 56px 高，复制邮箱交互不动。 |
| 页脚 | 沿用 `.site-footer` 三栏（`1.4fr 1fr 1.2fr` ≥1024）与备案行；不动。 |

### 3.6 组件样式与色彩/字号对照（沿用 tokens，不新增值）

**色彩系统（全部引用现有变量，对比度为脚本实测值，配深底 `--color-bg #0B1120`）：**

| 角色 | 变量 | HEX | 用途 | 对比度 | 达标 |
|---|---|---|---|---|---|
| 主色（青） | `--color-accent` | `#38BDF8` | 主按钮底、链接、强调、焦点 | 8.79:1 | ✅ AA |
| 主色 hover | `--color-accent-hover` | `#7DD3FC` | 主按钮悬浮 | 11.29:1 | ✅ AAA |
| 主色 active | `--color-accent-active` | `#0369A1` | 主按钮按下 | 实测 ≥3:1 | ✅ 大字 |
| 浅青文字 | `--color-accent-soft-text` | `#7DD3FC` | eyebrow、大词、tag 文字 | 11.29:1 | ✅ AAA |
| 辅色（紫） | `--color-accent-2` | `#A78BFA` | 图标、点缀 | 6.92:1 | ✅ AA |
| 标题文字 | `--color-text` | `#F5F7FB` | H1–H4 | 17.56:1 | ✅ AAA |
| 正文 | `--color-text-body` | `#C9D2E3` | 段落 | 12.38:1 | ✅ AAA |
| 次要文字 | `--color-text-muted` | `#9AA6BF` | 辅助 | 7.69:1 | ✅ AA |
| 说明文字 | `--color-text-caption` | `#8B97B2` | caption、mini、图注 | 6.43:1 | ✅ AA |
| 按钮反白字 | `--color-on-accent` | `#06121F` | 主按钮文字（配 `#38BDF8`） | 8.80:1 | ✅ AA |
| 成功 | `--color-success` | `#34D399` | 状态、复制成功 | 9.79:1 | ✅ AA |
| 警告 | `--color-warning` | `#FBBF24` | 状态 | 11.28:1 | ✅ AAA |
| 危险 | `--color-danger` | `#F87171` | 状态 | 6.81:1 | ✅ AA |
| 信息 | `--color-info` | `#60A5FA` | Alert 默认 | 7.41:1 | ✅ AA |

> 全部组合 ≥4.5:1（正文 AA 线）。**深色底 + 青紫点缀的既定关系不变**，本轮不新增任何色值。

**字体阶梯（指定变量名 + 各档实际值）：**

| 级别 | 变量 | <768 | ≥768 | ≥1024 | ≥1280 | 行高 | 字重 | 字距 |
|---|---|---|---|---|---|---|---|---|
| H1 | `--fs-h1` | 34px | 40px | 48px | 56px | `--lh-h1` 1.25→1.20 | `--fw-bold` | `--ls-h1` -0.02em |
| H2 | `--fs-h2` | 26px | 30px | 34px | 40px | `--lh-h2` 1.30→1.25 | `--fw-bold` | `--ls-h2` -0.01em |
| H3 | `--fs-h3` | 21px | 24px | 26px | 28px | `--lh-h3` 1.35 | `--fw-semibold` | — |
| H4 | `--fs-h4` | 18px | 19px | 20px | 21px | `--lh-h4` 1.40 | `--fw-semibold` | — |
| 导语 | `--fs-lead` | 17px | 18px | 18px | 18px | `--lh-body` 1.75 | `--fw-regular` | `--ls-body` 0 |
| 正文 | `--fs-body` | 16px | 16px | 16px | 16px | `--lh-body` 1.75 | `--fw-regular` | `--ls-body` 0 |
| 说明 | `--fs-caption` | 14px | 14px | 14px | 14px | `--lh-caption` 1.60 | `--fw-regular` | — |
| 极小/eyebrow | `--fs-mini` | 12px | 12px | 12px | 12px | `--lh-caption` 1.60 | `--fw-medium` | `--ls-caption` 0.02em |

**按钮四态（全部复用现有 `.button`，无需新增）：**

| 态 | 主按钮 `.button--primary` | 次按钮 `.button--secondary` |
|---|---|---|
| 默认 | `--color-accent` 底 / `--color-on-accent` 字 | 透明底 / `--color-border-strong` 边 / `--color-text-body` 字 |
| 悬停 | `--color-accent-hover` 底 + `translateY(-1px)` + `shadow-glow` | `--color-surface-hover` 底 + `--color-accent` 边与字 |
| 按下 | `--color-accent-active` 底 / `--color-text` 字 / 无位移 | `--color-surface` 底 + `--color-accent-active` 边 |
| 禁用 | `.button--disabled`：`--color-surface-hover` 底 / `--color-text-disabled` 字 / `pointer-events: none` | 同左 |
| 最小尺寸 | `min-height/min-width: var(--tap-min)` 44px | 同左 |

---

## 四、响应式策略（沿用现有 768 / 1024 / 1280 三档）

> 断点值来自 `tokens.css` 的 `--bp-md: 768px` / `--bp-lg: 1024px` / `--bp-xl: 1280px`。字号、间距、容器留白会随断点**自动分档**（见第三节表格），区块内只需处理"栏数变化"。

| 区块 | <768（手机） | 768–1023（平板） | 1024–1279（桌面） | ≥1280（宽屏） |
|---|---|---|---|---|
| **导航** | 汉堡抽屉（现有 `.site-nav__menu.is-open`），按钮 44×44 | 横排菜单，隐藏汉堡 | 横排，菜单 gap `--space-6` | 同左 |
| **Hero** | 单列；标题→副标题→按钮→图片（**图在标题下方**）；H1 34px；图 `aspect-ratio: 3/2` | 仍单列堆叠（图在下），H1 40px | **图文分栏** 5:7；图在右；H1 48px | 分栏 5:7；H1 56px；`--section-gap` 112px |
| **四栏特性区** | **1 列** | **2×2** | **4 列** | 4 列；数据条 4 列 |
| **数据条** | 2 列 | 2 列 | 2 列 | 4 列 |
| **食速达展示区** | 单列：文字→图 side→图 campus | 文字在上；两图并排（各 1:1） | **左右分栏** 5:7，右区两图**并排**（各 1:1） | 同左 |
| **研究方向** | 1 列 | 2 列 | 2 列 | 3 列（3+2） |
| **项目成果** | 1 列 | 2 列 | 3 列 | 3 列 |
| **CTA** | `.cta-panel` padding `--space-6`；邮件按钮 100% 宽 | padding `--space-8` | 同左 | 同左 |
| **页脚** | 1 列 | 2 列 | 3 列 `1.4fr 1fr 1.2fr` | 同左 |

**移动端导航形态明确**：汉堡按钮 `.site-nav__toggle`（44×44，`aria-expanded` + `aria-controls="primary-menu"`）点击展开**顶部下拉抽屉**，展开时 `.site-nav__menu` 加 `.is-open`（`max-height: 400px`、`visibility: visible`），此交互已由现有 `main.js` 实现，本轮不改。

---

## 五、图片使用规范（3 张食速达图）

### 5.1 落位与规格

| 文件 | 尺寸 | 落位区块 | 显示区域 | 裁剪 | 加载 | alt 文本（中文、描述性） |
|---|---|---|---|---|---|---|
| `assets/images/shisuda-hero.png` | 1536×1024 | 区块 1 Hero 右 7 列 | `aspect-ratio: 3/2`，`object-fit: cover` | 居中，不裁主体车辆 | `loading="eager"` + `fetchpriority="high"` + 显式 `width="1536" height="1024"` | `食速达自动驾驶外卖配送车行驶在校园道路上，车身集成感知传感器与封闭式配送箱` |
| `assets/images/shisuda-side.png` | 1024×1024 | 区块 3 展示区右图（并排左） | `aspect-ratio: 1/1`，`object-fit: cover`（原图即 1:1，不产生裁切） | **不裁切**，完整保留车顶传感器、配送箱与右下角水印 | `loading="lazy"` + `decoding="async"` + 显式 `width/height` | `食速达无人配送车侧面特写，展示车顶激光雷达与封闭式配送箱` |
| `assets/images/shisuda-campus.png` | 1024×1024 | 区块 3 展示区右图（并排右） | `aspect-ratio: 1/1`，`object-fit: cover`（原图即 1:1，不产生裁切） | **不裁切**，完整保留学生扫码取餐动作与右下角水印 | `loading="lazy"` + `decoding="async"` + 显式 `width/height` | `校园场景中学生使用手机扫码，从食速达无人配送车取餐` |

### 5.2 加载与防抖（CLS）

- 三张图**必须写 `width` / `height` 属性**（或用 CSS `aspect-ratio`），让浏览器预留空间，避免布局抖动——这是首屏 LCP 指标的关键。
- 首屏图 `fetchpriority="high"`；其余 `loading="lazy"`，滚动到视口附近才加载。
- 装饰性图标 SVG（导航 logo、方向卡图标、复制图标）保持 `aria-hidden="true" focusable="false"`，**不需要 alt**。

### 5.3 WebP 取舍（推荐方案）

> **推荐：三张图各导出一份 WebP（quality 80），HTML 用 `<picture>` 双格式，PNG 作回退。**

```html
<picture>
  <source srcset="assets/images/shisuda-hero.webp" type="image/webp">
  <img src="assets/images/shisuda-hero.png" alt="食速达自动驾驶外卖配送车行驶在校园道路上，车身集成感知传感器与封闭式配送箱"
       width="1536" height="1024" loading="eager" fetchpriority="high">
</picture>
```

- **理由**：WebP 相对 PNG 体积约降 40–60%，首屏大图收益最大；`<picture>` 让不支持 WebP 的环境自动回退 PNG，零风险。无构建步骤，手动导出一次即可（一次性成本）。
- **代价**：图片资源由 3 个变 6 个，需保证两份内容一致。若老板只给 PNG、不愿多存一份，则**退而求其次**：仅用 PNG，但必须压缩（首屏图控制在 300KB 内、展示图各 200KB 内）并保留上述 `width/height` + 加载策略。
- **不推荐 AVIF**：兼容性处理成本高于收益，本站无须引入。

---

## 六、无障碍要点（前端必须满足的硬项）

1. **对比度**：本规范所有文字/底色组合实测 ≥6.43:1（正文 AA 线 4.5:1），直接沿用 tokens 变量即可达标；**禁止**用青色当大段正文色、禁止灰底配灰字。
2. **标题层级连续不跳级**：全页**唯一 H1** = 新文案；四栏大词 `PERCEPTION` 等用 `<p>` 而非 `<h2>/<h3>`；区块标题用 H2，卡片标题用 H3；不得因为视觉需要跳级或用标题标签做样式。
3. **可点击区域 ≥44×44px**：所有按钮、链接（含 `.button--link`）、汉堡、复制按钮沿用 `--tap-min`；四栏要点为非交互文本，不做成可点。
4. **焦点态可见**：保留全局 `:focus-visible`（2px `--color-focus` 描边 + 2px offset）；新增的图文、卡片不得 `outline: none`。
5. **图片替代文本**：三张食速达图按 5.1 的 alt 填写（描述性、中文）；装饰性 SVG 用空 alt / `aria-hidden="true"`。
6. **语义标签**：Hero 用 `<section aria-labelledby="hero-title">`，四栏区、展示区同样带 `aria-labelledby`；四栏要点用 `<ul><li>`；数据条用 `<div class="stats" role="group" aria-label="实训室概览数据">`（沿用现状）。
7. **不靠颜色单独表意**：按钮状态、提示信息都要有文字或图标配合；复制邮箱的成功提示用 `role="status" aria-live="polite"`（已有）。
8. **动效降级**：保留 `@media (prefers-reduced-motion: reduce)` 全局降级；新增悬浮位移必须在该媒体查询中归零。
9. **键盘可达**：Tab 顺序 = DOM 顺序；Hero 图不插入可聚焦元素；主内容可用 `skip-link` 跳过导航（已有）。

---

## 七、给前端的改动清单

### 7.1 `index.html` 改动（只改首页）

| 区块 | 动作 |
|---|---|
| Hero `<section class="hero">` | ① `<h1>` 文案改为「欢迎来到智能网联汽车研究中心」；② `.hero__inner` 外包一层 `.hero__grid`，拆为 `.hero__copy`（标题/副标题/按钮/caption）与 `.hero__media`（`<picture>` 包 `shisuda-hero.png`）；③ 副标题、按钮、caption 文字与链接保持不动。 |
| 四栏特性区（新增） | 在 Hero 后插入 `<section class="section section--alt">`，结构：`.section__head` + `.feature-grid`（4 个 `<article class="card feature">`）+ 原 `.stats` 数据条（从原"我们做什么"区块移动过来，占位原样）。 |
| 食速达展示区（新增） | 在四栏区后插入 `<section class="section showcase">`，结构：`.showcase__inner`（5:7 分栏）、左侧 eyebrow/H2/说明/`.button--link`、右侧 `.showcase__grid`（两张 `<picture>`）。 |
| "我们做什么"原区块 | 文字段并入四栏区导语、`.stats` 移入四栏区后，删除原独立 `<section>`（避免重复）；**四个数字占位与文字说明原样搬迁，不改内容**。 |
| 研究方向 / 项目 / CTA / 页脚 | **不动**。 |

> 全程不触碰 `[实训室名称]`、邮箱、数字、人名等占位；不改任何 `<title>`/meta/JSON-LD（SEO 由 deploy-seo 负责，本轮只改视觉排版）。

### 7.2 `style.css` 新增类（BEM，小写连字符，色值字号间距全部引用现有变量）

```css
/* Hero 图文分栏 */
.hero__grid      { display:grid; grid-template-columns:minmax(0,1fr); gap:var(--space-8); align-items:center; }
.hero__media     { width:100%; }
.hero__img       { width:100%; aspect-ratio:3/2; object-fit:cover; object-position:center;
                   border-radius:var(--radius-lg); border:1px solid var(--color-border); }
@media (min-width:1024px){
  .hero__grid    { grid-template-columns:minmax(0,5fr) minmax(0,7fr); }
}
.hero__copy .hero__title { max-width:12em; }

/* 四栏特性区 */
.feature-grid    { display:grid; grid-template-columns:repeat(1,minmax(0,1fr)); gap:var(--grid-gap); }
.feature         { min-height:240px; padding:var(--card-pad); }
.feature__word   { font-family:var(--font-mono); font-size:var(--fs-h4); font-weight:var(--fw-semibold);
                   letter-spacing:var(--ls-caption); text-transform:uppercase;
                   color:var(--color-accent-soft-text); margin:0 0 var(--space-2); }
.feature__title  { margin:0 0 var(--space-3); color:var(--color-text); }
.feature__list   { list-style:none; font-size:var(--fs-caption); line-height:var(--lh-caption);
                   color:var(--color-text-body); }
.feature__list li{ position:relative; padding-left:var(--space-4); margin-bottom:var(--space-2); }
.feature__list li::before{ content:""; position:absolute; left:0; top:.65em;
                   width:6px; height:6px; background:var(--color-accent); }
@media (min-width:768px)  { .feature-grid{ grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (min-width:1024px) { .feature-grid{ grid-template-columns:repeat(4,minmax(0,1fr)); } }

/* 食速达展示区 */
.showcase__inner { display:grid; grid-template-columns:minmax(0,1fr); gap:var(--space-8); align-items:center; }
.showcase__body  { max-width:var(--text-measure); }
.showcase__grid  { display:grid; grid-template-columns:minmax(0,1fr); gap:var(--grid-gap); }
/* 1:1 不裁切：原图即 1024×1024，须完整保留右下角「AI生成 WORK BUDDY」合规水印；切勿改 4/3 cover */
.showcase__img   { width:100%; aspect-ratio:1/1; object-fit:cover; object-position:center;
                   border-radius:var(--radius-md); border:1px solid var(--color-border); }
@media (min-width:768px)  { .showcase__grid{ grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (min-width:1024px) { .showcase__inner{ grid-template-columns:minmax(0,5fr) minmax(0,7fr); } }
```

- 复用、不新增：`.container` / `.section` / `.section--alt` / `.section__head` / `.eyebrow` / `.lead` / `.caption` / `.button*` / `.card` / `.tag` / `.stats` / `.stat*` / `.cta-panel` / `.site-footer*` / `.hero::before`。
- 新增类的 `prefers-reduced-motion` 处理：本批类无 transform 动画，无需额外降级；如后续加位移，须并入现有降级媒体查询。

### 7.3 `tokens.css`

- **结论：本轮不动。** 98 个变量全部够用，不新增、不修改任何值。
- 可选微调（**仅作为待拍板项，未获确认前不执行**）：若老板追求 Pony.ai 式"更炸"的首屏，可把 1280 档 `--fs-h1` 从 56px 提到 64px——但这会波及全站所有 H1（含内页），与"不动其他 4 页"冲突，故默认**不采纳**，优先用 `.hero__title { font-size: ... }` 局部放大替代。

---

## 这套规范的关键取舍

用「改版式、不改皮肤」换取零风险：所有色值/字号/间距/断点复用已冻结的 tokens，前端只需调整 DOM 结构与加少量布局类——好处是其他 4 页零回归、对比度已被实测验证，代价是首屏 H1 上限被现有 token 锁在 56px，视觉冲击略逊于 Pony.ai 的超大标题。

## 前端最容易做走样的 2 个点

1. **Hero 图文分栏的移动端顺序与图片变形**：务必用 `.hero__grid` 的单列 DOM 顺序保证"图在标题下方"，且 `.hero__img` 必须同时写 `aspect-ratio: 3/2` + `object-fit: cover` + 显式 `width/height`；少了任何一项，都会出现图片压扁或因无占位高度导致的 CLS 抖动。
2. **四栏大词的语义与标题层级**：`PERCEPTION` 等必须用 `<p class="feature__word">`，一旦前端图省事写成 `<h3>/<h2>`，全页 H 层级立刻乱（H1 后直接多出 4 个同级标题），既破坏无障碍也破坏 Pony.ai 式"大词是装饰、不是标题"的克制感。

## 需要用户拍板的 1–2 个决策

1. **食速达展示区版式**：本规范推荐"左文右图（5:7）分栏"；若老板更想要 Pony.ai 那种"三栏业务卡片"阵列，需要补充第 3 张卡的内容与第 4 个主题，请拍板用哪种。
2. **图片格式与首屏字号**：是否接受"PNG + WebP 双份 `<picture>`"（推荐，首屏更快）？以及首屏 H1 是否要在 1280 档突破 56px 局部放大到 64px（不改 tokens 前提下）——请二选一确认。
