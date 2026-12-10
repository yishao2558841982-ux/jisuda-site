# 部署操作手册 — 智能网联实训室展示站

> 文档版本：**v2.0**（免备案方案）｜ 更新日期：2026-12-10 ｜ 作者：郝收录（deploy-seo-engineer）｜ 团队：jisuda-site-launch
> 适用工作区：`D:\HBuilderProjects\wangzhan`
> 托管方案：**Cloudflare Pages（免备案静态托管）** + 自有域名 `jisuda.cc` + 自动 HTTPS
> 文档性质：**这是一份「可照着执行的操作手册」，不是「已部署完成」的证明。** 截至本版，本站**尚未部署、未绑定域名、未做线上实测**。任何人不得据此声称站点已上线。

---

## 0. 方案总览（Gate G0 已拍板，不再摇摆）

| 决策项 | 结论 |
|---|---|
| 改站还是重做 | 就在现有 5 页静态站上改，不重做 |
| 托管平台 | Cloudflare Pages（免备案），**不备案、不买服务器** |
| 域名 | `jisuda.cc`（阿里云注册、个人实名、一年到期） |
| HTTPS | Cloudflare 自动签发 DV 证书，自动续期，强制 HTTP→HTTPS |
| 微信内访问 | 打不开已被老板明确接受；小程序那条线单独留到以后（需企业主体 + 备案服务器域名 + 小程序备案） |
| 占位内容 | 展示类占位（实训室名称、邮箱、数字、人名、地址）保持占位不动，老板自己后填 |

**为什么走免备案**：站点是纯静态展示站，没有后端、没有数据库、没有用户数据。Cloudflare Pages 提供全球静态托管 + 免费自动 HTTPS，无需 ICP 备案即可用自有域名对外访问。备案是「把域名指向中国大陆境内服务器」才需要的手续，本方案不落在境内服务器上，因此不涉及备案。

> 关于"域名类占位"与"展示类占位"的区分（本轮最关键的一条规则）：
> - **域名类占位**（canonical / og:url / sitemap / robots / 结构化数据 url）→ 已由我统一替换为 `https://jisuda.cc`，**不要**再留方括号。
> - **展示类占位**（`[实训室名称]` / `[联系邮箱]` / `[地址]` / `[所属单位]` / `[电话]` / `[备案号]` / `【待替换：…】` / 人名 / 数字）→ **保持不动**，老板后填。我一个都没改。

---

## 1. 开工顺序（别跳步，跳步会返工）

```
① 本地看页面（今天就能做，零门槛，见 §2）
      ↓
② 把 src/、public/ 里的文件摆到位（见 §3）
      ↓
③ 走部署路径 A（GitHub 自动部署，推荐）或 B（拖拽上传），见 §4 / §5
      ↓
④ 拿到 *.pages.dev 预览地址，自己逐页打开验证（此时还不能对外发 jisuda.cc 链接）
      ↓
⑤ 绑定自定义域名 jisuda.cc + 在阿里云 DNS 加 CNAME + 等 HTTPS 证书签发（见 §6）
      ↓
⑥ 改 DNS 指向、验证强制跳转与 5 页链接 → 跑检查表 → 对外发布
```

> **铁律**：域名解析生效、HTTPS 证书签发、5 页逐页打开验证**都完成前**，不对外发布正式域名链接。

---

## 2. 本地预览（不需要服务器，先看页面长什么样）

### 2.1 方式 A：直接双击（最快，零依赖）

双击站点根目录下的 `index.html` 即可在浏览器打开。HTML / CSS / 相对路径的 `src/` 资源都能正常加载。

**`file://` 协议下有 3 个已知限制，别误判为 bug：**

| 功能 | file:// 下表现 | 原因 |
|---|---|---|
| 可复制邮箱按钮 | 可能失败 | `navigator.clipboard` 要求安全上下文（HTTPS 或 localhost），file:// 不算 |
| 焦点回归 / 抽屉开合 | 可用，但要实测 | 与协议无关，属 JS 逻辑，见检查表 D3 |
| canonical / og / 绝对 URL 是否生效 | 无法在 file:// 下验证抓取 | 标签已填好，但社交/搜索引擎抓取需在 HTTPS 线上验证 |

