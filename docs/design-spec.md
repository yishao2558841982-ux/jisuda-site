# 视觉设计规范 · [实训室名称] 展示站

> 文档版本：v1.0 ｜ 状态：可供前端直接落地
> 作者：颜一屏（ui-designer）｜ 团队：lab-showcase-site
> 输入依据：`docs/site-spec.md` v1.1、`docs/content-plan.md`、website-build `references/design-tokens.md`
> 适用工作区：`C:/Users/yishao/WorkBuddy/2026-12-10-17-21-32/`
> 唯一变量源：`src/css/tokens.css`——**本文件第 3 节代码块是 tokens.css 的完整内容，前端原样复制，不在其他文件另定义颜色/字号/间距数值**

---

## 1. 设计目标与三词关键词

### 1.1 三个形容词 + 一个参照物

**深空（Deep Space）／精密（Precision）／可读（Legible）** —— 参照 **Linear 官网** 的暗色秩序感，叠加 Vercel 的克制留白与细描边。

| 词 | 在页面上的具体表现 |
|---|---|
| 深空 | 页面底 `#0B1120` 而非纯黑；卡片底比页面底亮 1 级；区块之间靠"层级抬升"而非靠分割线堆砌；局部仅用一条青色渐变光带暗示数据流动，不做满屏粒子动画 |
| 精密 | 所有数字（设备台数、百分比、编号、年月）用等宽数字 `tabular-nums`；卡片圆角统一 10px、描边统一 1px；网格对齐到 24px gutter；标签统一 pill 形态 |
| 可读 | 正文 `#C9D2E3` 对页面底 **12.38:1**、对卡片底 **11.25:1**；亮色只承担强调与导航，不承担长文本；正文固定 16px/1.75，不随视口缩放 |

### 1.2 一句话理由

智能网联实训室的访客是评审、合作方与学生——他们要的是"这地方是不是真的在做事"的证据，不是炫技；深空底 + 双亮色的组合能在不开图片的情况下就给出科技感，而把对比度做到 12:1 则保证长段成果描述在深色环境里依然能读完。

### 1.3 四条不可漂移的原则

1. **亮色是标点符号，不是正文。** 点缀色只出现在按钮、链接、标签、焦点环、1px 强调线和数字高亮；禁止用于超过一行连续文本。
2. **缺图不等于缺块。** 所有封面/头像位必须有占位态（深色底 + 细网格纹理 + 图标 + 文字），保持与有图时相同的宽高比与最小高度。
3. **等宽数字出现在任何数字上。** 信任条、成果数据、日期、编号一律 `font-variant-numeric: tabular-nums`，避免数字跳动造成"廉价感"。
4. **移动端不缩字号，只缩间距与列数。** 360px 下正文仍是 16px，变化的是栅格变 1 列、区块间距降到 56px、容器左右留白降到 20px。

---

## 2. 完整色板

> 所有对比度均为 **WCAG 2.1 相对亮度公式实测值**，背景固定为下表标注的底色。数值保留两位小数。
> PASS 判定：正文 <18.66px 需 ≥4.5:1；大标题 ≥24px 或 ≥18.66px 加粗需 ≥3:1；承担信息的图标/边框需 ≥3:1。

### 2.1 背景层级（由深到浅，共 5 级）

| Token | HEX | 用途 | 对 `#0B1120` 的对比 | 备注 |
|---|---|---|---|---|
| `--color-bg` | `#0B1120` | 页面底色（全站默认） | 1.00:1（基准） | 不用纯黑 `#000`，降低亮度环境下的断层感 |
| `--color-bg-alt` | `#0F1628` | 交替区块带（首屏信任条、成果数据条衬底） | 1.11:1 | 只用 CSS 渐变，不引图片 |
| `--color-surface-inset` | `#0E1526` | 内嵌块：可复制邮箱框、代码/说明框 | 1.06:1 | 比卡片更沉，形成"凹进去"的层次 |
| `--color-surface` | `#151B2E` | 卡片底、方向/项目/成员卡 | 1.41:1 | 与页面底有明确但不过度的分离 |
| `--color-surface-hover` | `#1E2740` | 卡片 hover、下拉面板、禁用按钮底 | 1.78:1 | 最高层级，浮在卡片之上 |

> 背景之间的低对比是**刻意的**——它们靠 1px 描边 `--color-border` 划分边界，不靠亮度差。承担信息的是描边与文字，不是背景色差。

### 2.2 前景层级

| Token | HEX | 用途 | 对页面底 `#0B1120` | 对卡片底 `#151B2E` | 对悬浮底 `#1E2740` | 判定 |
|---|---|---|---|---|---|---|
| `--color-text` | `#F5F7FB` | H1–H4、主标题、强调数字 | **17.56:1** | **15.94:1** | 15.05:1 | PASS（远超） |
| `--color-text-body` | `#C9D2E3` | 正文、副标题、卡片描述 | **12.38:1** | **11.25:1** | **9.73:1** | PASS（远超） |
| `--color-text-muted` | `#9AA6BF` | 次要文字、字段标签、卡片辅助信息 | **7.69:1** | **6.99:1** | 6.05:1 | PASS |
| `--color-text-caption` | `#8B97B2` | 图注、页脚说明、时间戳、极小程序 | **6.43:1** | **5.84:1** | 5.05:1 | PASS |
| `--color-text-disabled` | `#7E89A3` | 禁用按钮文字、placeholder | **5.37:1** | 4.87:1 | **4.22:1** | PASS（禁用态本可豁免，仍达标） |
| `--color-on-accent` | `#06121F` | 亮色实底按钮上的文字 | — | — | — | 见 2.3 |

### 2.3 点缀色（严格 2 个身份色，不增加第 3 个）

| Token | HEX | 角色 | 对页面底 | 对卡片底 | 对悬浮底 | 承载文字时的前景 | 该前景对比 |
|---|---|---|---|---|---|---|---|
| `--color-accent` | `#38BDF8` | **主亮色（青）**：主 CTA、链接、当前页高亮、焦点环、关键数字 | **8.79:1** | **7.98:1** | **6.91:1** | `#06121F` 实底上 | **8.80:1** |
| `--color-accent-2` | `#A78BFA` | **辅亮色（紫）**：次级强调、方向卡片序号、装饰性渐变第二端点 | **6.92:1** | **6.28:1** | **5.44:1** | `#06121F` 实底上 | **6.93:1** |

**派生色（只用于状态，不算身份色）**

| Token | HEX | 用途 | 对比度说明 |
|---|---|---|---|
| `--color-accent-hover` | `#7DD3FC` | 主按钮 hover 底 | `#06121F` 在上 **11.31:1** |
| `--color-accent-active` | `#0369A1` | 主按钮按下底 | `#F5F7FB` 在上 **5.53:1** |
| `--color-accent-soft` | `#16283A` | 青色标签/筛选 chip 底 | 配 `--color-accent-soft-text` 见下 |
| `--color-accent-soft-text` | `#7DD3FC` | 青色标签文字 | 对 `#16283A` **9.00:1** |
| `--color-accent-2-hover` | `#C4B5FD` | 辅按钮 hover 底 | `#06121F` 在上 **10.21:1** |
| `--color-accent-2-active` | `#7C3AED` | 辅按钮按下底 | `#F5F7FB` 在上 **5.31:1** |
| `--color-accent-2-soft` | `#241B3A` | 紫色标签底 | 配下行文字 |
| `--color-accent-2-soft-text` | `#C4B5FD` | 紫色标签文字 | 对 `#241B3A` **8.80:1** |

