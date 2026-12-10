# 上线前检查表 — 智能网联实训室展示站

> 文档版本：**v2.0**（免备案方案）｜ 更新日期：2026-12-10 ｜ 作者：郝收录（deploy-seo-engineer）
> 适用范围：5 页原生静态站（index / research / projects / team / contact）+ 404.html + src/ + public/
> 部署方案：**Cloudflare Pages 免备案** + `jisuda.cc` + 自动 HTTPS（见 `docs/deploy-guide.md` v2.0）
> 判定规则：**每项为 PASS / FAIL / N-A / 待验证之一。「待验证」不算 PASS。** A（可访问性）/ D（功能）/ E（响应式）三组出现 FAIL 即不可上线；待验证项须老板现场打勾后才能放行。
> 状态说明：本表由我在交付时**静态核对**（能查文件的已给结论）；线上部署、DNS、HTTPS、浏览器实测、真实发信等必须老板操作的项标「**待验证（老板/现场执行）**」，禁止默认打勾。

---

## A. 可访问性与 Cloudflare Pages 部署环境

| 编号 | 检查项 | 判定 | 说明 / 怎么验 |
|---|---|---|---|
| A1 | 站点已部署到 Cloudflare Pages，拿到 `*.pages.dev` 预览地址 | **FAIL（尚未部署）** | 截至本版未部署；按 deploy-guide §4 或 §5 部署。部署完成并逐页打开后改 PASS |
| A2 | DNS 侧 CNAME 生效：`jisuda.cc` → `<项目>.pages.dev` | 待验证（老板执行） | 阿里云云解析加 `@` CNAME 记录（deploy-guide §6.2）；`nslookup jisuda.cc` 核对指向 |
| A3 | HTTPS 证书签发成功（Custom domains 状态 Active） | 待验证（老板执行） | Cloudflare 自动签发/续期，DNS 生效后自动完成（deploy-guide §6.3） |
| A4 | HTTP 强制 301 跳 HTTPS（Always Use HTTPS 已开） | 待验证（老板执行） | 项目 Settings → SSL → Always Use HTTPS；浏览器访问 `http://jisuda.cc` 看是否跳 https |
| A5 | 5 个 HTML 全部返回 200，无 404 | 待验证（老板执行） | 逐页打开 `/`、`/research.html`、`/projects.html`、`/team.html`、`/contact.html` |
| A6 | `src/` 已一起部署，样式与交互正常 | 待验证（老板执行） | 确认 `https://jisuda.cc/src/css/style.css` 返回 200；页面非纯文字 |
| A7 | robots.txt / sitemap.xml / favicon.ico 位于站点根 | 待验证（老板执行） | 三个 URL 根路径能打开；未带 `public/` 目录层级 |
| A8 | www 与非 www 只留一个（本方案仅保留 `@` 主域） | 待验证（老板执行） | 建议只解析 `@`，不解析 `www`，canonical/sitemap 统一 `jisuda.cc` |
| A9 | 控制台无报错、无混合内容警告 | 待验证（老板执行） | F12 打开 Console 看红字 |
| A10 | 自定义 404 页生效 | 待验证（老板执行） | 访问一个不存在的地址，应显示深色 404 页并能回首页（本轮已补 `404.html`） |
| A11 | **ICP 备案** | **N-A（非本方案阻塞项）** | Cloudflare Pages 免备案，当前不需要备案。将来若上小程序/国内节点再说，见 deploy-guide 附录 A |
| A12 | 微信内能否打开 | **N-A（老板已接受打不开）** | 免备案方案固有拦截，微信内可能打不开；对外用浏览器/二维码，G0 已接受，不作为阻塞 |

---

## B. 占位符状态（展示类占位按老板决策保持不动）

> **重要口径变更（v2.0）**：老板已拍板——展示类占位（实训室名称/邮箱/数字/人名/地址/电话/所属单位/页脚年份）**保持占位不动，老板自己后填**。因此这些占位**不是上线阻塞项**，判定为「待老板回填（非本轮阻塞）」，不再记 FAIL。域名类占位已由我全部替换为 `jisuda.cc`（见 C 组）。

