# 全站换肤规范（深色科技风 → 白底淡紫风）

> 面向前端的完整执行规范。依据：老板确认的 `docs/preview/light-theme-preview.html` 效果稿、`docs/company-content-plan.md` 文案策划书。
> 范围：`index.html` / `research.html` / `projects.html` / `team.html` / `contact.html` / `404.html` + `src/css/tokens.css` + `src/css/style.css`。
> 本规范**只写文档**，不改代码、不 git 操作、不生成图片。所有展示类占位 `[待补充：xxx]` 原样保留，不编造数据。

---

## 1. tokens.css 完整色值映射 + 可替换 :root 片段

### 1.1 颜色变量逐项映射（旧 → 新）

| 变量 | 旧值（深色） | 新值（白紫） | 说明 |
|---|---|---|---|
| `--n-50` | `#F5F7FB` | `#F6F3FC` | 中性阶整体转紫调 |
| `--n-100` | `#E6EBF5` | `#EDE6F8` | |
| `--n-200` | `#C9D2E3` | `#DCD2EC` | |
| `--n-300` | `#9AA6BF` | `#B9A9D2` | |
| `--n-400` | `#8B97B2` | `#9B8FB0` | 禁用态专用，对比度 3.02:1（WCAG 禁用豁免） |
| `--n-500` | `#7E89A3` | `#7E7194` | |
| `--n-600` | `#64748B` | `#6B5F82` | 次要文字（对白 5.86:1） |
| `--n-700` | `#3A4560` | `#4A3D66` | |
| `--n-800` | `#2A3450` | `#2E2344` | |
| `--n-900` | `#151B2E` | `#1B1230` | |
| `--n-950` | `#0B1120` | `#120B20` | |
| `--color-bg` | `#0B1120` | `#FFFFFF` | 主背景翻白 |
| `--color-bg-alt` | `#0F1628` | `#FAF8FD` | 交替区块（极浅紫） |
| `--color-surface` | `#151B2E` | `#FFFFFF` | 卡片底 |
| `--color-surface-hover` | `#1E2740` | `#F3ECFB` | 卡片 hover 底（浅紫） |
| `--color-surface-inset` | `#0E1526` | `#F6F3FC` | 内嵌底 |
| `--color-text` | `#F5F7FB` | `#3B2359` | 标题深紫（对白 13.37:1） |
| `--color-text-body` | `#C9D2E3` | `#3D3550` | 正文（对白 11.52:1） |
| `--color-text-muted` | `#9AA6BF` | `#6B5F82` | 次要（5.86:1） |
| `--color-text-caption` | `#8B97B2` | `#6B5F82` | 图注同次要 |
| `--color-text-disabled` | `#7E89A3` | `#9B8FB0` | 禁用态 |
| `--color-on-accent` | `#06121F` | `#FFFFFF` | 主按钮白字（对 #7c3aed 5.70:1） |
| `--color-accent` | `#38BDF8` | `#7C3AED` | 主强调紫（按钮/链接/焦点） |
| `--color-accent-hover` | `#7DD3FC` | `#6B46C1` | hover 更深 |
| `--color-accent-active` | `#0369A1` | `#5B21B6` | 按下 |
| `--color-accent-soft` | `#16283A` | `#EDE4F9` | 浅紫底 |
| `--color-accent-soft-text` | `#7DD3FC` | `#5B21B6` | 浅紫底上的深紫字（7.79:1） |
| `--color-accent-2` | `#A78BFA` | `#0891B2` | **辅色改青蓝**，呼应官方 Logo（见 §4 拍板） |
| `--color-accent-2-hover` | `#C4B5FD` | `#0E7490` | |
| `--color-accent-2-active` | `#7C3AED` | `#155E75` | |
| `--color-accent-2-soft` | `#241B3A` | `#ECFEFF` | |
| `--color-accent-2-soft-text` | `#C4B5FD` | `#0E7490` | |
| `--color-success` | `#34D399` | `#047857` | 白底需更深（5.48:1） |
| `--color-warning` | `#FBBF24` | `#92400E` | 白底需更深（7.09:1） |
| `--color-danger` | `#F87171` | `#B91C1C` | 白底需更深（6.47:1） |
| `--color-info` | `#60A5FA` | `#1D4ED8` | 白底需更深（6.70:1） |
| `--color-border` | `#2A3450` | `#E8E0F2` | 浅紫描边 |
| `--color-border-strong` | `#64748B` | `#A99AC4` | |
| `--color-divider` | `#232C44` | `#EDE6F8` | |
| `--color-focus` | `#38BDF8` | `#7C3AED` | 焦点环跟随主色 |
| `--shadow-card` | 深色投影 | `inset 0 1px 0 rgba(255,255,255,.8), 0 10px 30px rgba(74,47,122,.08)` | 深投影在白底显脏，换浅紫柔投影 |
| `--shadow-card-hover` | 青色描边投影 | `0 0 0 1px rgba(124,58,237,.35), 0 16px 40px rgba(124,58,237,.16)` | |
| `--shadow-glow` | `0 0 24px rgba(56,189,248,.25)` | `0 10px 28px rgba(124,58,237,.28)` | |