> **渐变仅允许一处**：首屏光带 `linear-gradient(90deg, var(--color-accent), var(--color-accent-2))`，且透明度 ≤0.55。禁止在正文背景、卡片底上使用渐变。

### 2.4 语义色

| Token | HEX | 用途 | 对页面底 `#0B1120` | 判定 |
|---|---|---|---|---|
| `--color-success` | `#34D399` | 成功状态、已完成标记 | **9.79:1** | PASS |
| `--color-warning` | `#FBBF24` | 注意、待补充数据提示 | **11.28:1** | PASS |
| `--color-danger` | `#F87171` | 错误、失效链接、`aria-disabled` 说明 | **6.81:1** | PASS |
| `--color-info` | `#60A5FA` | 信息提示、说明性 Alert | **7.41:1** | PASS |

语义色用于**文字与 1px 左边框**；语义底色统一用 `--color-surface` 或 `--color-surface-hover` 加深，不使用饱和色块铺底，避免与两个身份色抢注意力。

### 2.5 中性色阶（tokens 的色阶基底）

| 阶 | HEX | 语义映射 |
|---|---|---|
| 50 | `#F5F7FB` | `--color-text` 主标题 |
| 100 | `#E6EBF5` | 副标题（比主标题轻一级时可选用） |
| 200 | `#C9D2E3` | `--color-text-body` 正文 |
| 300 | `#9AA6BF` | `--color-text-muted` 次要文字 |
| 400 | `#8B97B2` | `--color-text-caption` 辅助文字 |
| 500 | `#7E89A3` | `--color-text-disabled` 禁用/占位 |
| 600 | `#64748B` | `--color-border-strong` 信息性描边，对页面底 **3.96:1**、对卡片底 **3.59:1** |
| 700 | `#3A4560` | 装饰性粗分隔 |
| 800 | `#2A3450` | `--color-border` 常规 1px 描边（装饰性，免对比要求） |
| 900 | `#151B2E` | `--color-surface` 卡片底 |
| 950 | `#0B1120` | `--color-bg` 页面底 |

### 2.6 对比度复核总表（前端验收直接照此核）

| 前景 / 背景 | 实测 | 用途 | 门槛 | 结论 |
|---|---|---|---|---|
| `#F5F7FB` / `#0B1120` | 17.56:1 | H1–H4 | 3:1 | PASS |
| `#C9D2E3` / `#0B1120` | 12.38:1 | 首页/内页正文 | 4.5:1 | PASS |
| `#C9D2E3` / `#151B2E` | 11.25:1 | 卡片正文 | 4.5:1 | PASS |
| `#9AA6BF` / `#151B2E` | 6.99:1 | 卡片次要文字 | 4.5:1 | PASS |
| `#8B97B2` / `#151B2E` | 5.84:1 | 卡片图注/页脚 | 4.5:1 | PASS |
| `#38BDF8` / `#0B1120` | 8.79:1 | 链接、导航当前项 | 4.5:1 | PASS |
| `#A78BFA` / `#0B1120` | 6.92:1 | 次级强调 | 4.5:1 | PASS |
| `#06121F` / `#38BDF8` | 8.80:1 | 主按钮文字 | 4.5:1 | PASS |
| `#06121F` / `#A78BFA` | 6.93:1 | 辅按钮文字 | 4.5:1 | PASS |
| `#7DD3FC` / `#16283A` | 9.00:1 | 青色标签 | 4.5:1 | PASS |
| `#C4B5FD` / `#241B3A` | 8.80:1 | 紫色标签 | 4.5:1 | PASS |
| `#64748B` / `#0B1120` | 3.96:1 | 信息性边框 | 3:1 | PASS |
| `#38BDF8` / `#0B1120`（焦点环） | 8.79:1 | `:focus-visible` | 3:1 | PASS |

### 2.7 明令禁止的组合

| 禁止组合 | 原因 |
|---|---|
| `--color-accent` 或 `--color-accent-2` 用作正文/长段描述 | 亮色大面积在深底上造成视觉疲劳，且会与链接语义混淆；只做强调 |
| `--color-border`（`#2A3450`）单独承载信息 | 对底仅 1.53:1，装饰性专用；需要表意时用 `--color-border-strong` |
| `--color-text-disabled` 用作常态正文 | 虽达标 5.37:1，但视觉上会被识别为"不可用" |
| 白底图片直接放在深色卡片上 | 白块跳脱；见第 10 节处理口径 |
| 语义饱和色大面积铺底（如整块 `#F87171` 背景） | 与身份色冲突，且破坏"深空"基调 |
| 纯黑 `#000000` 作为页面底或文字 | 页面底用 `#0B1120`；文字用 `#06121F` 仅作亮底前景 |

### 2.8 品牌色替换入口（品牌色尚未拍板）

老板一旦给出正式品牌色，只需改 `tokens.css` 中 **4 个值**：

```
--color-accent        ← 新品牌亮色（要求对 #0B1120 ≥ 4.5:1）
--color-accent-hover  ← 比品牌亮色亮一档
--color-accent-active ← 比品牌亮色暗一档
--color-accent-soft   ← 品牌色 12% 透明度叠在 #0B1120 上的等效实色
```

`--color-accent-2` 保持紫色不动作为辅助色，除非品牌色本身是紫色（此时把辅助色换成 `#34D399`）。**替换后必须重算第 2.6 节全部涉及该色的对比度并更新表格**，禁止只改色值不改文档。

---

## 3. tokens.css 变量清单

> 以下代码块**原样**写入 `src/css/tokens.css`。共 **98 个变量**。
> 命名全部小写连字符；mobile-first，断点内覆盖**同名变量**，因此 `style.css` 永远只引用一个名字。
> **断点数字不可用于 `@media`（CSS 自定义属性不能写在媒体查询条件里）**——`@media` 必须用代码块中的字面量 `768px / 1024px / 1280px`；`--bp-*` 三个变量只供文档说明与 JS `getComputedStyle` 读取。