### 2.2 方式 B：本地 HTTP 服务（推荐用于功能自测）

在站点根目录打开命令行（Windows 用 PowerShell 或 Git Bash）：

```bash
cd /d/HBuilderProjects/wangzhan
python -m http.server 8000
# 然后浏览器打开 http://localhost:8000/index.html
```

`localhost` 被浏览器视为**安全上下文**，可复制邮箱、`aria-live` 提示等都能正常测试。测试完按 `Ctrl+C` 停止。

> 没有 Python 时：VS Code 装「Live Server」插件，右键 `index.html` → Open with Live Server，等效。

---

## 3. 部署前的静态收尾（我已完成 / 你需知道）

### 3.1 文件清单（部署内容）

```
站点根目录（对应 https://jisuda.cc/）
├── index.html / research.html / projects.html / team.html / contact.html   ← 5 页
├── 404.html          ← 本轮补齐：深色风格 404，含回首页按钮，noindex
├── src/              ← ⚠ 必须一起部署！5 个 HTML 都引用了 src/css 与 src/js
│   ├── css/tokens.css
│   ├── css/style.css
│   └── js/main.js
├── public/robots.txt ← 部署时取内容放到站点根 → https://jisuda.cc/robots.txt
├── public/sitemap.xml← 部署时取内容放到站点根 → https://jisuda.cc/sitemap.xml
└── public/favicon.ico← 部署时取内容放到站点根 → https://jisuda.cc/favicon.ico
```

### 3.2 三个最容易踩的坑

1. **`public/` 里的文件要「取内容放到站点根」。** `robots.txt`、`sitemap.xml`、`favicon.ico` 必须位于 `https://jisuda.cc/` 根路径。如果连 `public/` 目录一起传，会变成 `/public/robots.txt`，Sitemap 声明的路径对不上，**收录失效**。
   - GitHub 路径：把这 3 个文件移到仓库根目录再提交（见 §4.1）。
   - 拖拽路径：拖拽时把这 3 个文件放在待上传目录的根层（见 §5）。
2. **`src/` 必须一起部署。** 页面里有 `<link rel="stylesheet" href="src/css/style.css">`、`<script src="src/js/main.js" defer>`。只传 5 个 HTML 会导致全站无样式、无交互——这是最常见的「上线即翻车」。
3. **不要改成目录形式的内链。** 本站内链全部写全 `.html`（如 `href="research.html"`），sitemap 也写全文件名，Pages 静态托管对目录跳转不保证，保持现状即可。

### 3.3 SEO 回填：本轮我已做完的部分（不用你再改域名）

| 项 | 状态 | 说明 |
|---|---|---|
| 5 页 `<link rel="canonical">` | ✅ 已填 | `https://jisuda.cc/`（首页）与 `https://jisuda.cc/xxx.html`（内页） |
| 5 页 og:title / og:description / og:url / og:type / og:site_name | ✅ 已填 | 与 TDK 一致；域名统一 `https://jisuda.cc` |
| 5 页 twitter:card / title / description / image | ✅ 已填 | card 保持 `summary_large_image` |
| 首页 Organization 结构化数据 `url` | ✅ 已填 | `https://jisuda.cc/`；`name`/`email`/`address` 展示占位保持不动 |
| 4 个内页 BreadcrumbList 的 `item` | ✅ 已改绝对 URL | 结构化数据不认相对路径 |
| `public/sitemap.xml` | ✅ 已填 | 5 页绝对 URL，lastmod=2026-12-10 |
| `public/robots.txt` | ✅ 已填 | `Sitemap: https://jisuda.cc/sitemap.xml` |
| `404.html` + `favicon.ico` | ✅ 已补 | 深色 404 页可回首页；ICO 为合法 32×32 图标 |

**两处缺真实素材（非阻塞，如实说明，没塞假图地址）：**

