# 背景图搭配与落地规范（6 页 × 4 张背景图）

> 面向前端执行。依据：`assets/backgrounds/` 4 张 WebP（+ PNG 兜底）、现有白紫风格（`docs/light-theme-full-spec.md`）。
> 硬约束：不改代码、不 git、不生成图；**保留**现有 Logo、文案、紫色花纹、食速达图水印，不推翻上一轮成果。
> 所有展示类占位原样保留，无任何促销引导类话术（与 content-plan 调性一致）。

---

## 0. 关键事实纠正（先看这条，决定整套方案）

**老板/派单描述称 `bg-city` 为"浅色为主（白色/淡紫背景+青蓝城市）"，但实际查看图片：4 张全部是深蓝/暗色调，bg-city 尤其暗（上半部 RGB≈(2,3,24) 近黑，仅下半部是青蓝城市剪影）。** 实测采样（PIL 取文字落点区域平均色）：

| 图 | 文字区采样均值 | 明暗 | 结论 |
|---|---|---|---|
| `bg-city` | 顶部 RGB(2,3,24) | 近黑 | **不是浅色图** |
| `bg-tunnel` | 上方 RGB(23,64,143) | 深蓝 | 深 |
| `bg-lab` | 上方 RGB(8,20,27) | 近黑 | 深 |
| `bg-globe` | 右侧留白 RGB(2,11,53) | 深蓝 | 深 |

**因此"浅色图配深紫文字"方案不成立**（深紫 `#3B2359` 压在近黑底上对比度不足 2:1，会完全看不清）。本规范采用统一策略：**4 张图一律按"深色 Hero"处理——白字 + 深紫渐变遮罩**；正文区仍保持白底淡紫，不动。

第二处关键事实：**首页 Hero 现为图文分栏**（`.hero__grid` 5:7，右侧是食速达产品图 `shisuda-hero`）。若给首页 Hero 全幅铺深色背景，会同时压暗右侧白车产品图、破坏水印观感。故首页采用「**文字区局部背景 + 产品图保持原样**」模式，内页（无产品图）才用全幅 banner。详见 §1、§2。

---

## 1. 六页背景图分配表

| 页面 | 用图 | 模式 | 理由 | 复用情况 |
|---|---|---|---|---|
| `index.html` 首页 | `bg-city` | **文字区局部背景**（左 5 列），右 7 列仍放食速达产品图 | 超宽幅城市天际线做局部背景不裁切；深底白字承托 H1；右边白车产品图不受影响 | 首用 |
| `projects.html` 产品中心 | `bg-tunnel` | **全幅顶部 banner**（限高 420px） | 隧道光轨 + 中央小车最贴合"自动驾驶配送"产品页；小车在中下部，banner 裁切不会切掉主体 | 首用 |
| `research.html` 核心技术 | `bg-lab` | **全幅顶部 banner**（限高 440px） | 实验室 + 工程师 + 流线车 = 技术研发感，契合技术页 | 首用 |
| `team.html` 关于我们 | `bg-globe` | **全幅顶部 banner**（限高 420px） | 地球 + 电路板 = 公司愿景与布局；**右侧 45% 是大片深蓝留白**，正好放白字，主体地球在左不被遮挡 | 首用 |
| `contact.html` 联系我们 | `bg-city` | **窄幅 banner**（限高 240px） | 复用城市图收尾"落地场景"呼应首页；联系页信息密集，窄 banner 降低视觉干扰 | 复用（与首页同图不同高度/裁切） |
| `404.html` | `bg-tunnel` | **窄幅 banner**（限高 200px） | 复用隧道图，"回到正轨"隐喻；404 轻量处理不动用大图 | 复用（与产品页同图不同裁切） |

> 分配逻辑：4 张各有主页面（city→首页 / tunnel→产品 / lab→技术 / globe→关于），2 个辅助页（contact / 404）复用城市与隧道但**改高度与裁切定位**做区分，避免完全雷同。

### 1.1 每页文字色与遮罩

| 页面 | H1 色 | 副标题色 | 按钮 | 遮罩 |
|---|---|---|---|---|
| index（局部背景） | `#FFFFFF` | `#EFE7FB` | 主按钮 `#7C3AED` 白字；次按钮白描边+白字 | `.bg-scrim--local`：左→右 `rgba(18,11,32,.82)`→`.45` |
| projects / research / team（全幅） | `#FFFFFF` | `#EFE7FB` | 同上 | `.bg-scrim`：左→右 `rgba(18,11,32,.85)`→`.35`（team 因右侧留白可更浅） |
| contact / 404（窄幅） | `#FFFFFF` | `#EFE7FB`（或无副标题） | 同上 | `.bg-scrim--light`：整体 `rgba(18,11,32,.62)` |