```css
/* ============================================================
   tokens.css — [实训室名称] 展示站 全站唯一样式变量源
   色板 / 字号 / 间距由 docs/design-spec.md 冻结，勿在别处硬编码
   ============================================================ */

:root {
  /* ---- 中性色阶（11） ---- */
  --n-50:  #F5F7FB;
  --n-100: #E6EBF5;
  --n-200: #C9D2E3;
  --n-300: #9AA6BF;
  --n-400: #8B97B2;
  --n-500: #7E89A3;
  --n-600: #64748B;
  --n-700: #3A4560;
  --n-800: #2A3450;
  --n-900: #151B2E;
  --n-950: #0B1120;

  /* ---- 背景 / 表面（5） ---- */
  --color-bg:            #0B1120;
  --color-bg-alt:        #0F1628;
  --color-surface:       #151B2E;
  --color-surface-hover: #1E2740;
  --color-surface-inset: #0E1526;

  /* ---- 前景（6） ---- */
  --color-text:          #F5F7FB;
  --color-text-body:     #C9D2E3;
  --color-text-muted:    #9AA6BF;
  --color-text-caption:  #8B97B2;
  --color-text-disabled: #7E89A3;
  --color-on-accent:     #06121F;

  /* ---- 身份色 1 · 主亮色 青（5） ---- */
  --color-accent:           #38BDF8;
  --color-accent-hover:     #7DD3FC;
  --color-accent-active:    #0369A1;
  --color-accent-soft:      #16283A;
  --color-accent-soft-text: #7DD3FC;

  /* ---- 身份色 2 · 辅亮色 紫（5） ---- */
  --color-accent-2:           #A78BFA;
  --color-accent-2-hover:     #C4B5FD;
  --color-accent-2-active:    #7C3AED;
  --color-accent-2-soft:      #241B3A;
  --color-accent-2-soft-text: #C4B5FD;

  /* ---- 语义色（4） ---- */
  --color-success: #34D399;
  --color-warning: #FBBF24;
  --color-danger:  #F87171;
  --color-info:    #60A5FA;

  /* ---- 描边 / 焦点（4） ---- */
  --color-border:        #2A3450;
  --color-border-strong: #64748B;
  --color-divider:       #232C44;
  --color-focus:         #38BDF8;

  /* ---- 字体栈（2）：纯系统字体，零外部依赖 ---- */
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif;
  --font-mono: ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", Menlo, "Courier New", monospace;

  /* ---- 字号阶梯 · mobile 基准（8） ---- */
  --fs-h1:      34px;
  --fs-h2:      26px;
  --fs-h3:      21px;
  --fs-h4:      18px;
  --fs-lead:    17px;
  --fs-body:    16px;
  --fs-caption: 14px;
  --fs-mini:    12px;

  /* ---- 行高（6） ---- */
  --lh-h1:      1.25;
  --lh-h2:      1.30;
  --lh-h3:      1.35;
  --lh-h4:      1.40;
  --lh-body:    1.75;
  --lh-caption: 1.60;

  /* ---- 字重 / 字距（8） ---- */
  --fw-regular:  400;
  --fw-medium:   500;
  --fw-semibold: 600;
  --fw-bold:     700;
  --ls-h1:      -0.02em;
  --ls-h2:      -0.01em;
  --ls-body:     0;
  --ls-caption:  0.02em;

  /* ---- 间距刻度 · 4 基数（10） ---- */
  --space-1:   4px;
  --space-2:   8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  24px;
  --space-6:  32px;
  --space-7:  48px;
  --space-8:  64px;
  --space-9:  96px;
  --space-10: 128px;

  /* ---- 布局（10） ---- */
  --container-max: 1200px;
  --container-pad: 20px;
  --section-gap:   56px;
  --grid-gap:      16px;
  --card-pad:      20px;
  --nav-height:    60px;
  --tap-min:       44px;
  --text-measure:  68ch;
  --hero-min:      440px;
  --stat-split:    2px;

  /* ---- 圆角 / 描边 / 阴影（8） ---- */
  --radius-sm:   6px;
  --radius-md:  10px;
  --radius-lg:  16px;
  --radius-pill: 999px;
  --border-width: 1px;
  --shadow-card:       inset 0 1px 0 rgba(255,255,255,.04), 0 8px 24px rgba(0,0,0,.28);
  --shadow-card-hover: 0 0 0 1px rgba(56,189,248,.35), 0 12px 32px rgba(0,0,0,.40);
  --shadow-glow:       0 0 24px rgba(56,189,248,.25);

  /* ---- 动效（3） ---- */
  --transition-fast: 150ms;
  --transition-base: 240ms;
  --ease: cubic-bezier(.2,.7,.2,1);

  /* ---- 断点值 · 仅文档/JS 读取，不进 @media（3） ---- */
  --bp-md: 768px;
  --bp-lg: 1024px;
  --bp-xl: 1280px;
}

/* ---------- 断点覆盖：同名变量，style.css 无需分支 ---------- */
@media (min-width: 768px) {
  :root {
    --fs-h1: 40px;  --fs-h2: 30px; --fs-h3: 24px;
    --fs-h4: 19px;  --fs-lead: 18px;
    --lh-h1: 1.20;  --lh-h2: 1.25;
    --container-pad: 32px;
    --section-gap: 80px;
    --grid-gap: 24px;
    --card-pad: 24px;
    --nav-height: 64px;
    --hero-min: 520px;
  }
}

@media (min-width: 1024px) {
  :root {
    --fs-h1: 48px;  --fs-h2: 34px; --fs-h3: 26px; --fs-h4: 20px;
    --section-gap: 96px;
    --container-pad: 40px;
  }
}

@media (min-width: 1280px) {
  :root {
    --fs-h1: 56px;  --fs-h2: 40px; --fs-h3: 28px; --fs-h4: 21px;
    --section-gap: 112px;
  }
}
```

---

## 4. 字体阶梯

### 4.1 字体栈（纯系统字体，无第三方字体、无 CDN）

```css
/* 正文与标题共用 */
--font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
             "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif;
/* 仅数字、编号、日期、缩写（V2X / CAN / OBU）使用 */
--font-mono: ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono",
             Menlo, "Courier New", monospace;
```

最多两个字族。图标一律**内联 SVG**，不引图标字体、不引图标库。

### 4.2 阶梯表（桌面 ≥1280 为基准列，括号内为 360px 值）

| 级别 | 字号 desktop (mobile) | 行高 | 字重 | 字距 | 颜色 | 典型用途 |
|---|---|---|---|---|---|---|
| H1 | 56px (34px) | 1.20 (1.25) | 700 | -0.02em | `--color-text` | 每页唯一，首屏主标题 |
| H2 | 40px (26px) | 1.25 (1.30) | 700 | -0.01em | `--color-text` | 区块小标题（content-plan 的"小标题"） |
| H3 | 28px (21px) | 1.35 | 600 | 0 | `--color-text` | 方向名称、项目标题 |
| H4 | 21px (18px) | 1.40 | 600 | 0 | `--color-text` | 卡片标题、成员姓名 |
| 导语 Lead | 18px (17px) | 1.75 | 400 | 0 | `--color-text-body` | 首屏副标题、区块导语 |
| 正文 Body | 16px (16px) | 1.75 | 400 | 0 | `--color-text-body` | 所有正文段落，最大行宽 68ch |
| 辅助 Caption | 14px (14px) | 1.60 | 400 | 0.02em | `--color-text-caption` | 图注、卡片辅助信息、时间戳 |
| 极小 Mini | 12px (12px) | 1.50 | 500 | 0.02em | `--color-text-caption` | 标签、页脚备案行 |
| 等宽数字 Numeric | 继承所在级别 | 继承 | 600 | 0 | 所在级颜色 | 信任条、成果数据、日期、编号 |

### 4.3 数字与英文缩写规则

| 场景 | 规则 |
|---|---|
| 信任条 / 成果数据条的数字 | `font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1;` 数字部分 32px/700（移动 24px），单位"项/台/%"用 14px `--color-text-muted` |
| `V2X` `CAN` `OBU` `RSU` `C-V2X` | 用 `--font-mono`，字号继承正文，字距 0.02em，颜色 `--color-accent-soft-text`（浅青）以示术语，但**同一段内不超过 2 处** |
| 日期、年月、编号 | `--font-mono` + `--color-text-caption` |
| 占位数字（未回填时） | 显示 `—`（em dash）而非 `0` 或 `N`，避免访客误读为真实数据；仍用等宽字体 |

### 4.4 移动端规则

- 正文 **不缩小**：360px 下仍是 16px/1.75。禁止用 `vw` 控制正文字号。
- 只有 H1–H4 与导语按第 4.2 表降档；标签、页脚保持 12–14px 不降。
- 中文段首不缩进；段间距用 `--space-4`（16px），不用空行堆砌。

---

## 5. 间距与栅格

### 5.1 间距刻度

基础单位 **4px**。全部间距只能取以下值：