- **`og:image`**：5 页当前指向规划路径 `https://jisuda.cc/assets/og-cover.png`，但**该文件尚不存在**。补齐前社交分享卡无缩略图。做法：做一张 1200×630 深色背景分享图，命名为 `og-cover.png`，放到站点根 `assets/` 目录即可（URL 已就位，无需改 HTML）。
- **结构化数据 `logo`（首页 Organization）**：当前留空，缺真实 Logo 图。补图后把 `index.html` 里 `"logo": ""` 改成绝对 URL（如 `https://jisuda.cc/assets/logo.png`）。留空不影响其余结构化数据生效。

---

## 4. 部署路径 A：连接 GitHub 仓库自动部署（推荐）

> 优点：以后改内容只要 `git push`，Pages 自动重新部署，天然带版本历史和一键回滚。**前提：先有一个 GitHub 仓库。**

### 4.1 准备仓库并推送

在 `D:\HBuilderProjects\wangzhan` 打开 Git Bash：

```bash
cd /d/HBuilderProjects/wangzhan

# 1) 先按 §3.2 把 public/ 里的 robots.txt / sitemap.xml / favicon.ico 放到仓库根目录
cp public/robots.txt public/sitemap.xml public/favicon.ico ./

# 2) 初始化并提交基线
git init
git add -A
git commit -m "baseline: 5-page static site + CF Pages SEO ready"

# 3) 在 GitHub 网页新建一个空仓库（例如 lab-showcase），然后关联并推送
git remote add origin https://github.com/<你的账号>/lab-showcase.git
git branch -M main
git push -u origin main
```

> 没有 GitHub 账号：先去 github.com 注册（免费），再新建仓库。仓库可设为 Private，Pages 一样能部署。
> 若 `cp` 后根目录出现与 public/ 重复的文件，属正常——部署用根目录那份；`public/` 目录留作源文件备份即可。

### 4.2 在 Cloudflare 连接仓库

1. 登录 <https://dash.cloudflare.com/> → 左侧 **Workers & Pages** → **Create** → **Pages** 标签 → **Connect to Git**。
2. 选择 **GitHub** → 首次会跳转授权，点 **Install & Authorize**，选择仓库范围（选刚建的 `lab-showcase`）。
3. 选中仓库 → **Begin setup**。

### 4.3 构建设置（关键，原生静态站不要填错）

| 配置项 | 填什么 | 为什么 |
|---|---|---|
| Project name | 如 `lab-showcase`（自动生成 `lab-showcase.pages.dev`） | 唯一即可 |
| Production branch | `main` | 与推送分支一致 |
| **Framework preset** | **None** | 原生静态站，没有框架 |
| **Build command** | **留空** | 无构建步骤，填了反而报错 |
| **Build output directory** | **`/`**（根目录） | 产物就在仓库根，不是 `dist/` 或 `public/` |

4. 点 **Save and Deploy**。首次部署约 1–2 分钟，完成后得到 `https://lab-showcase.pages.dev`。
5. 逐页打开验证：`/index.html`、`/research.html`、`/projects.html`、`/team.html`、`/contact.html`，以及 `/404.html`（应显示 404 页）。确认样式、交互、返回顶部都正常。

> 以后改内容：`git add -A && git commit -m "..." && git push`，Pages 会自动重新部署，无需再来控制台操作。

---

## 5. 部署路径 B：直接拖拽上传目录（没有 Git 时用）

> 优点：不用注册 GitHub、不用命令行。缺点：每次更新都要手动重传，回滚靠本地备份。

1. 新建一个临时目录（例如 `deploy/`），把**站点根目录的全部内容**复制进去，并确保：
   - 5 个 HTML + `404.html` 在根层；
   - `src/` 整个目录在根层；
   - `robots.txt`、`sitemap.xml`、`favicon.ico` 在**根层**（从 `public/` 复制出来，不要带 `public/` 文件夹）。
2. 登录 <https://dash.cloudflare.com/> → **Workers & Pages** → **Create** → **Pages** → **Upload assets**。
3. 输入项目名（如 `lab-showcase`）→ 把整个 `deploy/` 目录**拖进上传区**（或将目录内文件全选拖入，保持层级）。
4. 点 **Deploy**。完成后同样得到 `*.pages.dev` 地址，按 §4.3 第 5 步逐页验证。
5. 更新时：重新走一遍上传，Cloudflare 会生成新的部署版本，旧的保留在历史里（回滚见 §8）。

