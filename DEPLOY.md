# 部署到 Cloudflare Pages（完整过程）

这份文档记录把一个 **unkernel 中文版** 从源码部署成公开网址的全过程，包括**踩过的坑和确切报错**。
照着做大约 20 分钟（不含注册账号）。

> 目标产物：`https://<你的项目名>.pages.dev`，中文界面、4 核、可在浏览器里跑真 Linux。

---

## 0. 先搞清楚：Workers 还是 Pages？

Cloudflare 后台把两者放在同一个入口下，**很容易点错**。

| | Workers | **Pages（要这个）** |
|---|---|---|
| 是什么 | 跑服务器程序的 | 放网站文件的 |
| 界面标志 | 有 **`部署命令: npx wrangler deploy`** 这一栏 | **没有**这一栏 |
| 对本项目 | ❌ 仓库里没有 Worker 入口，必然失败 | ✅ 正确选择 |

**认准一点：看到 `npx wrangler deploy` 就是点错了，返回重选。**

---

## 1. 前置条件

- 一个 GitHub 账号（仓库已 fork 或直接用 `jcssws123456/unkernel-zh`）
- 一个 Cloudflare 账号（免费，邮箱注册即可）
- 不需要信用卡

---

## 2. 本地先跑通（可选，但强烈建议）

先在本地确认能构建，再去 Cloudflare 折腾，能省掉一半排查时间。

```bash
# 1) 装 Node.js LTS（https://nodejs.org/），然后：
npm install -g pnpm

# 2) 拉代码
git clone https://github.com/jcssws123456/unkernel-zh.git
cd unkernel-zh

# 3) 构建（Windows 用 set，Linux/macOS 用 export）
set KW_KERNEL_RELEASE=v0.3.0-261130-3ef745b
pnpm install
pnpm run build:web

# 4) 本地起服务
cd web && set PORT=3000 && node .output\server\index.mjs
# 打开 http://127.0.0.1:3000/
```

> **`KW_KERNEL_RELEASE` 是什么**：钉住内核版本。
> 不指定时构建会去问 GitHub "最新是哪个版本"，国内 `github.com` 常常超时（`ConnectTimeoutError`），钉住版本后改走 `api.github.com`，稳定得多。

本地构建产物在 **`web/.output/public`**（注意：本地是这个路径，和云端不一样，见下一节）。

---

## 3. 在 Cloudflare 创建 Pages 项目

1. 打开 <https://dash.cloudflare.com> → 左侧 **Workers & Pages**
2. 点 **创建 / Create** → 切到 **Pages** 标签
3. **连接到 Git / Connect to Git** → 授权 GitHub → 选中仓库 `unkernel-zh`
4. 填写构建配置（**这一屏决定成败**）：

| 字段 | 填什么 |
|---|---|
| 项目名称 | `unkernel-zh`（会变成 `unkernel-zh.pages.dev`）|
| 框架预设 / Framework preset | **`无` / `None`** ← 千万别选 React 或 Vite |
| 构建命令 / Build command | `pnpm run build:web` |
| **构建输出目录 / Build output directory** | **`web/dist`** |
| 根目录 / Root directory | 留空 |

5. 环境变量（可选，推荐）：`KW_KERNEL_RELEASE` = `v0.3.0-261130-3ef745b`
6. 点 **保存并部署**

大约 2 分钟完成。成功后拿到 `https://unkernel-zh.pages.dev`。

---

## 4. 3 个真实踩过的坑（附确切报错）

### 坑 1：构建命令填了默认值 → 报缺内核文件

```
Error: vendor/build/bundle/unkernel.wasm is missing: build it first
(kernel/build.sh all, or kernel/build.sh base once vmlinux32.wasm exists)
```

**原因**：仓库根目录的 `pnpm run build` 是**编译 Linux 内核**的脚本（需要内核源码编译产物，仓库里没有）。
**解法**：构建命令改成 **`pnpm run build:web`**。

---

### 坑 2：把项目建成了 Worker

界面里出现 `部署命令: npx wrangler deploy` 就说明建错了。Worker 需要仓库里有 Worker 入口文件，本项目没有 → 必然失败。
**解法**：返回，重新在 **Pages** 标签下创建。

---

### 坑 3：输出目录按本地经验填 → 云端找不到

```
Success: Finished cloning repository files
...
✓ built in 220ms
[kernel] distro images: on the release mirror, none in the output
Finished
Validating asset output directory
Error: Output directory "web/.output/public" not found.
Failed: build output directory not found
```