`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128`（对应 `--space-1` … `--space-10`）。

| 用途 | 取值 |
|---|---|
| 图标与文字间距 | 8px |
| 标签内部左右 padding | 12px |
| 卡片内部 padding | 24px 桌面 / 20px 移动 |
| 表单式条目（邮箱框）内部 padding | 16px 20px |
| 段落间距 | 16px |
| 卡片内部区块间距 | 24px |
| 导航菜单项间距 | 32px（桌面） |
| 栅格 gutter | 24px 桌面 / 16px 移动 |
| 区块纵向间距 | 112px ≥1280 / 96px ≥1024 / 80px ≥768 / 56px 360 |

### 5.2 容器与栅格

| 项 | 数值 |
|---|---|
| 内容最大宽度 | `--container-max: 1200px`（含两侧 padding 后内容区 1120px） |
| 容器左右安全边距 | 20px @360 / 32px @768 / 40px @≥1024 |
| 栅格 | 12 列，`gap: var(--grid-gap)`；卡片跨列而非硬编码宽度 |
| 正文最大行宽 | `--text-measure: 68ch`，超出不拉宽，居中或左对齐由所在区块决定 |
| 首屏最小高度 | 440px @移动 / 520px @≥768（内容多时自然增高，不裁切） |

### 5.3 卡片网格列数

| 断点 | 方向卡片 | 项目卡片 | 成员卡片 | 说明 |
|---|---|---|---|---|
| 360px（<768） | 1 列 | 1 列 | 1 列 | 卡宽 = 容器宽，不留侧栏 |
| 768–1023px | 2 列 | 2 列 | 2 列 | 平板双列 |
| 1024–1279px | 2 列 | 3 列 | 3 列 | 成果卡优先密度 |
| ≥1280px | 3 列 | 3 列 | 4 列 | 成果卡封顶 3 列，保证配图不小于 360px 宽 |

### 5.4 卡片几何规格

| 项 | 数值 |
|---|---|
| 圆角 | 卡片 `--radius-md: 10px`；大面板/首屏容器 `--radius-lg: 16px`；标签与 chip `--radius-sm: 6px` 或 pill |
| 描边 | `1px solid var(--color-border)`；hover 时 `1px solid var(--color-accent)` 半透明（等效 `rgba(56,189,248,.35)`） |
| 阴影 | 默认 `var(--shadow-card)`；hover `var(--shadow-card-hover)` |
| 最小高度 | 项目卡 320px（含封面 3:2）；方向卡 220px；成员卡 340px（含 4:5 头像）——**缺图时保持该高度不塌** |
| 封面比例 | 项目卡 3:2；方向卡 4:3；成员头像 4:5 |
| 内部顺序 | 封面 → 标题 → 描述 → 标签 →（可选）链接；顺序不因缺图改变 |

### 5.5 占位色块规格（无真实图片时统一使用）

```css
/* 占位色块：不是空白，是有纹理的深色块 */
background:
  repeating-linear-gradient(135deg, transparent 0 11px, rgba(255,255,255,.025) 11px 12px),
  var(--color-surface-hover);
border: 1px solid var(--color-border);
border-radius: var(--radius-md) var(--radius-md) 0 0;  /* 作为卡片封面时 */
```

- 居中放 24×24 内联 SVG 线条图标（`--color-text-disabled`）+ 下方 12px `--color-text-caption` 说明文字，如"项目配图待补"。
- 占位块必须带 `role="img"` 与 `aria-label="[项目名] 配图占位"`，不能是空 `<div>`。
- 真实图片到位后只替换 `src`，宽高比与 DOM 结构不变。

---

## 6. 组件样式规范

> 每个组件给**默认 / hover / focus-visible / active / disabled** 状态与关键 CSS 意图。
> 所有可点击元素 `min-height: var(--tap-min)`（44px）、`min-width: 44px`；所有交互元素 `transition: background var(--transition-fast) var(--ease), border-color var(--transition-fast) var(--ease)`。
> 统一焦点样式（**不得移除 outline**）：
> `:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; border-radius: var(--radius-sm); }`

### 6.1 顶部导航（全站一致）

**桌面（≥768px）**

| 项 | 规格 |
|---|---|
| 容器 | `position: sticky; top: 0; z-index: 100; height: var(--nav-height); background: rgba(11,17,32,.92); backdrop-filter: blur(12px); border-bottom: 1px solid var(--color-border)` |
| 内部 | 最大宽 1200px 居中，左 Logo / 右 5 项菜单，flex space-between |
| Logo | 纯文字标识 `[实训室名称]`，18px/700，左侧 24×24 内联 SVG 几何符号（`--color-accent`）；真实 Logo 到位后替换 SVG，文字保留为 fallback |
| 菜单项 | 16px `--color-text-body`，间距 32px，每项内边距 8px 12px，高 44px |
| 当前页 | 文字 `--color-accent`，下方 2px `--color-accent` 下划线，并加 `aria-current="page"`。**不能只靠颜色** |
| hover | 文字 `--color-accent`，背景 `--color-surface-hover`，圆角 6px |
| focus-visible | 统一焦点环 |
| 「联系」项 | 固定在菜单末位，用 `--color-accent` 1px 描边 pill（不是实底），与其他项区分但不抢主 CTA |

**移动（<768px，折叠阈值 = 767px）**

| 项 | 规格 |
|---|---|
| 形态 | **顶部下拉抽屉**，不是全屏遮罩、不是底部 tab bar。点击汉堡在 nav 下方展开面板，面板宽 = 视口宽，背景 `--color-bg-alt`，底部 1px `--color-border`，最多 5 行 |
| 汉堡按钮 | 44×44px，3 条 2px 横线（`--color-text`），`aria-expanded` / `aria-controls` 必填 |
| 展开动画 | `max-height` 0→面板高，`240ms var(--ease)`；`prefers-reduced-motion` 下取消 |
| 面板菜单项 | 每项高 48px，16px 文字，左侧 12px `--color-border-strong` 分隔；当前项加左侧 3px `--color-accent` 竖条 + `aria-current` |
| 常驻联系入口 | **汉堡左侧保留一个 44×44 的「联系」文字按钮**（12px），确保转化入口在折叠状态也可见（对应 site-spec §8.3） |
| 点击外部 / Esc | 关闭面板并把焦点还给汉堡按钮 |

### 6.2 主按钮（Primary Button）

| 状态 | 背景 | 文字 | 描边 | 其他 |
|---|---|---|---|---|
| 默认 | `--color-accent` `#38BDF8` | `--color-on-accent` `#06121F`（8.80:1） | 无 | 高 48px（移动 44px），padding 0 24px，圆角 `--radius-pill`，16px/600 |
| hover | `--color-accent-hover` `#7DD3FC` | 同上（11.31:1） | 无 | `transform: translateY(-1px)`，`box-shadow: var(--shadow-glow)` |
| focus-visible | 同默认 | 同默认 | 统一 2px 焦点环 + 2px offset | 焦点环在按钮外，不被裁切 |
| active（按下） | `--color-accent-active` `#0369A1` | `--color-text` `#F5F7FB`（5.53:1） | 无 | `transform: translateY(0)`，阴影移除 |
| disabled | `--color-surface-hover` `#1E2740` | `--color-text-disabled` `#7E89A3`（4.22:1） | 1px `--color-border` | `pointer-events: none; cursor: not-allowed`，必须带 `disabled` 属性或 `aria-disabled` |