---

## 6. 自定义域名 + HTTPS + 强制跳转（绑定 jisuda.cc）

> 域名 `jisuda.cc` 在阿里云注册、DNS 目前在阿里云云解析。Cloudflare Pages 支持绑定外部 DNS 托管的域名，做法是「Pages 侧添加域名 + 阿里云 DNS 加 CNAME」。

### 6.1 Pages 侧添加自定义域名

1. 进入刚建的 Pages 项目 → **Custom domains** → **Set up a custom domain**。
2. 输入 `jisuda.cc` → **Continue**。
3. Cloudflare 会显示一条需要配置的 DNS 记录（CNAME，目标形如 `<项目名>.pages.dev`）。**记下这个 CNAME 目标值**，下一步要用。

### 6.2 阿里云 DNS 侧加 CNAME（这一步只能你在阿里云操作）

1. 登录阿里云控制台 → **云解析 DNS** → 找到 `jisuda.cc` → **解析设置** → **添加记录**。
2. 添加如下记录（根域名用 `@`）：

| 记录类型 | 主机记录 | 记录值 | 线型 / TTL |
|---|---|---|---|
| CNAME | `@` | 第 6.1 步 Cloudflare 给出的 CNAME 目标（`<项目>.pages.dev`） | 默认 / 自动 |

3. 如要让 `www.jisuda.cc` 也能访问，再加一条 CNAME：主机记录 `www`，记录值同上。**但主规范域名只保留 `jisuda.cc` 一个**（canonical / sitemap / 分享链接全部用它），`www` 若启用应做 301 跳到主域，避免两个域名被当成两份内容。最省事的做法：**只解析 `@`，不解析 `www`**。
4. 生效时间通常几分钟到 24 小时。用 `nslookup jisuda.cc` 看是否已指向 pages.dev。

> **为什么这步必须你做**：DNS 解析记录的新增/修改需要阿里云账号权限，我没有也无法代操作。

### 6.3 HTTPS 证书（Cloudflare 自动，几乎零操作）

1. Pages 绑定域名且 DNS 生效后，Cloudflare 会自动为 `jisuda.cc` 签发 Let's Encrypt DV 证书，**自动续期**，无需手动申请或每年更换。
2. 状态可在项目 → **Custom domains** 查看，显示「Active」即证书已生效。
3. 强制跳转：项目 → **Settings** → **SSL** → 开启 **Always Use HTTPS**（通常默认开启）。开启后 `http://jisuda.cc` 会 301 跳到 `https://jisuda.cc`，是搜索引擎友好的服务端 301。

### 6.4 URL 一致性（已经按下面口径写好，无需再改）

- **首页规范地址**：`https://jisuda.cc/`（canonical 与 sitemap 一致）。
- **内页**：`https://jisuda.cc/xxx.html`，全部写全文件名。
- **尾斜杠**：首页带 `/`，内页不带多余斜杠；不要混用。
- **大小写**：域名与文件名全小写。
- **混合内容**：页面只引用 HTTPS / 相对路径资源，无 HTTP 外链，不会有混合内容告警。

---

## 7. 免备案方案的已知限制（必须让老板知道，别等到上线才发现）

| 限制 | 具体表现 | 应对 |
|---|---|---|
| **微信内打不开** | 微信浏览器对未备案 / 境外 CDN 域名有拦截，`jisuda.cc` 在微信里可能提示"已停止访问该网页"或需复制到浏览器打开。**老板已明确接受**。 | 对外沟通用"请用系统浏览器打开"或二维码；不要在微信里直接发链接并指望能点开。 |
| **国内访问速度波动** | Cloudflare 免费版国内节点路径不优，实测常见 **2–5 秒波动**，高峰或移动网络可能更慢。 | 纯文字/小图站体积极小，体感尚可；若将来国内速度成为硬需求，再评估国内节点（那时才涉及备案，见附录 A）。 |
| **百度 SEO 权重弱** | 百度对 Cloudflare / 境外 IP 抓取不友好，收录慢、权重低；Google / Bing 正常。 | 目标访客若主要靠百度搜索来，需有心理预期；可通过公众号/朋友圈/直接发链接等主动分发弥补。 |