| 编号 | 检查项 | 判定 | 说明 |
|---|---|---|---|
| B1 | 域名类占位已清零（canonical/og/sitemap/robots/结构化数据 url） | **PASS（本轮已改）** | 5 页 + sitemap + robots 全部为 `https://jisuda.cc`，无 `[站点域名]` 残留 |
| B2 | 展示类占位 `[实训室名称]` | 待老板回填（非阻塞） | title/H1/logo/导航/页脚/结构化数据均有，按老板决策保持不动 |
| B3 | 展示类占位三类邮箱 `[联系邮箱]` / `SITE_EMAILS` | 待老板回填（非阻塞） | 联系页正文 + `src/js/main.js` 的 `SITE_EMAILS` 三键默认值保持不动；回填前 mailto 按钮点了无反应属预期 |
| B4 | 展示类占位数字 / 人名 / 地址 / 电话 / 所属单位 | 待老板回填（非阻塞） | 首页数字、方向页设备数、项目结果与时间、团队人名、联系地址等，全部保持不动 |
| B5 | 页脚 `[备案号]` 与 `© [待替换：年份]` | 待老板回填（非阻塞） | 免备案方案无 ICP 号，`[备案号]` 位置可由老板决定留空/改展示信息；年份填当年 |
| B6 | 6 个邮件入口保持占位不动（未被误改） | **PASS（静态核对）** | cooperation/research/projects/team/student/visits 六个入口及邮箱明文均保留占位，我未改动 |

---

## C. TDK 与 SEO 技术项

| 编号 | 检查项 | 判定 | 说明 |
|---|---|---|---|
| C1 | 5 页 title 与 content-plan.md 逐字一致 | PASS（静态核对） | 5 页 title 均与 content-plan 一致（含 `[实训室名称]` 展示占位，保持不动） |
| C2 | 5 页 description 与 content-plan.md 逐字一致 | PASS（静态核对） | 5 页 meta description 与 content-plan 对齐 |
| C3 | 每页恰好 1 个 H1，层级 h1→h2→h3 不跳级 | PASS（静态核对） | 5 页均单 H1；404 页也单 H1，层级由前端保证 |
| C4 | `<html lang="zh-CN">` | PASS（静态核对） | 5 页 + 404 页均已设置 |
| C5 | canonical 为绝对规范地址 `https://jisuda.cc` | **PASS（本轮已改）** | 5 页已填：首页 `https://jisuda.cc/`，内页 `https://jisuda.cc/xxx.html` |
| C6 | og:title / og:description / og:url 与 TDK 一致 | **PASS（本轮已改）** | 5 页已填，域名统一 `jisuda.cc` |
| C7 | og:image = 1200×630 绝对 URL | **N-A（缺素材，非阻塞）** | 当前指向规划路径 `https://jisuda.cc/assets/og-cover.png`，图尚未提供；补图前分享卡无缩略图，未塞假图地址（deploy-guide §3.3） |
| C8 | twitter:card = summary_large_image | PASS（静态核对） | 5 页已设置；twitter title/description/image 本轮一并补齐 |
| C9 | Organization 结构化数据 `url` 已填域名 | **PASS（本轮已改）** | 首页 `url` = `https://jisuda.cc/`；`name`/`email`/`address` 展示占位保持不动；`logo` 缺图留空（非阻塞） |
| C10 | BreadcrumbList 的 item 用绝对 URL | **PASS（本轮已改）** | 4 个内页 item 已由相对路径改为 `https://jisuda.cc/...` |
| C11 | 结构化数据通过富媒体校验 | 待验证（老板执行） | 线上后用 Google Rich Results Test / Schema.org Validator 校验 5 页 |
| C12 | robots.txt 存在、Allow all、指向 sitemap 绝对地址 | **PASS（本轮已改）** | `User-agent: *` / `Allow: /` / `Sitemap: https://jisuda.cc/sitemap.xml` |
| C13 | sitemap.xml 含 5 页、域名正确、lastmod、优先级 | **PASS（本轮已改）** | 5 页绝对 URL，域名 `jisuda.cc`，lastmod=2026-12-10；需部署到站点根 |
| C14 | 图片 alt / 占位块 aria-label | 待验证（部分 N-A） | 当前多为占位色块，用 `role="img"`+`aria-label`；老板换真图时内容图须写描述性 alt、装饰图 `alt=""` |
| C15 | 内链写全 .html，无目录形式 | PASS（静态核对） | 5 页内链与导航均 `.html` 全名；`link="#"` + `aria-disabled` 的详情页入口是 P2 预期，不算死链 |
| C16 | 导航 5 页互达 | PASS（静态核对） | 每页导航含 5 项，联系固定末位，当前页 `aria-current` 高亮 |
| C17 | 分享卡在微信实发一次预览正常 | 待验证（老板执行） | ⚠ 微信内可能打不开本站（A12，已接受）；分享卡预览需在其他支持 og 的平台（如飞书/Telegram）验证 |

---

## D. 功能自测（浏览器实测，老板/现场执行）