> 主按钮每屏**最多 1 个**（联系页首屏、各页 CTA 区块各一个）；首页首屏的另一个入口降级为次按钮，见第 10 节冲突提示。

### 6.3 次按钮（Secondary Button）与文字按钮

| 状态 | 次按钮（描边型） | 文字按钮（链接型） |
|---|---|---|
| 默认 | 底 `transparent`，1px `--color-border-strong`（3.96:1）描边，文字 `--color-text-body` | 无底无描边，文字 `--color-accent`（8.79:1），下方 1px 下划线 |
| hover | 底 `--color-surface-hover`，描边 `--color-accent`，文字 `--color-accent` | 文字 `--color-accent-hover`，下划线 2px |
| focus-visible | 统一焦点环 | 统一焦点环 |
| active | 底 `--color-surface`，描边 `--color-accent-active` | 文字 `--color-accent-active` |
| disabled | 底 transparent，描边 `--color-border`，文字 `--color-text-disabled` | 文字 `--color-text-disabled`，去掉下划线 |
| 尺寸 | 高 48/44px，padding 0 24px，圆角 pill | 最小高 44px（用 padding 撑），16px |

### 6.4 方向卡片（ResearchDirection）

| 区域 | 规格 |
|---|---|
| 容器 | `--color-surface` 底，1px `--color-border`，圆角 10px，padding 24px，`min-height: 220px`，flex column |
| 序号 / 图标 | 左上 28×28 内联 SVG 图标，`--color-accent-2` 描边；右侧 12px `--font-mono` 序号 `01`–`05`，`--color-text-caption` |
| 名称 | H3 21–28px/600，`--color-text`，距图标 16px |
| 一句话说明 | 14–16px/1.75 `--color-text-body`，最多 2 行，超出省略号但不截标签 |
| 标签 | 底部，`--color-accent-soft` 底 + `--color-accent-soft-text` 字（9.00:1），圆角 6px，高 24px，padding 0 12px，12px/500，间距 8px |
| hover | 边框 `--color-accent` 半透明，阴影 `--shadow-card-hover`，图标描边转 `--color-accent`，`translateY(-2px)` |
| focus-within | 统一焦点环落在卡片外层 |
| 缺图 | 方向卡首页速览版若有配图位，走 5.5 占位规则；研究页正文版不加配图框，用图标代替 |

### 6.5 项目卡片（ProjectCard）

| 区域 | 规格 |
|---|---|
| 容器 | 同方向卡，`min-height: 320px`，padding 0（封面满宽），内容区 padding 24px |
| 封面 | 3:2；有图 `object-fit: cover`，`loading="lazy"`，描述性 alt；无图走 5.5 占位并保持 3:2 |
| 标题 | H3，`--color-text`，最多 2 行 |
| 描述 | 16px/1.75 `--color-text-body`，最多 3 行；含可量化数字时数字部分用 `--font-mono` + `--color-accent` 高亮 |
| 标签 | 同方向卡标签；点击后作为筛选 chip 触发筛选（见 6.9） |
| 链接 | 底部「查看详情 →」14px `--color-accent`；首发 `href="#"` 且 `aria-disabled="true"`，视觉降为 `--color-text-disabled`，点击不跳转 |
| hover | 卡片整体上抬 + 边框高亮；封面缩放 1.03（`prefers-reduced-motion` 下取消） |
| 筛选隐藏态 | `hidden` 属性，不占位；筛选后卡片重新流式排列，不出现空洞 |

### 6.6 成员卡片（TeamMember）

| 区域 | 规格 |
|---|---|
| 容器 | 同卡片，`min-height: 340px`，padding 0 |
| 头像 | 4:5 竖版，顶部；有图用真实深色底照片；**无图时禁止网图**，用首字母占位 |
| 首字母占位 | 底 `--color-surface-hover` + 5.5 网格纹理；居中 48px/700 `--font-mono` 首字母（姓拼音首字母或姓名首字），颜色 `--color-accent-soft-text`；下方 12px `--color-text-caption`「照片待补」 |
| 姓名 | H4 18–21px/600 `--color-text` |
| 角色 | 14px `--color-accent-2`（6.28:1 对卡片底），`--font-mono` 可选用 |
| 负责方向 | 12px `--color-text-caption`，前缀「方向 · 」 |
| 一句话简介 | 14px/1.6 `--color-text-body`，最多 2 行 |
| hover | 边框高亮，无位移（人员卡不做弹跳，保持稳重） |
| 注意 | `[姓名]` 占位时首字母显示 `?`，不编造人名 |

### 6.7 数字信任条 / 成果数据条

| 项 | 规格 |
|---|---|
| 容器 | 通栏，`--color-bg-alt` 底，上下 padding 32px，可加 1px 上下 `--color-divider`；无需图片 |
| 布局 | 桌面 4 等分（`grid-template-columns: repeat(4, 1fr)`），平板 2×2，移动 2×2（360px 下不挤成 1 列以免过长） |
| 数字 | 32px/700 `--font-mono` + `tabular-nums`，颜色 `--color-accent`；移动端 24px；占位时显示 `—` |
| 单位 | 14px `--color-text-muted`，紧跟数字右侧 4px |
| 标签 | 14px `--color-text-caption`，数字下方 8px，如「个研究方向」 |
| 分隔 | 桌面项间 1px `--color-divider` 竖线，上下留 16px；移动改为 2×2 网格线，不加竖线 |
| 动效 | 不做数字滚动动画（`prefers-reduced-motion` 且避免占位数字误导） |

### 6.8 提示 / Alert（语义色统一用法）

| 语义 | 左边框 3px | 文字 | 底色 | 图标 |
|---|---|---|---|---|
| success | `--color-success` | `--color-success` | `--color-surface` | 内联 SVG 勾 |
| warning | `--color-warning` | `--color-warning` | `--color-surface` | 内联 SVG 叹号 |
| danger | `--color-danger` | `--color-danger` | `--color-surface` | 内联 SVG 叉 |
| info | `--color-info` | `--color-info` | `--color-surface` | 内联 SVG i |

padding 16px 20px，圆角 6px，14px/1.6，图标 16×16 与文字间距 8px。**不能只靠颜色表意，必须有图标 + 文字标签。**

### 6.9 标签筛选 chip（项目成果页，P1）

| 状态 | 规格 |
|---|---|
| 默认 | 底 transparent，1px `--color-border-strong`，文字 `--color-text-muted`，高 36px（点击区撑到 44px），padding 0 16px，pill，14px |
| hover | 底 `--color-surface-hover`，文字 `--color-text-body` |
| 选中 | 底 `--color-accent-soft`，1px `--color-accent`，文字 `--color-accent-soft-text`（9.00:1），前置 ✓ 内联 SVG |
| focus-visible | 统一焦点环 |
| 语义 | `<button type="button" aria-pressed="true|false">`，不用 `<a>`；「全部」为默认选中 |
| 无 JS 降级 | 所有 chip 隐藏（`hidden`），项目卡全部显示，不影响阅读 |

### 6.10 页脚（全站复用）

| 项 | 规格 |
|---|---|
| 容器 | `--color-bg-alt` 底，顶部 1px `--color-border`，上 padding 48px 下 32px |
| 布局 | 桌面 3 栏（品牌+一句定位 / 页面导航 / 联系方式），平板 2 栏，移动 1 栏 |
| 品牌栏 | 18px/700 `--color-text`，下方 14px `--color-text-muted` 一句话 |
| 导航栏 | 5 个链接，14px `--color-text-body`，hover `--color-accent`，每行高 44px 的一半（保证点击区 44px 用 padding 撑） |
| 联系栏 | 邮箱明文（14px `--color-accent`，可复制）、单位、地址；地址纯文本不嵌地图 |
| 分隔线 | 1px `--color-divider`，上下 margin 24px |
| 备案行 | 12px `--color-text-caption`（6.43:1），左 `[备案号]`，右 `© [待替换：年份] [实训室名称]`；备案号未回填时保持占位文字，不留空 |
| 焦点 | 所有链接统一焦点环 |