> 这三条不是故障，是免备案方案的固有取舍。G0 已在此前提下拍板，不需要再讨论是否改回备案方案。

---

## 8. 回滚方式

**GitHub 路径（推荐）**

- 方式 1（最快）：Pages 项目 → **Deployments** → 找到上一个成功版本 → **···** → **Rollback to this deployment**。秒级切换。
- 方式 2：`git revert <出问题的commit>` 后 `git push`，Pages 自动重新部署上一版。
- 本站无数据库、无用户数据，回滚完全可逆，无数据丢失风险。

**拖拽路径**

- 每次上传前把当前线上目录另存一份本地备份（如 `backup/YYYY-MM-DD/`）。
- 回滚 = 重新上传上一版备份目录，Pages 会生成新部署版本。
- 建议在 **Deployments** 里直接用 **Rollback to this deployment**，比重传更快。

---

## 9. 性能口径（目标 + 怎么测，不虚报）

本站 5 页纯静态、零第三方依赖，理论上很快，但**未上线前不报"很快"这种结论**。上线后按下面测，填入上线报告：

| 指标 | 目标 | 测量工具/方法 |
|---|---|---|
| 首屏可交互 | < 2.5s（4G 中等机型） | Chrome DevTools → Lighthouse |
| LCP | < 2.5s | 同上 |
| CLS | < 0.1 | 同上 |
| 首页总资源体积 | < 1.5MB | DevTools → Network，看 transfer size |

Cloudflare Pages 免费版已自带：全球 CDN、Brotli/Gzip 压缩、HTTP/2、静态资源缓存头。优化手段按收益排序：① 图片压到 WebP + 合适尺寸（首屏图 < 200KB）→ ② 静态资源加版本号配长缓存 → ③ 去掉无用依赖（本站已无）→ ④ 关键 CSS 内联（本站 CSS 很小，一般不必）。

**报告要求**：上线报告里给「优化前 → 优化后」的具体数字，不接受「有所提升」。未上线时此栏标「待测」。

---

## 10. 常见失败原因速查

| 现象 | 最可能原因 | 排查动作 |
|---|---|---|
| 页面样式全丢 / 纯文字 | `src/` 没一起部署 | 确认 `https://jisuda.cc/src/css/style.css` 单独访问返回 200 |
| robots / sitemap 404 | 连 `public/` 目录一起传了 | 确认 `https://jisuda.cc/robots.txt` 根路径能打开 |
| 分享卡没缩略图 | `og:image` 指向的 `assets/og-cover.png` 还没放 | 补 1200×630 图到 `assets/`（见 §3.3） |
| 域名打不开 / 一直转圈 | CNAME 没生效或记录值填错 | `nslookup jisuda.cc` 核对指向；等传播 |
| 证书签不下来（Custom domain 非 Active） | DNS 还没生效，Cloudflare 验证不过 | 等 DNS 生效后证书会自动签发；确认 CNAME 记录无误 |
| 微信里打不开 | 免备案方案固有拦截 | 已接受，用浏览器/二维码访问（见 §7） |
| 国内很慢 | Cloudflare 免费版国内路径 | 见 §7；体感差的极端情况再评估国内节点（附录 A） |
| 改了内容看不到新版 | 浏览器缓存 / Pages 未重新部署 | 强刷 `Ctrl+F5`；GitHub 路径确认已 push 且 Deployments 显示成功 |
| 邮件按钮点了没反应 | 客户端未配置（邮箱仍是占位属预期） | 占位阶段属预期；老板回填真实邮箱后按 6 入口各发一封测 |

---

## 11. 上线报告模板（上线时填写，本轮不填假数据）