| 编号 | 检查项 | 判定 | 说明 |
|---|---|---|---|
| D1 | 六个 mailto 入口各发一封真实邮件 | 待验证（老板执行） | 合作/研究方向/项目合作/找老师/学生加入/参观预约；邮箱为占位时无法真发，回填后测 |
| D2 | 三键邮箱映射按实际填 | 待验证（老板执行） | `main.js` 的 `SITE_EMAILS` 三键默认同指占位；老板回填时一个邮箱改一处、三个分别替换 |
| D3 | 显示邮箱与跳转邮箱同源 | 待验证（老板执行） | 点按钮前看页面明文邮箱，与发出邮件收件人应一致 |
| D4 | 移动端导航抽屉开合正常 | 待验证（老板执行） | 汉堡点开/点外部/Esc 关闭；关闭后焦点回汉堡按钮 |
| D5 | 项目标签筛选正常 | 待验证（老板执行） | 点标签只显匹配卡、「全部」恢复；禁用 JS 时显示全部卡 |
| D6 | 返回顶部按钮 | 待验证（老板执行） | 滚动超一屏出现，点击回顶（P2，若无则 N-A） |
| D7 | 可复制邮箱按钮 | 待验证（老板执行） | 用 `http://localhost` 或 HTTPS 测（file:// 下剪贴板受限，见 deploy-guide §2.1） |
| D8 | 无客户端时邮箱兜底可见 | PASS（静态核对） | 联系页与页脚保留可复制邮箱明文；老板回填真实邮箱后复核 |
| D9 | 404 页可返回首页 | 待验证（老板执行） | 访问不存在地址，点「返回首页」能回 `index.html` |

---

## E. 响应式多端实测（DevTools 逐档，老板/现场执行）

> 验收硬指标：三档下 `document.documentElement.scrollWidth === window.innerWidth`，无横向滚动。

| 编号 | 检查项 | 判定 | 说明 |
|---|---|---|---|
| E1 | 360px：无横向滚动、抽屉+常驻联系按钮 | 待验证（老板执行） | 控制台跑 `document.documentElement.scrollWidth === window.innerWidth`；卡片 1 列 |
| E2 | 768px：导航全展开、2 列网格 | 待验证（老板执行） | 断点 768px 展开水平菜单 |
| E3 | 1440px：容器居中限宽 1200px、3/4 列 | 待验证（老板执行） | 项目/方向 3 列、成员 4 列 |
| E4 | 抽屉开合动画与焦点回归 | 待验证（老板执行） | 打开/关闭/焦点还汉堡；`prefers-reduced-motion` 下无动画 |
| E5 | 点击区 ≥44×44px | 待验证（老板执行） | 导航项、chip、复制按钮、汉堡、邮箱按钮 |
| E6 | 跨浏览器 Chrome + Edge（或 Safari） | 待验证（老板执行） | 两款浏览器表现一致 |

---

## F. 无障碍抽查（老板/现场执行）

| 编号 | 检查项 | 判定 | 说明 |
|---|---|---|---|
| F1 | 键盘 Tab 可达全部交互元素、焦点环可见 | 待验证（老板执行） | `:focus-visible` 2px 青色环 |
| F2 | 抽屉收起时内部链接不可 Tab（inert/tabindex=-1） | 待验证（老板执行） | 见 design-spec §9.6 |
| F3 | 对比度达标 | PASS（设计保证，静态核对） | design-spec §2.6 实测：正文 12.38:1、次要 6.99:1、辅助 5.84:1、H1 17.56:1、链接 8.79:1，全过 AA |
| F4 | 不靠颜色单独表意 | PASS（静态核对） | 当前页 `aria-current`+下划线；禁用链接 `aria-disabled`+文字；筛选 `aria-pressed`+✓ |

---

## G. 性能与合规

| 编号 | 检查项 | 判定 | 说明 |
|---|---|---|---|
| G1 | Lighthouse 首屏/LCP/CLS 达标 | 待验证（老板执行） | 目标：首屏<2.5s、LCP<2.5s、CLS<0.1；见 deploy-guide §9 |
| G2 | 首页资源总量 <1.5MB | 待验证（老板执行） | DevTools Network 看 transfer size |
| G3 | 优化前后对比数字已记录 | 待验证（上线时填） | 不接受「有所提升」 |
| G4 | 静态资源压缩与缓存（Cloudflare 自带） | 待验证（老板执行） | Pages 免费版自带 Brotli/Gzip、HTTP/2、缓存头 |
| G5 | 无硬编码密钥 / Token | PASS（静态核对） | 纯静态站，无后端、无环境变量 |
| G6 | 隐私政策页 | N-A | G0 已冻结砍掉：无表单、无 Cookie、无数据收集 |
| G7 | 第三方资源依赖 | PASS（静态核对） | 无 CDN、无第三方字体/图标，纯系统字体 + 内联 SVG |