> **淡紫导航条不随背景变**：导航仍在 Hero 之上保持淡紫底 `#ECE3F8`（sticky），与深色 Hero 形成明确分界——这是有意的层次，不要给导航加透明。

---

## 2. CSS 实现片段（可直接复制）

### 2.1 通用背景层（用 ::before 承载，不覆盖现有 DOM 与食速达图）

```css
/* ---- 全幅 banner 背景层：挂在 .hero 上 ---- */
.hero--bg { position: relative; isolation: isolate; overflow: hidden; }

.hero--bg::before {
  content: "";
  position: absolute; inset: 0; z-index: -2;
  background-image: url("../../assets/backgrounds/bg-lab.webp"); /* 各页替换 */
  background-size: cover;
  background-position: center center;
}

/* PNG 兜底：无 <picture> 语法用于 CSS background，改用 image-set 双格式 */
@supports (background-image: image-set(url("x.webp") type("image/webp"))) {
  .hero--bg::before {
    background-image: image-set(
      url("../../assets/backgrounds/bg-lab.webp") type("image/webp"),
      url("../../assets/backgrounds/bg-lab.png")  type("image/png")
    );
  }
}
```

> 说明：CSS `background-image` 不支持 `<picture>`，故用 `image-set()` 做 WebP/PNG 双格式（现代浏览器支持，旧浏览器走默认 WebP 行或补一条 PNG 兜底规则）。若团队更保守，可直接 `background-image:url(...webp)`，PNG 仅留档不引用——本站目标浏览器支持 WebP，推荐后者更简单。

### 2.2 遮罩层（三种强度）

```css
/* 全幅深色 Hero 遮罩（projects / research / team） */
.bg-scrim::after {
  content: ""; position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(90deg,
    rgba(18,11,32,.85) 0%, rgba(18,11,32,.68) 45%, rgba(18,11,32,.35) 100%);
}
/* 首页局部背景遮罩：只压左侧文字区 */
.bg-scrim--local::after {
  content: ""; position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(90deg,
    rgba(18,11,32,.82) 0%, rgba(18,11,32,.45) 52%, rgba(18,11,32,0) 78%);
}
/* 窄 banner 统一遮罩（contact / 404） */
.bg-scrim--light::after {
  content: ""; position: absolute; inset: 0; z-index: -1;
  background: rgba(18,11,32,.62);
}
```

### 2.3 深色 Hero 文字切换（覆盖现有深紫标题）

```css
/* 全幅深色 Hero 上的文字反白 */
.hero--bg .hero__title,
.hero--bg h1 { color: #FFFFFF !important; }
.hero--bg .hero__lead,
.hero--bg .lead,
.hero--bg .hero__note { color: #EFE7FB !important; }
.hero--bg .eyebrow { color: #C4B5FD !important; }   /* 浅紫，对深底 8:1+ */

/* 次按钮在深底上改白描边白字 */
.hero--bg .button--secondary {
  border-color: rgba(255,255,255,.75);
  color: #FFFFFF;
}
.hero--bg .button--secondary:hover {
  background: rgba(255,255,255,.14);
  border-color: #FFFFFF;
  color: #FFFFFF;
}
/* 主按钮保持主紫白字，不反色（5.70:1，见 §3） */
```

### 2.4 首页局部背景（关键：不压食速达产品图）

```css
/* 首页 Hero：背景只铺左侧文字栏，右侧产品图保持白底原样 */
.hero--local-bg { position: relative; }
.hero--local-bg::before {
  content: ""; position: absolute; z-index: -2;
  top: 0; bottom: 0; left: 0;
  width: 56%;                    /* 对应 .hero__grid 左 5/12 ≈ 42%，留余量到 56% 保证渐变自然 */
  background: url("../../assets/backgrounds/bg-city.webp") center left / cover no-repeat;
  border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
}
/* 叠加左重右无的渐隐遮罩，让背景右缘自然融入白底 */
.hero--local-bg::after {
  content: ""; position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(90deg,
    rgba(18,11,32,.82) 0%, rgba(18,11,32,.62) 40%, rgba(255,255,255,0) 62%);
}
/* 首页 H1/副标题反白，仅作用于 .hero__copy 内 */
.hero--local-bg .hero__copy .hero__title { color: #FFFFFF !important; }
.hero--local-bg .hero__copy .hero__lead,
.hero--local-bg .hero__copy .hero__note { color: #EFE7FB !important; }
.hero--local-bg .hero__copy .eyebrow { color: #C4B5FD !important; }
```

