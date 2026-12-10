# 智能网联实训室展示站 — 交付总览

> 交付日期：2026-12-10 ｜ 状态：**免备案方案已就绪，可部署**（截至本版尚未实际部署，无真实访问地址）
> 本站是 5 页原生静态展示站：结构、样式、交互、文案骨架、Cloudflare Pages 部署方案、SEO 技术项全部就位；真实名称、邮箱、数字、人名、地址由老板后填。
>
> **工作目录**：`D:\HBuilderProjects\wangzhan`（HBuilder 可直接打开）。
>
> **部署方案**：**Cloudflare Pages 免备案** + 自有域名 `jisuda.cc` + 自动 HTTPS。不备案、不买服务器。微信内打不开已被老板接受；小程序线单独留到以后。详见 `docs/deploy-guide.md` v2.0。

---

## 一、五项交付物

| 项 | 位置 | 说明 |
|---|---|---|
| 1. 可访问的站 | `index.html` 等 5 页 + `404.html` + `src/` | 双击 `index.html` 本地预览；完整预览方式见 `docs/deploy-guide.md` §2 |
| 2. 代码 | 工作区根目录（无 git 仓库，未提交） | 原生 HTML/CSS/JS，无构建步骤；要版本管理时老板自行 `git init` |
| 3. 部署配置 | `docs/deploy-guide.md`、`public/robots.txt`、`public/sitemap.xml` | Cloudflare Pages 两条部署路径、域名绑定、HTTPS、回滚、排错；备案内容降级为附录 |
| 4. 上线检查表 | `docs/prelaunch-checklist.md` | 逐项 PASS/FAIL/待验证，含 Cloudflare 专属检查项 |
| 5. 养护与更新说明 | 本文件第三节 + `docs/deploy-guide.md` | 改文案、改邮箱、换图、加页怎么做 |

### 过程文档（规格与设计留档）
- `docs/site-spec.md` v1.1 — 站点规格卡
- `docs/content-plan.md` — 5 页占位文案、SEO 关键词地图、素材清单
- `docs/design-spec.md` — 深色设计系统：98 个 CSS 变量、对比度实测、无障碍

---

## 二、站点结构

```
index.html      首页            research.html   研究方向
projects.html   项目成果        team.html       团队成员
contact.html    联系            404.html        自定义 404 页（本轮补齐）
src/css/tokens.css   全站唯一样式变量源（98 个，改配色只改这里）
src/css/style.css    全局与组件样式
src/js/main.js       导航折叠 / 标签筛选 / 邮件组装 / 邮箱复制 / 返回顶部
public/robots.txt   → 部署到站点根（域名已填 jisuda.cc）
public/sitemap.xml  → 部署到站点根（域名已填 jisuda.cc）
public/favicon.ico  → 部署到站点根（合法 32×32 图标）
```

> ⚠️ `public/` 里的 3 个文件部署时要**取内容放到站点根**，不要连 `public/` 目录一起传，否则路径对不上、收录失效。详见 deploy-guide §3.2。

---

## 三、养护与更新（老板日常改站就靠这几条）

1. **改名字**：全文搜索 `[实训室名称]` 替换为正式挂牌名，5 页 + 404 + `main.js` + `docs/` 一并检查。
2. **改邮箱**：打开 `src/js/main.js` 顶部的 `SITE_EMAILS`，按 `partnership` / `student` / `visits` 三个键填。共用一个邮箱就只填一处；三个入口各用各的就分别填。改完用 6 个入口各发一封测试邮件。
3. **改数字/人名/地址**：全文搜索 `[` 和【待替换：…】，按 `docs/prelaunch-checklist.md` B 组逐项填。**不要写「实力雄厚」这类无法核实的形容词**，换成具体数字或删掉该条。
4. **换配色**：只改 `src/css/tokens.css` 的 `:root` 变量。换主色后需重算对比度——方法在 `docs/design-spec.md` §2.6。
5. **加项目/成员**：照现有卡片复制一块，字段按 `docs/site-spec.md` §5.3 的数据结构填。缺图用占位色块，成员缺照用首字母，**不要用网上找来的图或编造人名**。
6. **换图片**：按 `docs/content-plan.md` 素材清单的尺寸与命名规范准备（小写英文连字符），深色底优先。
7. **加页**：新增 HTML → 更新 5 页导航 → 更新 `sitemap.xml` → 新页加 canonical/og → 重新部署。
8. **补分享图**：做一张 1200×630 深色分享图放 `assets/og-cover.png`（URL 已在 5 页填好）；Organization logo 补图后改 `index.html` 的 `"logo"` 字段。