---

## H. 交付物与养护

| 编号 | 检查项 | 判定 | 说明 |
|---|---|---|---|
| H1 | 部署配置已记录（Cloudflare 主线） | PASS（本轮产出） | `docs/deploy-guide.md` v2.0 含 GitHub/拖拽两条路径、域名、HTTPS、回滚、排错、备案附录 |
| H2 | 检查表已产出 | PASS（本轮产出） | 本文件 |
| H3 | robots.txt / sitemap.xml 域名已填 | PASS（本轮产出） | `public/` 下两个文件，域名统一 `jisuda.cc` |
| H4 | favicon.ico / 404.html 已补齐 | PASS（本轮产出） | 合法 32×32 ICO（深色底+青色六边形/十字，与导航 logo 一致）；404 页深色风格可回首页 |
| H5 | 养护说明 | 见 deploy-guide / README | 改文案=改 HTML 后重新部署；换图=同名替换 src 不动 DOM；加页=加 HTML+导航+sitemap+canonical |
| H6 | 免备案已知限制已告知 | PASS（本文件 A11/A12 + deploy-guide §7） | 微信打不开（已接受）、国内 2–5 秒波动、百度权重弱 |
| H7 | 未解决项逐条列出 | PASS（本文件） | 见文末汇总 |

---

## 未解决项汇总（当前不可上线的阻塞项）

1. **尚未部署**（A1）——站点还没上 Cloudflare Pages，没有真实可访问地址。这是当前第一阻塞项。
2. **DNS / HTTPS / 强制跳转未配置**（A2–A4）——需老板在阿里云加 CNAME、等 Cloudflare 签证书、开 Always Use HTTPS。
3. **线上实测未做**（A5–A10 / D 组 / E 组 / F 组 / G 组）——5 页打开、交互、三档响应式、发信、无障碍、性能都须线上逐项打勾。

**非阻塞、已知且已接受（不拦上线）：**

- 展示类占位未回填（B2–B5）——老板决策保持不动、自己后填。
- og:image 缺图 / 结构化数据 logo 留空（C7/C9）——缺真实素材，未塞假图地址。
- 微信内打不开（A12）——老板已接受；国内速度波动、百度权重弱（deploy-guide §7）。
- ICP 备案（A11）——免备案方案不需要，与本次上线无关。

---

## 我的判定（可上线 / 不可上线）

**不可上线。** 阻塞项：① 尚未部署到 Cloudflare Pages、没有真实可访问地址（A1）；② DNS CNAME / HTTPS / 强制跳转尚未配置（A2–A4）；③ 线上功能、三档响应式、发信、性能等尚未实测（A5–A10 及 D/E/F/G 组待验证）。**我不声称站点已上线**——站点目前未部署、未打开验证过。上述阻塞项解决、待验证项逐项打勾后，方可改判可上线。

> 展示类占位未回填、微信内打不开、og:image 缺图均为老板已拍板接受的非阻塞项，不再作为否决理由。

## 需要用户（老板）自己完成的步骤清单

1. **部署**：按 deploy-guide §4（GitHub 自动部署，推荐）或 §5（拖拽上传）把站点部署到 Cloudflare Pages，拿到 `*.pages.dev` 地址并逐页打开。
2. **域名与 HTTPS**：按 deploy-guide §6 在 Pages 添加 `jisuda.cc`，在阿里云 DNS 加 `@` CNAME 指向 pages.dev，确认证书 Active、开启 Always Use HTTPS。
3. **回填展示类占位**：按 B 组逐项填真实名称/邮箱/数字/人名/地址/电话/年份；邮箱按 `SITE_EMAILS` 三键填。
4. **补可选素材**：1200×630 分享图 `assets/og-cover.png`、Organization 的 logo（非阻塞）。
5. **线上实测**：5 页打开、A5–A10、D 组交互与发信、E 组三档响应式、F 组无障碍、G 组性能；分享卡改在飞书/Telegram 等平台验证（微信打不开已接受）。

## 上线后建议观察的 2–3 个指标

1. **域名与证书状态**：`jisuda.cc` 解析是否稳定指向 Pages、HTTPS 证书是否保持 Active（Cloudflare 自动续期，仍建议定期看一眼）。
2. **mailto 实际来邮量**：首发无埋点，以邮箱收到的咨询邮件人工计数，判断转化入口是否有效（回填真实邮箱后）。
3. **收录与分享**：`site:jisuda.cc` 的收录页数（预期 5 页）、sitemap 是否被抓取（百度权重弱属预期，重点看 Google/Bing）；分享卡在可用平台的缩略图与标题是否正常。