> **首页移动端注意**：<1024 时 `.hero__grid` 变单列、产品图在文字下方，`::before` 的 56% 宽度会只覆盖上半屏文字区——需用媒体查询把局部背景改为整块顶部条（见 §4）。

### 2.5 各页背景定位微调（主体不被切）

```css
/* projects：隧道小车在中下部，背景略上移让车落在视口下半 */
.hero--projects::before { background-position: center 58%; }
/* research：实验室车与工程师集中在画面中部，居中即可 */
.hero--research::before { background-position: center center; }
/* team：地球在左，右侧留白放文字，背景左对齐 */
.hero--team::before { background-position: left center; }
/* contact：城市天际线在底部，窄 banner 让天际线露出 */
.hero--contact::before { background-position: center 70%; }
/* 404：隧道中央小车 */
.hero--404::before { background-position: center 60%; }
```

---

## 3. 对比度自检（实测）

采样方法：取各图文字落点区域平均底色，叠加 `rgba(18,11,32,.72)` 深紫遮罩后计算 WCAG 对比度。

| 组合 | 实测对比度 | 要求 | 达标 |
|---|---|---|---|
| 白字 `#FFFFFF` / bg-city 遮罩后 RGB(14,9,30) | **19.51:1** | ≥4.5:1 | ✅ AAA |
| 白字 / bg-tunnel 遮罩后 RGB(19,26,63) | **16.84:1** | ≥4.5:1 | ✅ AAA |
| 白字 / bg-lab 遮罩后 RGB(15,14,31) | **19.04:1** | ≥4.5:1 | ✅ AAA |
| 白字 / bg-globe 遮罩后 RGB(14,11,38) | **19.19:1** | ≥4.5:1 | ✅ AAA |
| 副标题 `#EFE7FB` / 各遮罩后底色 | **14.03–16.25:1** | ≥4.5:1 | ✅ AAA |
| eyebrow `#C4B5FD` / 深底遮罩后 | 约 10:1 | ≥4.5:1 | ✅ AA |
| 主按钮白字 / `#7C3AED` | **5.70:1** | ≥4.5:1 | ✅ AA |
| 次按钮白字 / 白描边（深底） | 白字对深底 >16:1 | ≥4.5:1 | ✅ AAA |
| 正文区不变：深紫 `#3B2359` / 白底 | **13.37:1** | ≥4.5:1 | ✅ AAA |
| 正文区不变：次要 `#6B5F82` / 白底 | **5.86:1** | ≥4.5:1 | ✅ AA |

> 全部达标。深色 Hero 白字对比度极高（16–19:1），即使遮罩因图而异也有充足余量；**不要因为"怕太暗"把遮罩透明度降到 .4 以下**——bg-tunnel 遮罩前上方仅 9.69:1，降太多会削弱余量（虽仍达标）。

---

## 4. 响应式（375 / 768 / 1440）

| 断点 | 全幅 banner（projects/research/team） | 首页局部背景 | 窄 banner（contact/404） |
|---|---|---|---|
| **1440** | Hero 高 420–440px，`cover`，按 §2.5 定位；文字左对齐占 45–55% | 左 56% 背景 + 右产品图 7 列，分栏完整 | 高 200–240px，横向铺满 |
| **768** | Hero 高 360px，`background-position` 同上；文字左对齐，字号按 tokens 降档 | 背景降为顶部整宽条 + 产品图在下（见下方媒体查询） | 高 200px |
| **375** | Hero 高 300px，主体可能裁切：隧道/实验室车居中保留，team 地球左对齐**必要时改 `background-position: 35% center`** 让地球进入视口；文字仍需遮罩 | 背景整宽顶部 260px，产品图在下方白底区 | 高 160px |

```css
/* 首页局部背景的移动端处理 */
@media (max-width: 1023px) {
  .hero--local-bg::before {
    width: 100%; height: 280px; bottom: auto;
    border-radius: 0 0 var(--radius-lg) var(--radius-lg);
    background-position: center top;
  }
  .hero--local-bg::after {
    height: 280px; bottom: auto;
    background: linear-gradient(180deg, rgba(18,11,32,.82), rgba(18,11,32,.35));
  }
}
@media (max-width: 767px) {
  .hero--local-bg::before, .hero--local-bg::after { height: 220px; }
  /* 移动端文字反白只覆盖落在背景内的标题区；副标题/product 若在白底区则改回深紫 */
  .hero--local-bg .hero__copy .hero__lead { color: var(--color-text-body) !important; }
}
/* 全幅 banner 高度分档 */
.hero--bg { min-height: 300px; }
@media (min-width: 768px)  { .hero--bg { min-height: 360px; } }
@media (min-width: 1024px) { .hero--bg { min-height: 420px; } }
.hero--contact, .hero--404 { min-height: 160px; }
@media (min-width: 768px)  { .hero--contact, .hero--404 { min-height: 220px; } }
```