> **保持不变**：全部字号（`--fs-*`）、行高（`--lh-*`）、字重字距、间距刻度（`--space-*`）、布局（`--container-*` 等）、圆角（`--radius-*`）、动效（`--transition-*`）、三档断点值。本轮只换色板 + 装饰层，结构层零改动。

### 1.2 可直接替换的 `:root` 色值片段

> 用法：把下面片段覆盖到 `src/css/tokens.css` 对应变量；**保留原文件中字号/间距/布局/圆角/动效/断点变量原样**，三档 `@media` 覆盖结构不动（它们只改字号与间距，不含颜色，无需改）。

```css
:root{
  /* ---- 中性色阶（紫调，11） ---- */
  --n-50:#F6F3FC;  --n-100:#EDE6F8; --n-200:#DCD2EC; --n-300:#B9A9D2; --n-400:#9B8FB0;
  --n-500:#7E7194; --n-600:#6B5F82; --n-700:#4A3D66; --n-800:#2E2344; --n-900:#1B1230; --n-950:#120B20;

  /* ---- 背景 / 表面（5） ---- */
  --color-bg:#FFFFFF;            --color-bg-alt:#FAF8FD;
  --color-surface:#FFFFFF;       --color-surface-hover:#F3ECFB;  --color-surface-inset:#F6F3FC;

  /* ---- 前景（6） ---- */
  --color-text:#3B2359;          --color-text-body:#3D3550;
  --color-text-muted:#6B5F82;    --color-text-caption:#6B5F82;   --color-text-disabled:#9B8FB0;
  --color-on-accent:#FFFFFF;

  /* ---- 身份色 1 · 主紫（5） ---- */
  --color-accent:#7C3AED;        --color-accent-hover:#6B46C1;   --color-accent-active:#5B21B6;
  --color-accent-soft:#EDE4F9;   --color-accent-soft-text:#5B21B6;

  /* ---- 身份色 2 · 辅青蓝（5，呼应官方 Logo） ---- */
  --color-accent-2:#0891B2;      --color-accent-2-hover:#0E7490;  --color-accent-2-active:#155E75;
  --color-accent-2-soft:#ECFEFF; --color-accent-2-soft-text:#0E7490;

  /* ---- 语义色（4，白底适配） ---- */
  --color-success:#047857;       --color-warning:#92400E;
  --color-danger:#B91C1C;        --color-info:#1D4ED8;

  /* ---- 描边 / 焦点（4） ---- */
  --color-border:#E8E0F2;        --color-border-strong:#A99AC4;
  --color-divider:#EDE6F8;       --color-focus:#7C3AED;

  /* ---- 阴影（3） ---- */
  --shadow-card:inset 0 1px 0 rgba(255,255,255,.8), 0 10px 30px rgba(74,47,122,.08);
  --shadow-card-hover:0 0 0 1px rgba(124,58,237,.35), 0 16px 40px rgba(124,58,237,.16);
  --shadow-glow:0 10px 28px rgba(124,58,237,.28);

  /* ---- 新增：装饰花纹与导航（供 style.css 使用） ---- */
  --color-nav-bg:#ECE3F8;        --color-nav-bg-2:#E8DCF7;  --color-nav-ink:#4A2F7A;
  --color-footer-bg:#4A2F7A;     --color-footer-ink:#EFE7FB;
  --color-ornament:#7C3AED;      --ornament-opacity:.10;
}
```

### 1.3 style.css 需同步调整的非 token 硬编码