---

## 四、部署到 Cloudflare Pages 的最快路径

> 目标：用最短路径把站点跑起来，拿到真实网址。完整逐步说明见 `docs/deploy-guide.md` §4–§6。

**路径 A · GitHub 自动部署（推荐，以后改内容 push 即上线）**

```bash
cd /d/HBuilderProjects/wangzhan
cp public/robots.txt public/sitemap.xml public/favicon.ico ./   # 三文件提到站点根
git init && git add -A && git commit -m "baseline"
git remote add origin https://github.com/<你的账号>/lab-showcase.git
git branch -M main && git push -u origin main
```
然后 Cloudflare 后台：Workers & Pages → Create → Pages → Connect to Git → 选仓库 → 构建设置填 **Framework=None / Build command 留空 / Output=`/`** → Save and Deploy → 拿到 `*.pages.dev`。

**路径 B · 拖拽上传（没有 Git 时）**

把站点根全部内容（5 页 + 404 + `src/` + 根目录的 robots/sitemap/favicon）拖进 Cloudflare 后台 Pages → Upload assets → Deploy。

**绑定域名**：Pages 项目 → Custom domains → 添加 `jisuda.cc` → 记下给的 CNAME 值 → 阿里云 DNS 加 `@` CNAME 指向它 → 等证书 Active → 开 Always Use HTTPS。之后 `https://jisuda.cc` 即可访问。

---

## 五、上线前必须做的（阻塞项，逐条打勾）

1. **部署到 Cloudflare Pages**，拿到 `*.pages.dev` 并逐页打开（当前尚未部署——第一阻塞项）。
2. **域名与 HTTPS**：Pages 添加 `jisuda.cc` + 阿里云 DNS 加 CNAME + 证书 Active + 开强制 HTTPS。
3. **线上实测**：5 页返回 200、三档响应式（360/768/1440）无横向滚动、抽屉与标签筛选、6 个邮件入口真发一封、分享卡在非微信平台预览、性能达标。详见 `docs/prelaunch-checklist.md`。
4. **展示类占位由老板后填**（非阻塞，老板决策保持不动）：名称/邮箱/数字/人名/地址/电话/年份。
5. **可选素材**（非阻塞）：`assets/og-cover.png` 分享图、Organization logo。

---

## 六、已知风险与缓解（已按免备案方案更新）

| 风险 | 现状 | 缓解 / 决策 |
|---|---|---|
| 微信内打不开 | 免备案域名被微信拦截 | **老板已接受**；对外用系统浏览器/二维码，不在微信里指望点开 |
| 国内访问速度波动 | Cloudflare 免费版国内路径不优，常见 2–5 秒波动 | 站体积极小体感尚可；若成硬需求再评估国内节点（那时才涉及备案） |
| 百度 SEO 权重弱 | 百度对境外 IP/Cloudflare 抓取不友好 | 靠主动分发弥补，重点看 Google/Bing 收录 |
| 域名未备案 | **不再是阻塞**——Cloudflare Pages 免备案 | 当前方案不需要备案；备案流程降级为 deploy-guide 附录 A，与本次上线无关 |
| 内容全占位 | 上线会显得空 | 老板决策保持占位、自己后填；按检查表 B 组填，数字无实测则删掉不编造 |
| 未做浏览器实测 | 三档响应式、交互未经真机验证 | 检查表 D/E/F/G 组逐项验；有问题回 `style.css` 对应断点改 |
| 图片素材缺失 | 封面/头像为占位纹理块 | 按素材清单补真实图；成员无照用首字母，别放网图；分享图缺位见 §三.8 |
| 无 git 版本管理 | 改坏了不好回滚 | 建议老板 `git init` 提交基线；部署后可用 Pages 的 Deployments 一键回滚 |

**一句话结论**：免备案方案已就绪、可部署，不再卡备案；真正要做的是把站部署上去、绑好域名、做线上实测，以及老板回填真实信息。在此之前**不声称已上线**。