### 6.11 可复制邮箱框（mailto 兜底）

| 项 | 规格 |
|---|---|
| 容器 | `--color-surface-inset` 底，1px `--color-border`，圆角 6px，高 48px，flex 横向 |
| 邮箱文本 | 16px `--font-mono` `--color-text-body`，`user-select: all`，padding 0 16px，overflow 省略但 title 属性给全值 |
| 复制按钮 | 右侧 44×44，内联 SVG 复制图标，hover 底 `--color-surface-hover`；点击后用 14px `--color-success` 文字「已复制」反馈（不弹 alert） |
| 焦点 | 复制按钮统一焦点环 |

### 6.12 mailto 联系按钮（主 CTA）

- 视觉规格完全复用 **6.2 主按钮**，但 `min-height: 56px`、padding `0 32px`、字号 18px/600，是**全站尺寸最大**的按钮。
- 文案固定来自 content-plan（如「发邮件聊合作」），不在设计层改写。
- 每个 mailto 按钮**下方 8px**放一行 12px `--color-text-caption` 兜底提示：「客户端没打开？复制下方邮箱发送」，并接 6.11 可复制邮箱框。
- 联系页首屏该按钮必须在 360px×640px 视口内可见（不要求首屏塞下全部内容，但按钮与提示要在首屏）。
- 全站 mailto 共用同一组装函数、收件人只从 `SITE_EMAIL` 常量取值（site-spec §5.2），按钮本身不硬编码邮箱。

---

## 7. 五页线框说明

> 线框中 `▓` = 视觉重心，`─` = 常规区块，`═` = 通栏分隔/数据条。
> 编号对应 `content-plan.md` 的区块号；每页标出唯一 H1 与视觉焦点。

### 7.1 首页 `index.html` —— 视觉重心：首屏 H1 + 数据条

```
┌──────────────────────────────────────────────────────────┐
│ NAV  Logo [实训室名称]      研究 项目 团队 联系(描边pill)  │  sticky 64px
└──────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────┐
│ ▓ 区块1 首屏                                             │
│   [细青紫渐变光带 1px，透明度 .55，仅顶部一条]            │
│   H1  [实训室名称]：聚焦智能网联汽车与车路协同的           │
│       实训与科研平台              56px/700  ← 唯一 H1     │
│   Lead 副标题 18px/1.75 最大 68ch                         │
│   [主按钮 看研究方向]  [次按钮 浏览项目成果]              │
│   ─ 信任条：成立年 / 设备台套 / 横向课题 / 合作企业        │
└──────────────────────────────────────────────────────────┘
═══════════════ section-gap 112px ══════════════════════════
┌──────────────────────────────────────────────────────────┐
│ ─ 区块2 我们做什么                                       │
│   H2 小标题 → 正文（左栏 68ch）                          │
│   ═ 数字条 4 等分：N个方向/N台套/N课题/N教师（等宽数字）  │
└──────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────┐
│ ─ 区块3 五个研究方向（速览）                             │
│   H2 → 3 列卡片（桌面）/ 1 列（360）                      │
│   每卡：序号图标 + 方向名 + 一句 + 标签                   │
│   底部文字链接「查看研究方向详情 →」                      │
└──────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────┐
│ ─ 区块4 正在做的项目（速览）                             │
│   H2 → 3 列项目卡（封面 3:2，无图走占位）                 │
│   底部文字链接「看全部项目成果 →」                        │
└──────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────┐
│ ▓ 区块5 合作与联系 CTA（色彩重心：青色大按钮）            │
│   深色大面板 radius16 → H2 → 正文 → [发邮件聊合作]        │
│   → 可复制邮箱框                                          │
└──────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────┐
│ FOOTER 三栏 → 分隔线 → [备案号] / ©年份 名称              │
└──────────────────────────────────────────────────────────┘
```

**阅读顺序**：定位 → 数字背书 → 能力 → 证据 → 联系。
**视觉重心**：首屏 H1（文字重心）+ 区块5 青色大按钮（色彩重心）。首屏不放大图，靠排版与光带建立科技感，避免白底截图跳脱。

### 7.2 项目成果 `projects.html` —— 代表性内页，视觉重心：筛选条 + 首排项目卡

```
┌──────────────────────────────────────────────────────────┐
│ NAV（当前项「项目」高亮：青字 + 2px 下划 + aria-current） │
└──────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────┐
│ ▓ 区块1 首屏  H1「从仿真到实车，这些项目都跑在真实设备上」│
│   Lead 副标题 → [次按钮 看研究方向]                       │
│   窄横向留白，不放封面大图，H1 即主视觉                   │
└──────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────┐
│ ▓ 筛选条（P1）：[全部✓] [车联网V2X] [车路协同]            │
│   [自动驾驶感知与决策] [智能网联汽车]  ← 选中态青底青字   │
└──────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────┐
│ 区块2 ─ 项目一卡  ┌ 封面 3:2 ┐                           │
│ 区块3 ─ 项目二卡  │ 标题 / 问题→做法→结果 / 标签 / 时间  │
│ 区块4 ─ 项目三卡  └ 占位时纹理块 + 图标 + 「配图待补」 ┘  │
│   桌面 3 列，768 两列，360 单列；无 JS 时筛选条隐藏       │
└──────────────────────────────────────────────────────────┘
═══════════════ 区块5 成果数据条 ═══════════════════════════
│  横向课题N / 论文N / 专利N / 竞赛N（等宽数字，4 等分）    │
┌──────────────────────────────────────────────────────────┐
│ ▓ 区块6 CTA 深色面板 →「有相似的问题？」→ [发邮件聊项目合作] │
│   → 可复制邮箱框                                          │
└──────────────────────────────────────────────────────────┘
│ FOOTER（同上，全站一致）                                  │
└──────────────────────────────────────────────────────────┘
```

**阅读顺序**：H1 → 筛选 → 成果证据（问题/做法/结果）→ 数据背书 → 联系。
**视觉重心**：筛选条（青色选中态引导交互）+ 首排三张项目卡的封面网格。

### 7.3 研究方向 `research.html` —— 视觉重心：五个方向卡的规则网格

| 顺序 | 区块 | 内容 | 视觉处理 |
|---|---|---|---|
| NAV | — | 当前项「研究」高亮 | 同 7.2 |
| ▓ 1 | 首屏 | H1「五条研究方向，从单车智能一直延伸到车路协同」+ Lead + 次按钮「看项目怎么落地」 | H1 即主视觉；右侧 28px 抽象内联 SVG（总线/通信线条），不引位图 |
| 2 | 方向一·智能网联汽车 | H3 名称 + 研究什么/怎么做/对应 | 长卡通栏，左侧 48px 图标列 + 右侧正文列 |
| 3 | 方向二·车联网 V2X | 同上 | 图标列交替使用 `--color-accent` / `--color-accent-2` 描边，制造节奏 |
| 4 | 方向三·自动驾驶感知与决策 | 同上 | 术语 `V2X` `CAN` 用等宽浅青 |
| 5 | 方向四·车路协同 | 同上 | 「怎么做」段落用 1px 左边框 `--color-border-strong` 区隔 |
| 6 | 方向五·智能交通系统 | 同上 | 最后一张卡底部留 `--space-2` 收尾 |
| ▓ 7 | CTA | 「找到对口的方向了？」+ [按方向联系老师] + 可复制邮箱 | 青色大按钮，色彩重心 |