```markdown
# 上线报告 — 智能网联实训室展示站

## 访问地址
https://jisuda.cc（已实测打开：是 / 否）｜预览地址：<项目>.pages.dev

## 部署信息
- 平台：Cloudflare Pages（免备案静态托管）
- 部署路径：GitHub 自动部署 / 拖拽上传
- 构建命令：无（原生静态站）｜产物目录：站点根
- 环境变量：无（无后端、无密钥）
- 回滚方式：Deployments 一键 Rollback（见 deploy-guide §8）

## 域名与 HTTPS
| 项 | 状态 | 说明 |
| 自定义域名 jisuda.cc |  | CNAME 指向 pages.dev |
| HTTPS 证书 |  | Cloudflare 自动签发/续期 |
| HTTP→HTTPS 强制跳转 |  | Always Use HTTPS |
| www 规范化 |  | 仅保留 @ 主域 |

## 上线前检查（逐项 PASS / FAIL / N-A）
详见 docs/prelaunch-checklist.md

## 性能
| 指标 | 优化前 | 优化后 |
| 首屏可交互 / LCP / CLS / 首页体积 |  |  |

## 未解决项
<逐条列，附影响与建议>

## 我的判定（可上线 / 不可上线）
**可上线 / 不可上线** —— 阻塞项：<>

## 需要用户自己完成的步骤
<DNS CNAME、域名验证、实测等，见 deploy-guide §6 / prelaunch-checklist>

## 上线后建议观察的指标
1.
2.
3.
```

---

## 附录 A：将来上小程序 / 国内节点时的 ICP 备案流程（**现在不需要，与本方案无关**）

> **重要：本附录不适用于当前 Cloudflare Pages 免备案方案。** 当前站点不落在境内服务器上，无需备案，`jisuda.cc` 可直接对外访问。以下是**将来**若要上微信小程序、国内 CDN 节点、或把域名指向中国大陆境内服务器时才需要走的流程，留档备查，与本次上线无关。
>
> 附带一条与 `.cc` 域名有关的现实提示（来自前期核实）：**`.cc` 后缀能否新增 ICP 备案在权威口径上存疑，倾向"不能新增备案"**。因此将来若真要走备案路线，`.cc` 本身可能就是障碍，需换可备案后缀或重新评估。这同样不影响当前免备案方案。

### A.1 ICP 备案是什么

- ICP 备案 = 《互联网信息服务管理办法》要求的前置手续，是**把域名指向中国大陆境内服务器对外提供网页访问**时的合规要求。经营性网站还要 ICP 许可证；展示站（非经营性）只需 ICP 备案（拿到「ICP 备号」）。
- 备案主体 = 谁办的网站（学校/公司/个人）。备案号形如 `X ICP备 12345678号-1`，必须与域名、接入商绑定一致。
- 展示站不涉及新闻、出版、教育、医疗、直播等**前置审批**类别，备案信息里「前置审批」选「无」。

### A.2 为什么境内服务器绑定域名必须备案（技术细节留档）

- **备案载体 ≠ 网站托管**：备案需要一台「可备案的云产品」（ECS / 轻量应用服务器 / 建站产品）提供备案服务码；网站本身可以继续托管在 OSS / 其他平台。两者不冲突——先借服务器拿到备案码、完成备案，再把域名绑定到境内节点。
- 接入服务商有义务在域名指向其境内服务器时核验备案。未备案域名会被**域名绑定拦截 / 访问 403 / 提示"该域名未备案"**。
- 技术上可以先做 CNAME 和域名绑定，但**没有备案号，境内接入商不会放行网页访问**。换平台（只要是大陆接入）也一样。
- **OSS 不能用于备案**：依据官方手册，OSS、负载均衡（SLB/NLB/ALB）、ACK、ACS 均不能申请备案服务码。备案服务码只能来自托管在中国内地的 **ECS 实例**、**轻量应用服务器**，或万小智AI建站 / 云·企业官网等建站产品。
- **只有域名无法备案 / 境外服务器不能备案**：备案本质是"接入备案"，必须购买境内云资源（最便宜是境内轻量服务器包月 ≥ 3 个月）；香港/境外服务器、单独一个域名都不能用于备案。