- `.hero::before` 渐变：`linear-gradient(90deg, var(--color-accent), var(--color-accent-2))` 保持，视觉自动变紫→青。
- `.placeholder` 斜纹底色 `var(--color-surface-hover)` 已随 token 变浅紫，图案用 `rgba(74,47,122,.04)`。
- `:focus-visible` 用 `var(--color-focus)`，自动变紫，无需改。
- `html/body` 背景色走 `--color-bg`，自动翻白。

---

## 2. 紫色装饰花纹方案（可复用片段）

原则：**只做装饰，`aria-hidden="true"`，不承载信息**，透明度压在 `.06–.16`，放区块角落与分隔处，绝不盖在正文文字上（正文容器 `position:relative; z-index:1`）。

```css
/* ---- 花纹容器基类 ---- */
.orn{position:absolute;pointer-events:none;z-index:0;user-select:none;}
.orn--arcs{top:-40px;right:-60px;width:560px;height:560px;opacity:.10;}      /* Hero 右上 */
.orn--dots{left:0;bottom:-30px;width:260px;height:180px;opacity:.10;
  background-image:radial-gradient(var(--color-ornament) 1.5px,transparent 1.5px);
  background-size:22px 22px;}                                                  /* Hero 左下 */
.orn--blob-a{width:420px;height:420px;right:-120px;top:20%;
  background:radial-gradient(circle,rgba(124,58,237,.16),transparent 68%);filter:blur(10px);}
.orn--blob-b{width:360px;height:360px;left:-140px;bottom:10%;
  background:radial-gradient(circle,rgba(167,139,250,.16),transparent 68%);filter:blur(10px);}
.section-divider{height:1px;background:linear-gradient(90deg,transparent,rgba(124,58,237,.28),transparent);}
.section{position:relative;}  /* 使 .orn 相对区块定位 */
.container{position:relative;z-index:1;}  /* 正文压在花纹之上 */
@media (prefers-reduced-motion:reduce){.orn{display:none;}}
```

```html
<!-- 同心弧：放 Hero 与“关于/技术”区块右上 -->
<svg class="orn orn--arcs" viewBox="0 0 560 560" aria-hidden="true">
  <circle cx="470" cy="90" r="150" fill="none" stroke="#7c3aed" stroke-width="2"/>
  <circle cx="470" cy="90" r="240" fill="none" stroke="#7c3aed" stroke-width="2"/>
  <circle cx="470" cy="90" r="330" fill="none" stroke="#7c3aed" stroke-width="2"/>
</svg>
<span class="orn orn--dots" aria-hidden="true"></span>
```

**放置位置**：`index.html` Hero（arcs + dots）、产品预览区（blob-a）；`projects.html` / `research.html` 首屏（arcs）；`team.html` 使命区（blob-b）；全站区块之间用 `.section-divider`。每个区块最多 1–2 个花纹，克制优先。

---

## 3. 五页 + 404 逐页改动清单

> 文案以 `docs/company-content-plan.md` 为准。导航顺序固定：首页 → 产品中心 → 核心技术 → 关于我们 → 联系我们。所有 `[待补充：xxx]` 原样保留。

### index.html（首页）
1. **文案**：H1 → `食速达智能外卖车，让园区配送更智慧`（策划书候选 B，已定）；副标题、Slogan「让配送更智慧，让生活更从容。」、主/次按钮「了解食速达」→projects /「聊聊你的场景」→contact，按策划书区块 1 替换；title/description 同步换。
2. **四栏**：现有"感知/决策/协同/运营"四栏 → 策划书区块 2 的「看得清 / 走得稳 / 管得住 / 送得安」四栏，栏下链接「看技术怎么实现 →」→research。
3. **图片**：Hero 用 `shisuda-hero.webp`（3:2、eager、保留水印）；展示区用 `shisuda-side.webp` + `shisuda-campus.webp`（1:1、lazy、不裁切、保留水印）。
4. **数据/动态区**：原四个数字占位改为策划书区块 4 的四个 `[待补充：...]` 卡片；动态区按区块 5 占位，无真实动态则整块删。
5. **Logo + 装饰**：导航栏左侧、页脚加 Logo（见 §4）；Hero 加 arcs + dots 花纹。