**读数层级**：名称（H3）→ 研究什么（正文 + 加粗小标签）→ 怎么做（正文）→ 对应（14px caption，用 `--color-accent-soft` 小底框）。五张卡结构完全一致，扫读成本最低。

### 7.4 团队成员 `team.html` —— 视觉重心：成员卡网格的头像节奏

| 顺序 | 区块 | 内容 | 视觉处理 |
|---|---|---|---|
| NAV | — | 当前项「团队」高亮 | 同上 |
| ▓ 1 | 首屏 | H1「车辆、通信、算法都有人，团队按方向带项目」+ Lead + 次按钮「看团队做的项目」 | H1 为主视觉 |
| 2 | 团队构成 | H2 + 正文 + 数字条（N人/N方向/N研究生） | 数字条 `--color-bg-alt` 通栏，等宽数字 |
| ▓ 3 | 成员卡片 ×4 | 每张：4:5 头像 → 姓名 H4 → 角色（紫）→ 方向 → 简介 → 在研项目 | 桌面 4 列 / 1440；1024 三列；768 两列；360 单列。缺照时首字母占位，**不用网图** |
| 4 | CTA | 「想找某位老师聊？」+ [邮件联系团队] + 可复制邮箱 | 青色大按钮 |

**节奏控制**：头像统一 4:5， row 内顶对齐；角色颜色统一用辅亮色紫，与"研究"页区分（研究用青），让用户凭色彩就能感知换页。

### 7.5 联系 `contact.html` —— 视觉重心：首屏 mailto 大按钮（全站最大交互元素）

| 顺序 | 区块 | 内容 | 视觉处理 |
|---|---|---|---|
| NAV | — | 当前项「联系」高亮，且末位常驻 | 移动折叠时也可见 |
| ▓ 1 | 首屏 | H1「聊合作、问参观、谈课题，直接给我们发邮件」+ Lead + **[发邮件聊合作] 56px 大按钮** + 兜底提示「客户端没打开请手动复制」 | 大按钮首屏可见（360×640 内）；下方紧贴可复制邮箱框 |
| 2 | 分类联系入口 ×3 | 校企合作 / 学生加入 / 参观访问，每组：邮箱明文 + 小按钮 | 三张横向长卡，1px `--color-border`，按钮用次按钮规格，避免与主按钮抢视觉；若确认共用一个邮箱则删后两组 |
| 3 | 到访信息 | 地址 / 开放时间 / 电话 / 二维码（可选） | 地址纯文本；无真实二维码则**删掉该位**，不留空框 |
| 4 | 回复预期 | N 个工作日回复说明 | 14px `--color-text-muted` 一段 |
| — | FOOTER | 备案位 + 再放一次邮箱 | 转化兜底的第二道保险 |

**读数层级**：H1 → 大按钮 → 可复制邮箱 → 分类入口 → 到访信息。**首屏只有一个主按钮**，分类入口全部降级为次按钮，避免"三个主按钮"造成选择瘫痪。

---

## 8. 响应式断点策略

### 8.1 断点定义

| 断点 | 媒体查询 | 覆盖平台 | 说明 |
|---|---|---|---|
| 基础 | 无查询（mobile-first） | 320–767px，验收 360px | 所有 `:root` 基准值 |
| md | `@media (min-width: 768px)` | 平板，验收 768px | 导航展开、双列网格 |
| lg | `@media (min-width: 1024px)` | 小桌面 | 三列网格、字号第二档 |
| xl | `@media (min-width: 1280px)` | 桌面，验收 1440px | 字号顶档、四列成员卡、112px 区块间距 |

**折叠阈值明确：`max-width: 767px` 时导航折叠；≥768px 显示完整水平菜单。** 不用 640px 作为折叠点，因为 640–767px 的横向空间仍不足以容纳 5 项菜单 + Logo。

### 8.2 三档验收对照表

| 项 | 360px（基础） | 768px（md） | 1440px（xl） |
|---|---|---|---|
| 导航形态 | 顶部下拉抽屉 + 常驻「联系」按钮 + 44×44 汉堡 | 水平菜单全展开，5 项可见 | 同 md，容器居中限宽 1200px |
| Logo | 文字 16px + 20px 图标 | 文字 18px + 24px 图标 | 同 md |
| H1 | 34px / 1.25 | 40px / 1.20 | 56px / 1.20 |
| H2 / H3 | 26 / 21px | 30 / 24px | 40 / 28px |
| 正文 / 导语 | 16 / 17px（不缩） | 16 / 18px | 16 / 18px |
| 卡片网格 | 1 列 | 2 列 | 项目/方向 3 列，成员 4 列 |
| 栅格 gutter | 16px | 24px | 24px |
| 容器左右留白 | 20px | 32px | 40px |
| 卡片内边距 | 20px | 24px | 24px |
| 区块间距 | 56px | 80px | 112px |
| 数字条 | 2×2 | 2×2 | 4 等分 |
| 信任条数字 | 24px | 28px | 32px |
| mailto 主按钮 | 高 56px、宽 100% | 高 56px、宽 auto | 同 md |
| 页脚 | 1 栏 | 2 栏 | 3 栏 |
| 首屏最小高 | 440px | 520px | 520px |

### 8.3 防横向滚动硬规则

1. `html, body { overflow-x: hidden; }` 只作为最后保险，**不作为主要手段**。
2. 所有卡片 `min-width: 0`；长英文/邮箱 `overflow-wrap: anywhere`。
3. 12px 标签不设固定宽度，用 `flex-wrap: wrap`。
4. 360px 下任何元素宽度不得超过 `100vw - 40px`。
5. 验收方法：三档下用浏览器 DevTools 检查 `document.documentElement.scrollWidth === window.innerWidth`。

---

## 9. 无障碍要点（前端必须满足的硬项）

### 9.1 焦点样式（不得移除 outline）

```css
:focus-visible {
  outline: 2px solid var(--color-focus);   /* #38BDF8，对页面底 8.79:1 */
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}
/* 禁止：outline: none; / outline: 0; —— 除非同一规则里立刻给了等效替代 */
```

所有链接、按钮、chip、汉堡、复制按钮、当前页菜单项都要能用 Tab 到达并看到焦点环。焦点环不被 `overflow: hidden` 裁切。

### 9.2 色彩对比度复核（前端验收清单）

| 组合 | 实测 | 门槛 |
|---|---|---|
| 正文 `#C9D2E3` / 页面底 | 12.38:1 | ≥4.5:1 |
| 正文 `#C9D2E3` / 卡片底 | 11.25:1 | ≥4.5:1 |
| 次要 `#9AA6BF` / 卡片底 | 6.99:1 | ≥4.5:1 |
| 辅助 `#8B97B2` / 卡片底 | 5.84:1 | ≥4.5:1 |
| H1–H4 `#F5F7FB` / 页面底 | 17.56:1 | ≥3:1 |
| 链接 `#38BDF8` / 页面底 | 8.79:1 | ≥4.5:1 |
| 主按钮字 `#06121F` / `#38BDF8` | 8.80:1 | ≥4.5:1 |
| 信息性边框 `#64748B` / 页面底 | 3.96:1 | ≥3:1 |
| 焦点环 `#38BDF8` / 页面底 | 8.79:1 | ≥3:1 |

