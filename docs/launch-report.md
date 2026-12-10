# 上线报告 — 智能网联实训室展示站

> 报告版本：v1.0 ｜ 日期：2026-12-10 ｜ 作者：郝收录（deploy-seo-engineer）
> 性质：**部署就绪报告，不是上线证明。** 截至本报告，站点**未部署、未绑定域名、未做任何线上实测**。本报告只记录本轮实际完成的文件改造与静态核对结果，线上结论一律标「待测 / 待验证」，不虚构任何数据。

---

## 访问地址

- **正式地址**：`https://jisuda.cc` —— **未绑定，未实测打开**（DNS CNAME 尚未配置）
- **预览地址**：无 —— 尚未部署到 Cloudflare Pages
- 部署命令与路径已在 `docs/deploy-guide.md` §4 / §5 给出，可复制执行

## 部署平台与环境

| 项 | 状态 |
|---|---|
| 平台 | Cloudflare Pages（免备案静态托管）——方案已定，项目未创建 |
| 构建命令 | 无（原生静态站，无构建步骤） |
| 产物目录 | 站点根目录（5 HTML + 404 + src/ + 3 个 public 文件提到根） |
| 环境变量 | 无（无后端、无密钥） |
| 回滚方式 | Deployments 一键 Rollback（详见 deploy-guide §8） |

## 域名与 HTTPS

| 项 | 状态 | 说明 |
|---|---|---|
| 自定义域名 `jisuda.cc` | 待配置 | Pages 侧添加 + 阿里云 DNS 加 `@` CNAME |
| HTTPS 证书 | 待签发 | Cloudflare 自动签发/续期，DNS 生效后自动 Active |
| HTTP→HTTPS 强制跳转 | 待开启 | Always Use HTTPS（Settings → SSL） |
| www 规范化 | 待定 | 建议只保留 `@` 主域 |
| ICP 备案 | N-A | 免备案方案不需要；与本次上线无关（deploy-guide 附录 A） |

## 上线前检查（逐项 PASS / FAIL / N-A）

详见 `docs/prelaunch-checklist.md` v2.0。摘要：

| 组 | 结论 |
|---|---|
| A 可访问性与部署环境 | **FAIL**（A1 尚未部署）+ 多项待验证；备案/微信限制为 N-A（已接受） |
| B 占位符 | 域名类 PASS（已清零）；展示类待老板回填（非阻塞，按 G0 决策保持不动）；6 邮件入口保持占位 PASS |
| C TDK 与 SEO | C1–C6、C8–C10、C12–C13、C15–C16 静态 PASS；C7 og:image 缺图 N-A；线上校验项待验证 |
| D 功能 | 静态项 PASS，其余待老板实测 |
| E 响应式三档 | 全部待验证 |
| F 无障碍 | 静态项（对比度、不靠颜色表意）PASS，键盘项待验证 |
| G 性能与合规 | 静态项 PASS，性能指标待测 |
| H 交付物 | 全部 PASS（含本轮补齐的 favicon.ico / 404.html） |

## 性能

| 指标 | 优化前 | 优化后 |
|---|---|---|
| 首屏可交互 / LCP / CLS / 首页体积 | 待测（未部署） | 待测（未部署） |

> 站体积极小（纯文本 + 内联 SVG + 3 个小文件，无第三方依赖），预期加载快，但**未上线不报数字**。上线后按 deploy-guide §9 用 Lighthouse 实测填写。

## 本轮实际完成的文件改造

1. `index.html` / `research.html` / `projects.html` / `team.html` / `contact.html`：canonical、og:title/description/image/url/type/site_name、twitter card/title/description/image 全部填写；JSON-LD 的 url 与 Breadcrumb item 改绝对 URL；加 `favicon.ico` 引用。展示类占位全部保留。
2. `public/sitemap.xml`：5 页绝对 URL 统一 `https://jisuda.cc`，lastmod=2026-12-10。
3. `public/robots.txt`：Sitemap 绝对地址 `https://jisuda.cc/sitemap.xml`。
4. `public/favicon.ico`：新建合法 32×32 ICO（深色底 + 青色六边形/十字，与导航 logo 一致），已视觉核验。
5. `404.html`：新建深色风格 404 页，含返回首页按钮，noindex。
6. `docs/deploy-guide.md`：主线重写为 Cloudflare Pages（GitHub 自动部署 + 拖拽上传两条路径、域名绑定、HTTPS、回滚、排错、已知限制），备案内容降级为附录 A。
7. `docs/prelaunch-checklist.md`：备案改 N-A，新增 Cloudflare 专属项，SEO 域名项改 PASS，展示类占位改非阻塞。
8. `README.md`：状态改「免备案方案已就绪、可部署」，风险表更新，加 Cloudflare Pages 最快路径。

## 本地静态核对结果（实际执行）

通过临时脚本逐项核对（脚本跑完已删除）：内链无断链、HTML 标签闭合、JSON-LD 可解析、5 页 canonical/og:url/sitemap/robots 域名一致且无 `[站点域名]` 残留、展示类占位完整保留、每页单 H1、全站无禁词。结果：**0 个实质问题**。

## 未解决项

1. **站点未部署**（第一阻塞）——无真实访问地址，见 deploy-guide §4/§5。
2. **DNS / HTTPS / 强制跳转未配置**——见 deploy-guide §6。
3. **线上实测未做**——5 页打开、交互、三档响应式、发信、性能、分享卡，见检查表 D/E/F/G 组。
4. **og:image 缺图**（非阻塞）——`assets/og-cover.png` 未提供，补图前分享卡无缩略图。
5. **Organization logo 缺图**（非阻塞）——留空，补图后填绝对 URL。
6. **展示类占位未回填**（非阻塞，G0 决策）——老板后填。

## 我的判定（可上线 / 不可上线）

**不可上线。** 阻塞项：① 尚未部署到 Cloudflare Pages、无任何真实可访问地址；② DNS CNAME / HTTPS / 强制跳转未配置；③ 线上功能、三档响应式、发信、性能等未实测。**我不声称站点已上线**——目前它只是「部署就绪」。展示类占位、微信打不开、og:image 缺图均为老板已拍板接受的非阻塞项，不作否决理由。

## 需要用户自己完成的步骤清单

1. 按 deploy-guide §4（推荐）或 §5 把站点部署到 Cloudflare Pages，拿预览地址逐页打开。
2. 按 deploy-guide §6 在 Pages 添加 `jisuda.cc`、阿里云 DNS 加 `@` CNAME、确认证书 Active、开启 Always Use HTTPS。
3. 回填展示类占位（名称/邮箱/数字/人名/地址/电话/年份），邮箱按 `SITE_EMAILS` 三键填。
4. 补可选素材：`assets/og-cover.png`（1200×630 分享图）、Organization logo。
5. 完成检查表 D/E/F/G 组线上实测；分享卡改在飞书/Telegram 等平台验证（微信内打不开已接受）。

## 上线后建议观察的 2–3 个指标

1. **域名与证书状态**：`jisuda.cc` 是否稳定指向 Pages、HTTPS 证书是否保持 Active。
2. **mailto 实际来邮量**：回填真实邮箱后，以收到的咨询邮件人工计数，判断转化入口是否有效。
3. **收录与分享**：`site:jisuda.cc` 收录页数（预期 5 页，重点看 Google/Bing，百度权重弱属预期）、分享卡在非微信平台的缩略图与标题是否正常。