### projects.html（产品中心）
1. **文案**：H1 → `食速达智能外卖车：把园区配送交给自动驾驶`；按策划书区块 1–7 替换（产品定位 / 三个老问题 / 五个亮点 / 应用场景 / 产品价值 / 参数表 / CTA），参数表七项保留占位。
2. **边界说明**：策划书区块 3 的"技术边界说明"段落**保留不删**。
3. **图片**：现有占位配图保留 `[待补充]` 标注或用 `shisuda-*.webp` 作示意（须标注示意、不冒充实拍）；水印图 1:1 不裁切。
4. **Logo + 装饰**：导航/页脚 Logo；首屏 arcs 花纹。

### research.html（核心技术）
1. **文案**：H1 → `四层技术能力，支撑每一单自动驾驶配送`；四层能力改为策划书「感知 / 决策 / 控制 / 云平台」四层（替换原五个研究方向），加技术边界说明（区块 6）。
2. **图片**：感知、云平台两处示意图位保留 `[待补充]` 标注；其余区块用 CSS 花纹（不加图）。
3. **Logo + 装饰**：导航/页脚 Logo；首屏 arcs 花纹。

### team.html（关于我们）
1. **文案**：H1 → `把人工智能用在真实的配送路上`；按策划书区块 1–5 替换（公司介绍用"筹备设立"、**不得写成立年份** / 使命愿景 / 团队占位 / 发展历程占位 / CTA）。
2. **成员卡**：姓名/角色/简介保留 `[待补充]`；头像位无授权照片时用纯色块，不放假头像。
3. **图片**：办公环境图位保留 `[待补充]` 标注。
4. **Logo + 装饰**：导航/页脚 Logo；使命区 blob-b 花纹。

### contact.html（联系我们）
1. **文案**：H1 → `说说你的场景，我们来聊怎么落地`；按策划书区块 1–3 替换（引导 / 三类入口 / 直接联系），三类邮箱、电话、地址、工作时间保留 `[待补充]`。
2. **删表单**：**删除整块留言表单**（旧策划书区块 4 的 4 字段表单 + 提交成功提示；策划书现已将该区块改为「邮件入口·本轮不设表单」），只保留邮箱 + 「直接发邮件」按钮；按钮 `data-mailto` 契约沿用 `src/js/main.js` 的 `SITE_EMAILS`（partnership / franchise / media，勿另造 key）。区块编号不变：1 引导 / 2 三类入口 / 3 联系方式 / 4 邮件入口 / 5 页脚。
3. **二维码位**：保留 `[待补充：可扫的联系二维码]` 标注，不放假码。
4. **Logo + 装饰**：导航/页脚 Logo；联系区可用浅紫 CTA 面板。

### 404.html
1. 换色板（走 token 自动生效）；H1/提示文案改为邻配智驾品牌语言（可写"页面走丢了，回首页看看"）。
2. 加导航/页脚 Logo 与 favicon；保留返回首页链接；可加一组 arcs 花纹。

---

## 4. Logo 使用规范（含青蓝 Logo × 淡紫导航撞色拍板）

### 4.1 拍板结论

**官方 Logo 不改色（品牌资产），用「白底 chip 承载」解决撞色。** 青蓝 Logo 直接压在淡紫导航上会脏；给 Logo 一个白底圆角容器后，青蓝落在白底上清晰、淡紫导航仍完整，形成"白 chip 浮在淡紫上"的层次。同时把原来的辅色 `--color-accent-2` 由紫改为青蓝 `#0891B2`，让 Logo 的青蓝在全站有呼应——从"意外撞色"变成"有意的品牌辅色"（仅用于图标、点缀，不用于正文）。

### 4.2 尺寸与用法

| 位置 | 文件 | 建议尺寸 | 用法 |
|---|---|---|---|
| 导航左侧 | `linpei-icon.png` + CSS 文字「邻配智驾」 | 图标 **36×36**（按高度定宽），文字 18px/700 深紫 `#4A2F7A` | 推荐方案：窄屏导航高度 60–64px，方形 icon 清晰不糊；文字用深紫而非 Logo 内青蓝字，避免撞色。外套白底 chip：`padding:4px 8px; background:#fff; border-radius:10px;` |
| 导航（完整版备选） | `linpei-logo.png` | 高 **36px**、宽按比例 ≈44px | 若老板坚持用完整竖版（含文字），同样加白底 chip；透明底保留，不拉伸变形。文字过小是代价，故不推荐 |
| 页脚 | `linpei-logo.png` | 高 **56–64px**，按比例定宽 | 深紫页脚底上放白底 chip 承载，Logo 青蓝清晰可辨；alt=`邻配智驾 · 苏州邻配人工智能科技有限公司 Logo` |
| favicon | `favicon-linpei.ico` | 原尺寸 | 全 6 页 `<link rel="icon">` 由 `favicon.ico` 改为 `assets/brand/favicon-linpei.ico`；同步 JSON-LD `logo` 字段填 `https://jisuda.cc/assets/brand/linpei-logo.png` 绝对 URL |
| 分享卡 og:image | 另制 1200×630 | — | **不拉伸** 1120×916 原图；用 Logo + 产品图合成横版，属 `[待补充]` 项，本轮不做 |