### A.3 备案完整流程（阿里云控制台路径 + 每步要点）

**第 0 步：前置条件（缺一不可）**
- 阿里云账号已完成实名认证。
- 域名完成域名实名认证，且通过后通常需**满 3 个工作日**才能提交备案（工信部规则）。非阿里云注册域名要先做「域名转入」或「备案转入」。
- 准备材料：企业/学校备案需营业执照或事业单位法人证书、法定代表人身份证、网站负责人身份证与手机号；个人备案准备个人身份证。

**第 1 步：准备「可备案的云产品」并取得备案服务码**
- 必须先另购一台符合要求的**轻量应用服务器**（中国内地地域、包年包月且 ≥ 3 个月）或 ECS（另需已购公网带宽）。免费试用 ECS、按量付费实例不满足。
- 备案服务码把「要备案的域名」与「这台服务器」关联，**每个码只能用一次**；跨账号备案需服务器所在企业认证账号授权（个人认证账号不能授权）。
- 成本提醒：这台服务器是备案硬门槛，会增加预算。另一条路是用自带备案服务码的建站产品（选中国内地节点），但那会偏离原生静态站方案。

**第 2 步：进入 ICP 备案系统**
- 入口：<https://beian.aliyun.com/> → 「ICP 备案」→「开始备案」；或阿里云 App → 备案。
- 服务类型选「网站」，选择第 1 步的服务器实例，服务码自动关联。

**第 3–4 步：填写主体与网站信息**
- 主体信息逐项与证件一致，负责人信息真实可联系（管局可能电话回访）。
- 网站信息：域名、网站名称（用正式挂牌名，别用营销名、别含"中国/国家"等敏感词）、服务内容选「企业/机构展示」、前置审批选「无」。

**第 5 步：人脸核验 / 幕布核验**
- 主流是阿里云 App 人脸核验（活体检测）；部分地区仍要求核验幕布照片。以备案系统当前提示为准，法人 + 网站负责人都要核验。

**第 6 步：提交阿里云初审**
- 初审一般 1–2 个工作日，不通过会给出原因（证件模糊、信息不一致、名称不合规），改完重提。

**第 7 步：工信部短信核验（最容易被漏）**
- 初审通过后，工信部给网站负责人手机发核验短信，需在**时限内（通常 24 小时）**到 <https://beian.miit.gov.cn/> 输入验证码。**超时未核验会被退回，整个流程从头再来。**

**第 8 步：管局审核**
- 短信核验通过后转域名所属省份通信管理局终审，官方法定 **20 个工作日内**，实际多为 7–15 个工作日，各省差异大。期间可能电话核实。

**第 9 步：备案通过**
- 收到通知后下载备案号，回填网站页脚并链接工信部，才算合规上线。

### A.4 时长汇总（经验区间，以实际为准）

| 阶段 | 官方口径 | 备注 |
|---|---|---|
| 域名实名认证后等待 | 约 3 个工作日 | 非阿里云注册域名另需 2–3 天入库同步 |
| 阿里云初审 | 1–2 个工作日 | 可能来电核实；资料问题退回重提，每次重排 |
| 工信部短信核验 | 收到后 24 小时内 | 超时打回 |
| 管局终审 | 最长约 20 工作日（实际多为 7–15） | 省份差异大 |
| **合计（资料一次过）** | **官方预计 3–22 个工作日** | 旺季/反复会久，不要按最短时间承诺上线日 |

> 补充：一个阿里云账号同时只能有一个备案中订单；ICP 备案订单有效期 45 天，超期自动删除。备案本身不收费，域名和服务器另购。

### A.5 备案通过后的收尾

1. 回填 5 个 HTML 页脚的 `[备案号]` 为真实号，并链接工信部 <https://beian.miit.gov.cn/>。
2. **公安备案**：ICP 备案 ≠ 公安备案。网站开通后应在 30 日内到「全国互联网安全管理服务平台」<https://beian.mps.gov.cn/> 提交公安备案，取得编号并在首页底部标明。可与上线并行，不阻塞技术上线。