**原因**：Cloudflare 构建时会设置 `CI=1`，项目里的 nitro 检测到后自动切换到 **`cloudflare-pages` 预设**，产物目录从 `.output/public` 变成 **`dist`**：

```
本地构建：  web/.output/public
Cloudflare： web/dist      ← 里面有 _headers / _worker.js / _redirects / assets
```

**解法**：输出目录填 **`web/dist`**。

> 顺带说：`web/dist` 里**没有 `index.html` 是正常的** —— 页面由 `_worker.js`（Pages Functions 高级模式）现场渲染。

---

## 5. 部署后的验证清单

打开你的地址，按顺序确认：

**① 终端有没有输出**
应出现中文启动日志：

```
unkernel · 浏览器中的 Linux
[  OK  ] 检查浏览器特性 (8 ms)
[  OK  ] 已下载 unkernel-smp.wasm, 4.0 MiB (444 ms)
[  OK  ] 内核编译完成 (10 ms)
[  OK  ] 找到基础 initramfs（1.5 MiB）
[  OK  ] 已分配内存 2048 MiB (270 ms)
[  OK  ] 已挂载 Debian 镜像（74.2 MiB, streamed）
[  OK  ] Linux 已启动 (442 ms)
[  OK  ] Debian 已启动 (412 ms)
```

> ⚠️ **如果在后台标签页截图看到终端是空白，不是故障** —— 浏览器暂停了后台页面的重绘。点一下标签页或换个窗口再截图就正常。

**② 是不是 4 核**
`F12` → Console → 输入：

```js
window.crossOriginIsolated
```

- 返回 **`true`** → 跨域隔离生效 → 4 核
- 返回 `false` → `_headers` 没生效（检查 `web/public/_headers` 是否被构建进输出）

启动摘要里也应该有 `启动耗时 x.xx s  4 核`。

**③ 中文是否完整**
`Ctrl + Shift + O` 打开启动器，应看到：终端 / 设置 / 系统 / 文档 / AI / 工具 / 运行时 / 服务器

---

## 6. 为什 4 核需要 `_headers`

多核依赖 `SharedArrayBuffer`。浏览器规定：页面必须 **跨域隔离** 才给这个能力，而跨域隔离要求服务器返回两个响应头：

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

本仓库已经放好了 `web/public/_headers`，构建后会被复制到 `dist/_headers`，Cloudflare Pages 会自动读取。

**GitHub Pages 不支持自定义响应头**，所以那边只能单核 —— 这是选 Cloudflare 而不是 GitHub Pages 的主要原因。

---

## 7. 已知限制：客户机联网（Wisp）

虚拟机能启动、能敲命令，但 **`apt install` 会失败**。

在客户机里测：

```
~ ⇒ getent hosts deb.debian.org
198.51.100.1    deb.debian.org
~ ⇒ wget http://deb.debian.org
WEB_FAIL
```

`198.51.100.1` 是 RFC 保留的 TEST-NET 地址，等于"黑洞"。

**原因**：浏览器不允许网页直接开 TCP 连接，unkernel 用一个叫 **Wisp** 的代理转发。官方那台代理只服务官方域名，第三方站点拿不到转发。

**要补上，需要自己跑一个 Wisp 代理**（Node 版 `@mercuryworkshop/wisp-js`，或在 Cloudflare Worker 里实现），然后把页面参数指向它：

```
https://你的域名/?wisp=wss://你的代理地址/
```

完整做法（VPS / 本机隧道 / Cloudflare Worker 三种）见 **[WISP.md](WISP.md)**。

---

## 8. 文档与代码分布

| 文件 | 内容 |
|---|---|
| `README.md` | 上游英文说明（顶部有中文横幅）|
| `README.zh-CN.md` | **中文使用说明 / 安装说明** |
| `LOCALIZATION.md` | 汉化改动说明（改了哪些文件、怎么加词条、怎么跟上游）|
| `DEPLOY.md` | 本文档：部署全过程与踩坑记录 |

汉化实现：`web/src/zh.ts`（词典）+ `web/src/zh-dom.ts`（DOM 运行时翻译）。

---

## 9. 许可

后端内核：GPL-2.0-or-later ｜ `web/` 与 SDK：MIT ｜ 本汉化：MIT

上游：<https://github.com/pithings/unkernel> ｜ 官方在线：<https://unkernel.dev/>