> **移动端最易出错**：首页 <768 时产品图在标题下方白底区，若副标题仍反白会看不清——上方的媒体查询已把 `.hero__lead` 改回 `var(--color-text-body)`，前端务必保留这条覆盖。

---

## 5. 前端改动清单

### head（6 页通用）
- 可选加首屏背景预加载（仅首屏用到的那张）：`<link rel="preload" as="image" href="assets/backgrounds/bg-city.webp" fetchpriority="high">`（首页）；其余页预加载各自图。
- favicon / Logo / meta / JSON-LD 沿用上一轮，**不动**。

### body（6 页）
- 每页 `<section class="hero ...">` 加对应修饰类：
  - index：`.hero.hero--local-bg.bg-scrim--local`（保留内部 `.hero__grid` + 食速达产品图，不删）
  - projects：`.hero.hero--bg.hero--projects.bg-scrim`
  - research：`.hero.hero--bg.hero--research.bg-scrim`
  - team：`.hero.hero--bg.hero--team.bg-scrim`
  - contact：`.hero.hero--bg.hero--contact.bg-scrim--light`
  - 404：`.hero.hero--bg.hero--404.bg-scrim--light`
- 正文区（`.section` 等）**不加背景**，保持白底——不要给 `<body>` 加全局背景图。

### style.css 新增类
- `.hero--bg` / `.hero--bg::before` / `.hero--bg::after`（§2.1–2.2）
- `.bg-scrim` / `.bg-scrim--local` / `.bg-scrim--light`（§2.2）
- `.hero--local-bg` 及伪元素（§2.4 + §4 媒体查询）
- 文字反白覆盖组（§2.3）
- 各页定位类 `.hero--projects` / `.hero--research` / `.hero--team` / `.hero--contact` / `.hero--404`（§2.5）

### 需覆盖的现有样式
- `.hero__title` / `h1` 的 `color: var(--color-text)` → 深色 Hero 内改 `#FFFFFF`（用 §2.3 的 `!important` 覆盖组，避免逐页改 HTML）。
- `.lead` / `.hero__lead` / `.eyebrow` 的深紫字 → 深色 Hero 内反白。
- `.button--secondary` 深底描边 → 白描边白字。
- **不动**：紫色花纹 `.orn--*`（在深色 Hero 上可保留，opacity 凋低到 .06 避免过亮）、食速达 `.hero__img`、Logo、导航样式。

---

## 6. 性能

| 项 | 策略 |
|---|---|
| 格式 | 主用 WebP（bg-city 406KB / lab 328KB / globe 170KB / tunnel 60KB），PNG 作兜底留档 |
| 加载 | CSS `background-image` 默认随样式加载，无法懒加载；首屏图用 `<link rel="preload">` 提前请求；非首屏页无需 preload |
| 体积提示 | bg-city 406KB 最大（超宽幅 4433px），建议前端确认 CDN/缓存；tunnel 仅 60KB 最轻，404 复用它成本低 |
| 解码 | 超宽图（4433×1645 / 4398×1910）在移动端按 `cover` 裁切会解码整图，建议后续如需优化可另出窄屏裁剪版——本轮不生成新图，用 `background-size: cover` 接受现状 |
| 重绘 | 背景放 `::before` 且 `z-index:-2`，不参与布局；遮罩 `::after` 用纯 CSS 渐变，无额外请求 |

---

## 验收清单

- [ ] 6 页背景图分配与 §1 一致；每页视觉可区分（contact/404 复用但高度/裁切不同）。
- [ ] 深色 Hero 上 H1/副标题为白/浅紫字，对比度抽检 ≥4.5:1（§3）。
- [ ] 首页右侧食速达产品图仍在白底上、水印完整未受压暗；移动端副标题回深紫（§4 媒体查询生效）。
- [ ] 375/768/1440 三档：主体（隧道小车、实验室车、地球）未被切掉；无横向滚动。
- [ ] 淡紫导航条保持淡紫底，未变透明；正文区仍白底 + 紫色花纹。
- [ ] WebP 路径有效，PNG 兜底就位；首屏图 preload 已加。
- [ ] Logo、文案、食速达图水印、紫色花纹均未被推翻；无促销引导类话术。
