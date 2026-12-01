# unkernel 中文版 · 使用说明

> 这是 [pithings/unkernel](https://github.com/pithings/unkernel) 的中文界面版本。
> 内核完全没改，只把网页界面的英文换成了中文。

---

## 这是什么

一个**跑在浏览器里的真 Linux**。打开网页，几秒后你就有一台带终端的 Debian，可以装软件、跑命令，不用装任何东西。

和虚拟机的区别：

| | 这个项目 | 传统虚拟机（VMware/VirtualBox）|
|---|---|---|
| 要装软件吗 | 不用 | 要装，20GB 起 |
| 开机多久 | 3 秒左右 | 30 秒~1 分钟 |
| 占硬盘吗 | 不占（存在浏览器里）| 占 20~50 GB |
| 能发给别人吗 | 发个链接就行 | 不行 |

---

## 三种用法，挑一种

### 用法一：在线直接用（最简单，不用装任何东西）

浏览器打开部署地址（部署完成后补充在这里）。

> 要求：Chrome / Edge **137 以上**、Firefox **153 以上**、Safari **27 以上**。
> 版本太老会提示缺少 JSPI 特性，升级浏览器即可。

### 用法二：在自己电脑上跑（功能最全，4 核）

见下面「安装说明」。

### 用法三：在终端里用（不用打开浏览器）

前提：装了 Node.js 18 以上。

```bash
npx unkernel                 # 启动 Alpine（首次下载约 4MB）
npx unkernel --distro debian  # 启动 Debian 13（约 57MB，只下一次）
npx unkernel --help           # 看全部参数
```

退出：`Ctrl + ]`

常用参数：

| 参数 | 作用 |
|---|---|
| `--data my-data.img` | 更改保存在这个文件里，下次还在 |
| `--mount .:/work` | 把当前目录挂到客户机的 `/work` |
| `--forward 8000:80` | 把客户机的 80 端口映射到本机 8000 |
| `--mem 1024` | 给 1GB 内存 |
| `--no-net` | 不要网络 |

---

## 安装说明（Windows）

### 第 1 步：装 Node.js

1. 打开 <https://nodejs.org/>，下载 **LTS** 版本（`.msi`）
2. 一路下一步安装
3. 装完**新开**一个命令提示符窗口，输入：

```bat
node -v
```

能看到版本号（如 `v24.18.0`）就成功了。

### 第 2 步：装 pnpm（包管理器）

```bat
npm install -g pnpm
```

验证：

```bat
pnpm -v
```

### 第 3 步：下载本仓库

```bat
cd /d D:\
git clone https://github.com/jcssws123456/unkernel-zh.git
cd unkernel-zh\web
```

没有 git 的话，直接在网页上点 `Code → Download ZIP`，解压到 `D:\unkernel-zh`，然后：

```bat
cd /d D:\unkernel-zh\web
```

### 第 4 步：装依赖并构建

```bat
pnpm install
set KW_KERNEL_RELEASE=v0.3.0-261130-3ef745b
pnpm build
```

> **为什么要带 `KW_KERNEL_RELEASE`**：构建需要从 GitHub Releases 读取内核信息。
> 国内直连 `github.com` 常常超时，指定版本号后会改走 `api.github.com`，稳定得多。
> 构建大约 1 分钟。内核文件（4MB）和 Debian 镜像（74MB）**不会**打进产物，是打开页面时才下载的。

### 第 5 步：启动

```bat
set PORT=3000
node .output\server\index.mjs
```

看到这行就成功了：

```
➜ Listening on: http://localhost:3000/
```

浏览器打开 **<http://127.0.0.1:3000/>**

停止：在那个窗口按 `Ctrl + C`，或直接关窗口。

### 做成双击启动（推荐）

新建文本文件，粘贴下面内容，改名成 `启动unkernel中文版.bat`：

```bat
@echo off
chcp 65001 >nul
cd /d "%~dp0web"
set PORT=3000
start "" http://127.0.0.1:3000/
node .output\server\index.mjs
```

放在 `unkernel-zh` 目录下，以后双击它就行。

---

## 第一次打开会看到什么

```
[  OK  ] 检查浏览器特性 (8 ms)
[  OK  ] 已下载 unkernel-smp.wasm, 4.0 MiB (35 ms)
[  OK  ] 内核编译完成 (8 ms)
[  OK  ] 找到基础 initramfs（1.5 MiB）
[  OK  ] 已分配内存 2048 MiB (108 ms)
[  OK  ] 已挂载 Debian 镜像（74.2 MiB, streamed）
[  OK  ] Linux 已启动 (63 ms)
[  OK  ] Debian 已启动 (189 ms)

           启动耗时 3.10 s  4 核
           源码  github.com/pithings/unkernel
           应用  按 Ctrl-Shift-O
```

> 中间那行内核日志（`Starting Linux rcu: ...`）保持英文是**故意的** —— 那是 Linux 内核自己打印的，翻译反而看不懂。

**常用快捷键**

| 快捷键 | 作用 |
|---|---|
| `Ctrl + Shift + O` | 打开应用启动器（终端、设置、系统、AI、工具…）|
| `Ctrl + A` 然后按 `n` | 新开一个终端标签页 |
| `Ctrl + A` 然后按 `0` | 回到控制台（终端 0）|
| `Ctrl + A` 然后按 `?` | 看所有快捷键 |

---

## 常见问题

**Q：页面白屏 / 一直转圈？**

- 浏览器版本太老 → 升级到 Chrome/Edge 137+
- 首次打开要下载 4MB 内核 + 74MB 镜像，网慢就多等一会儿

**Q：`'node' 不是内部或外部命令`？**

Node.js 没装好，或装了没重开窗口。重装 Node LTS，然后**新开**命令提示符。

**Q：`Error: listen EADDRINUSE`？**

3000 端口被占用（可能已经开着一个了）。先试 <http://127.0.0.1:3000/>；不行就换端口：

```bat
set PORT=3001
node .output\server\index.mjs
```

**Q：装软件很慢 / 联网失败？**

浏览器不允许网页直接开网络连接，所以客户机联网要经过一个叫 **Wisp** 的代理。
官方站用自己的代理，只认官方域名。**自己部署的站点默认没有网络**，除非另外搭一个 Wisp 代理。

**Q：为什么只有 1 核，不是 4 核？**

多核需要页面「跨域隔离」，也就是服务器必须返回两个响应头：

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

本项目自带这两个头（`node .output/server` 启动时自动有）。但 **GitHub Pages 这类平台不允许自定义响应头** → 只能跑单核。
用 Cloudflare Pages / Netlify（支持 `_headers` 文件）或自己的服务器就没问题。

**Q：数据存在哪？换电脑还在吗？**

存在**你自己浏览器的存储里**（IndexedDB）。换浏览器、清缓存、换电脑 → 数据就没了。
想要能带走的：在设置里导出 `/data`。

**Q：能装 Docker / Kubernetes 吗？**

内核支持 cgroups、namespaces、overlayfs、TUN，可以跑。但速度不快，只建议学习用。

---

## 汉化说明

### 改了什么

| 文件 | 作用 |
|---|---|
| `web/src/zh.ts` | 词典：301 条英文→中文 + 24 条带变量的规则 |
| `web/src/zh-dom.ts` | 在页面上做替换（自动覆盖所有面板、菜单、提示）|
| `web/src/main.tsx` | 挂载上面的翻译器（+3 行）|
| `web/src/boot.ts`、`web/src/ui.ts` | 终端启动输出与阶段名走中文 |
| `web/scripts/kernel.ts` | 构建时改从 `api.github.com` 取内核信息（国内 `github.com` 连不上）|

**内核本体一行未改。** 汉化只影响界面文字。

### 想加词条 / 改翻译

只改 `web/src/zh.ts` 的 `DICT`，然后重新 `pnpm build` 即可：

```ts
const DICT: Record<string, string> = {
	"Worker thread": "Worker 线程",
	"JIT compiler": "JIT 编译器",
	// 加在这里：左边英文原文，右边中文
};
```

没加进去的字符串会**原样显示英文**，所以不会因为漏翻就出错。

### 想跟进上游更新

```bash
git remote add upstream https://github.com/pithings/unkernel.git
git fetch upstream
git rebase upstream/main
```

因为汉化只是「新增 2 个文件 + 改 4 处」，rebase 一般不会冲突。

---

## 已知残留（还没翻的）

- JSX 把一句话拆成多段时，会留下英文碎片（例如 `/data, saved in this browser`）
- `/dev/...` 路径、命令行示例、版本号、哈希值 —— **故意不翻**
- 各应用**内部**（Neovim、VLC 等）是客户机里的真实软件，不在汉化范围
- 照片版权「摄影：X」里的人名保留原文

---

## 许可

- 内核与补丁：**GPL-2.0-or-later**
- `web/` 与 SDK：**MIT**
- 本汉化：MIT（可自由合并、分发，请保留上游版权声明）

上游项目：<https://github.com/pithings/unkernel> · 官方在线版：<https://unkernel.dev/>
