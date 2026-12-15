# MOMO株式会社 官网

这是 [www.taozimomo.com](https://www.taozimomo.com) 的静态网站。页面只有一页，不需要服务器。文字集中在一个文件里，改完推送到 `main` 分支，GitHub Actions 会自动构建并发布到 GitHub Pages。

## 文件都在哪

| 路径 | 作用 |
| --- | --- |
| `content/site.json` | **全部可见文字**。改公司介绍、电话、地址、业务、数字，都改这里。 |
| `public/images/` | 照片。文件名要和 `site.json` 里的路径一致。 |
| `public/favicon.ico` | 浏览器标签上的小图标。 |
| `public/CNAME` | 自定义域名，内容是 `www.taozimomo.com`。一般不用改。 |
| `scripts/render.mjs` | 把 `site.json` 套进页面版式。只有要改布局、加一种新板块时才动它。 |
| `src/input.css` | 字体、滚动和少量动画。颜色和间距用的是 Tailwind，写在 `render.mjs` 的 class 里。 |
| `.github/workflows/pages.yml` | 推送到 `main` 之后自动构建并发布。 |
| `dist/` | 构建结果。不要手改，每次构建都会覆盖。 |

页面语言是日语（`lang="ja"`）。锚点与现在的网站相同：`#about` 公司概要、`#services` 业务内容、`#achievements` 活动实绩、`#contact` 咨询。

## 改文字

用编辑器打开 `content/site.json`。

1. 搜索要改的旧句子，直接换成新句子。电话、地址、注册号会出现在好几处（公司概要、页脚、咨询按钮），**搜索后全部替换**，避免漏改。
2. 保存。
3. 推送到 `main`。一两分钟后网站会更新。

各块对应关系：

- `meta`：浏览器标题和搜索摘要。
- `company`：公司名、邮箱、电话、邮编、地址、注册号、版权年份。邮箱和电话链接用这里的 `email`、`phone`（咨询按钮的 `mailto:` 和 `tel:`）。按钮上显示的「Tel: …」写在 `contact.phoneLabel`，页脚那一行写在 `footer.addressLines`，两处都要改。
- `nav`：顶栏链接。`button: true` 的那一项是红色圆角按钮。手机上顶栏只显示标志，和原来的网站一样。
- `hero`：首屏标题、说明、两个按钮、背景图。
- `mission`：OUR MISSION。
- `services.items`：三张业务卡片。`points` 是卡片里的小条目。
- `stats`：红色横条上的四个数字。`suffix` 是数字后面的「+」或「年」。
- `partnership.cards`：提携提案的四张卡片。有 `items` 就是圆点列表；第 4 张用 `body` 加 `button`。
- `achievements.items`：活动照片和红色说明卡。
- `about.rows`：深色背景上的公司概要表格。
- `contact`：最下方红色咨询区。
- `footer`：页脚说明、地址、链接。

不要新写原来网站上没有的业务内容。原文是日语，请保持日语。

## 换图片

照片放在 `public/images/`，在 `site.json` 里用这样的路径引用：

```json
"image": "images/ceremony-large.jpg"
```

换照片时，可以用同名文件覆盖，也可以把新文件放进 `public/images/`，再把 JSON 里的路径改成新文件名。请同时改 `imageAlt`（图片的说明，读屏软件会读它）。

现在用到的图：

- `images/ceremony-large.jpg`：首屏背景，以及公司概要右侧大图
- `images/ceremony-banner.jpg`：2026年 年会盛典
- `images/live-stream.jpg`：直播间
- `images/ceremony-group.jpg`：全球团队
- `images/team.jpg`：达人网络那张宽图

换浏览器图标：用新的 `favicon.ico` 覆盖 `public/favicon.ico`。

## 在现有板块里加内容

这些都只改 `content/site.json`，不用懂代码。

**多一条业务要点：** 在对应卡片的 `points` 数组里加一行字符串。

**多一张业务卡片：** 在 `services.items` 里复制一整张卡片。`icon` 只能是已有的三个：`globe`（地球）、`users`（人群）、`trending`（上升折线）。卡片会自动排成一行三列，手机上变成一列。

**提携卡片里多一条：** 在那张卡的 `items` 数组里加一行。

**活动区多一张照片：** 在 `achievements.items` 里、红色说明卡前面，复制一条 `"type": "image"`：

```json
{
  "type": "image",
  "src": "images/新照片.jpg",
  "alt": "Activity",
  "caption": "照片上的日文说明"
}
```

宽图用 `"type": "feature"`（会占两列，并多一个标题）。红色说明卡用 `"type": "note"`（没有照片，只有标题和一段话）。

**公司概要多一行：** 在 `about.rows` 里加 `{ "label": "项目名", "value": "内容" }`。字比较长时加上 `"small": true`。

## 加一个全新板块

现有板块的文字都在 JSON 里。如果要加一种现在没有的板块（例如「沿革」），需要改 `scripts/render.mjs`：

1. 在 `content/site.json` 里加一块新数据，例如 `"history": { "title": "…", "items": [] }`。
2. 打开 `scripts/render.mjs`，照着 `function services()` 写一个 `function history()`，用 `<section>` 包起来。样式继续用文件里已有的 Tailwind class（例如 `py-24`、`max-w-7xl`、`bg-white`）。
3. 在 `render()` 里，把 `${history()}` 插到你希望它出现的位置（例如 `${about()}` 前面）。
4. 如果顶栏也要链过去，在 `nav` 里加 `{ "label": "沿革", "href": "#history" }`，并给这个 `<section>` 写上 `id="history"`。

构建时会扫描 `scripts/render.mjs` 里的 class 并生成 CSS。新 class 只要完整写在这个文件里就会被打包，不要用拼接字符串的方式写 class。

## 本地预览

需要 Node.js 22。

```bash
npm install
npm run preview
```

浏览器打开 `http://127.0.0.1:4173/`。只生成文件、不启动服务器时用 `npm run build`，结果在 `dist/`。

## 发布

工作流文件是 `.github/workflows/pages.yml`。推送到 `main` 后会：

1. `npm ci`
2. `npm run build`（生成 `dist/`，其中包含网页、图片、样式和 `CNAME`）
3. 用 GitHub Pages 发布 `dist/`

仓库页面上打开 **Actions**，可以看这次发布是否成功。成功后，在自定义域名生效之前，站点会出现在：

`https://fanktaozi-meikaki.github.io/taozimomo-site/`

## 把 www.taozimomo.com 指到这个网站

发布用的文件 `public/CNAME` 内容必须是一行：

```
www.taozimomo.com
```

GitHub 仓库：**Settings → Pages**。

- **Source** 选 **GitHub Actions**（不要选 Deploy from a branch）。
- **Custom domain** 填 `www.taozimomo.com`。`CNAME` 文件通常会自动填上。
- DNS 检查通过、证书签发后，勾选 **Enforce HTTPS**。

域名在 Spaceship。先确认 GitHub Pages 的 `github.io` 地址能打开，再改 DNS，避免中间网站打不开。在 Spaceship 的 DNS 里**删掉现在指向 Vercel 的记录**（常见是 `A` 记录 `76.76.21.21`，或 `CNAME` 指向 `cname.vercel-dns.com`），然后加上：

**www**

| 类型 | 主机名 | 值 |
| --- | --- | --- |
| CNAME | `www` | `fanktaozi-meikaki.github.io` |

**不带 www 的 taozimomo.com**（和现在一样，会打开 www）

| 类型 | 主机名 | 值 |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

如果 Spaceship 可以填 IPv6，再加上：

| 类型 | 主机名 | 值 |
| --- | --- | --- |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

CNAME 的目标不要写成 `https://`，也不要在末尾加路径。DNS 生效可能要几分钟到几小时。生效后 GitHub 会为 `www.taozimomo.com` 签发证书。

## 如果网站没有自动上去

按这个顺序检查：

1. **Settings → Pages → Build and deployment → Source** 必须是 **GitHub Actions**。如果这里还是 None 或 Deploy from a branch，改成 GitHub Actions，然后在 Actions 里对 “Deploy to GitHub Pages” 点 **Run workflow**。
2. **Settings → Actions → General** 允许这个仓库运行 Actions。
3. 工作流报错时，打开失败的那一次，看是安装依赖失败还是 Pages 环境没有写权限。`pages.yml` 里已经声明了 `pages: write` 和 `id-token: write`。
4. 自定义域名打不开、但 `github.io` 地址正常：还是 DNS。在 Spaceship 核对上面的 CNAME 和四条 A 记录，并确认旧的 Vercel 记录已经删掉。