### 9.3 可点击区域

- 所有可点击元素 `min-height ≥ 44px`、`min-width ≥ 44px`（导航项、chip、复制按钮、汉堡、文字链接都用 padding 撑）。
- 相邻可点击元素间距 ≥ 8px；移动端 chip 之间 8px。

### 9.4 图片 alt 与占位责任

| 责任方 | 职责 |
|---|---|
| content-strategist | 在素材清单中为每张内容图提供描述性 alt 文本占位 |
| 前端 | 把 alt 写进 `<img>`；纯装饰图 `alt=""`；首屏非必需图加 `loading="lazy"`；占位色块用 `role="img" + aria-label` |
| 禁止 | 用文件名当 alt（如 `project-v2x-01.webp`）；占位图 alt 写「图片」 |

### 9.5 prefers-reduced-motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

滚动渐显（P2）与封面缩放在该模式下必须关闭；内容本身不依赖动画出现。

### 9.6 键盘可达顺序（每页）

```
跳过导航链接（Skip to content，视觉隐藏、focus 时显现）
  → 导航 Logo → 菜单项 1..5（含「联系」）
  → 移动：汉堡按钮 → 抽屉内菜单项
  → <main> H1 → 主 CTA → 次 CTA
  → 内容卡片（按 DOM 顺序，视觉顺序与 DOM 一致）
  → 筛选 chip（若启用）
  → 页脚链接 → 可复制邮箱 → 复制按钮
```

筛选后隐藏的卡片必须从 Tab 序列移除（用 `hidden` 属性，不要只 `display:none` 而保留 tabindex）。抽屉收起时内部链接设 `inert` 或 `tabindex="-1"`。

### 9.7 语义标签与不靠颜色单独表意

-  landmarks：`<header>` / `<nav aria-label="主导航">` / `<main id="main">` / `<section>` / `<article>` / `<footer>`。
- 每页恰好 1 个 `<h1>`；层级 h1→h2→h3 不跳级，不靠 CSS 伪造标题。
- 当前页：`aria-current="page"` + 下划线；筛选选中：`aria-pressed="true"` + ✓ 图标；汉堡：`aria-expanded` + `aria-controls`；详情禁用链接：`aria-disabled="true"`，并有 12px 文字说明「详情页建设中」。
- 降低亮度环境可读性：不用纯黑底与纯黑字；正文最小 16px；1px 极细字重只用于 ≥14px 的辅助文字；段落最大 68ch 防止扫读丢失行。

---

## 10. 已知风险与缓解

| 风险 | 对视觉的影响 | 缓解措施 |
|---|---|---|
| **白底截图跳脱** | 真图若白底，放在 `#151B2E` 卡片上会形成刺眼白块，破坏深空感 | 图片清单已约定深色底素材；上线前逐张核。临时素材先用占位纹理块；必须是白底截图时外套 8px `--color-bg-alt` 画布 + 1px `--color-border`，不做纯白直贴 |
| **纯占位内容不空塌** | `[实训室名称]`、`[姓名]`、`—` 数据若按常规排版会显得页面没做完 | 数字条用等宽 `—` 并保留数字字号与青色（骨架感而非空白）；卡片保持 5.3/5.4 的最小高度；头像用首字母占位；CTA 面板与光带照常渲染——**占位内容照样有完整视觉层次**；上线前全文搜 `[` 清零 |
| **品牌色未定** | 主亮色一旦被换成不符对比度的颜色，全站达标失效 | 第 2.8 节给出 4 值替换入口；替换必须重算第 2.6 节对比度表并改文档；现在用 `#38BDF8` 作可替换默认 |
| **图片素材未提供** | 项目/成员卡缺封面 | 5.5 占位纹理块 + `aria-label`，宽高比锁定，素材到位只换 `src` |
| **360px 折叠导航溢出** | 5 项菜单 + Logo 在小屏挤压 | 767px 即折叠，常驻「联系」按钮只占 44px；用 `scrollWidth === innerWidth` 实测三档 |
| **域名未备案** | 无视觉影响 | 页脚 `[备案号]` 位保留占位文字，不留空、不隐藏；备案通过后由部署工程替换 |
| **无真实二维码 / 合影** | 空框破坏版面 | 按 content-plan 口径：无真实素材就**删掉该位**，不放假二维码或网图 |

### 10.1 设计侧发现的文案/规格冲突（仅提出，不擅自修改，交 team-lead 裁定）

1. **首页首屏按钮数量**：`content-plan.md` 区块 1 给了两个按钮（「看研究方向」「浏览项目成果」），`site-spec.md` §3/§4 描述的是"主 CTA 指向 research.html"单数。视觉规范按**一主一次**处理（主=看研究方向，次=浏览项目成果），以免两个实底按钮抢视觉。若内容方坚持双主，需 team-lead 明确后我调整 7.1 线框。
2. **mailto 收件人数量**：`content-plan.md` 联系页区块 2 用三个不同邮箱，`site-spec.md` §5.2 冻结的是单一 `SITE_EMAIL` 常量 + 统一组装函数。视觉层两者都能落地（大按钮 + 三个次按钮），但前端实现必须以哪份为准需要 team-lead 拍板。规范中 6.11/6.12 暂按"一个主按钮 + 可复制邮箱兜底"设计，分类入口用次按钮规格，不与主按钮冲突。

---

## 关键取舍

**用"排版 + 1px 青紫光带 + 等宽数字"建立科技感，而不是靠大图和动效。** 代价是首屏没有强视觉图片，第一屏的冲击力不如实拍大图；换来的是在"图片素材全缺、内容全占位"的最坏情况下页面依然完整、不空塌，且完全无外部依赖、零加载阻塞。对比度做到 12:1 而非刚好 4.5:1，牺牲了一点"高级灰"的暧昧感，但保证评审在投影仪、低亮度笔记本上都能读完成果描述。

## 前端最容易做走样的 2 个点

1. **把点缀色当正文色。** `#38BDF8` 对深底 8.79:1 很亮，一旦有人把整段描述改成青色，页面会瞬间从"精密"变成"赛博霓虹"，且链接语义失效。严格执行第 2.7 节禁令：亮色只出现在按钮、链接、标签、焦点环、数字高亮和那条光带。
2. **缺图时把卡片高度一起删了。** 占位色块必须保留 3:2 / 4:5 宽高比与 5.4 节最小高度、纹理、图标、`aria-label`；否则素材未到位时五页会变成一叠纯文字列表，整个网格的节奏崩掉。必须按 5.5 节实现，不能只写个空 `<div>`。

## 需要用户拍板的 1–2 个决策

1. **正式品牌亮色**：若老板有 VI 色，请给 HEX；当前 `#38BDF8`（青）为可替换默认值，替换须按 2.8 节走并重算对比度。
2. **联系邮箱是一个还是三个**（对应 10.1 第 2 条）：一个邮箱走天下则视觉更聚焦、维护更省；拆三个则需在 contact.html 保留三张分类卡。二者视觉方案都已备好，选其一即可开工。

---

> **交付确认**：六节规范齐全（设计方向/色彩系统/字体阶梯/间距与栅格/组件样式/响应式断点），所有色值、字号、间距、圆角、断点均为具体数值，无"适中/合适"表述；对比度全部为实测值。前端可直接以第 3 节代码块创建 `src/css/tokens.css` 并按第 6 节组件规范实现。