---

## 5. 对比度自检要求

前端改完后逐项核对，正文 ≥4.5:1、大字 ≥3:1；下表为已实测值（脚本验算）：

| 组合 | 实测 | 达标 |
|---|---|---|
| 导航文字 `#4A2F7A` / 导航底 `#ECE3F8` | 8.55:1 | ✅ AA |
| 标题 `#3B2359` / 白底 | 13.37:1 | ✅ AAA |
| 正文 `#3D3550` / 白底 | 11.52:1 | ✅ AAA |
| 正文 `#3D3550` / `#FAF8FD` | 12.68:1（标题） | ✅ AAA |
| 次要 `#6B5F82` / 白底 | 5.86:1 | ✅ AA |
| eyebrow `#5B21B6` / `#F3ECFB` | 7.79:1 | ✅ AA |
| 主按钮白字 / `#7C3AED` | 5.70:1 | ✅ AA |
| hover 白字 / `#6B46C1` | 6.42:1 | ✅ AA |
| 链接 `#7C3AED` / 白底 | 5.70:1 | ✅ AA |
| 页脚 `#EFE7FB` / `#4A2F7A` | 8.84:1 | ✅ AA |
| 语义 success/warning/danger/info / 白底 | 5.48 / 7.09 / 6.47 / 6.70:1 | ✅ AA |

> 禁用态 `#9B8FB0` / 白 = 3.02:1，WCAG 对禁用元素豁免，可接受；不得挪作正文色。

---

## 6. 验收清单

**视觉与响应式**
- [ ] 6 个页面（index/research/projects/team/contact/404）均为白底 + 淡紫导航 + 紫色装饰，无深浅混搭。
- [ ] 375 / 768 / 1440 三档逐页走查：不错位、无重叠、无文字溢出；**无横向滚动**（`documentElement.scrollWidth <= innerWidth+1`）。
- [ ] 移动端导航折叠为汉堡按钮，点击可展开（`aria-expanded` 同步）。
- [ ] 花纹 `aria-hidden="true"`，不盖正文；`prefers-reduced-motion` 下隐藏。

**文案与占位**
- [ ] 5 页 H1 / title / description 与 content-plan 一致；Slogan 就位。
- [ ] 所有 `[待补充：xxx]` 原样保留，无编造数字、人名、日期。
- [ ] team 页用"筹备设立"，无"成立于 XXXX 年"。
- [ ] contact 页留言表单已整块删除，只留邮箱 +「直接发邮件」。

**Logo 与资源**
- [ ] 导航左侧、页脚 Logo 显示正常，白底 chip 承载，无变形；alt 正确。
- [ ] 6 页 favicon 均为 `favicon-linpei.ico`；JSON-LD `logo` 填绝对 URL。
- [ ] `shisuda-*.webp` 路径有效：Hero 3:2 eager、展示图 1:1 lazy，**右下角水印完整保留、未裁切**。

**交互与回归**
- [ ] 5 页内链全部可达，导航顺序与窄屏简化标题正确。
- [ ] `data-mailto` 全部沿用 `main.js` 的 `SITE_EMAILS`，点击打开正确收件人；邮箱明文与跳转一致。
- [ ] 项目标签筛选、复制邮箱、返回顶部功能未回归。
- [ ] 对比度抽检（§5）全部通过；无任何促销引导类话术（与 content-plan 调性一致）。

---

**范围提醒**：本轮全站换肤只改色彩 token + 装饰层 + 文案 + Logo；字号阶梯、间距刻度、栅格、768/1024/1280 断点、组件结构、JS 逻辑均不改动，以最小化回归风险。
