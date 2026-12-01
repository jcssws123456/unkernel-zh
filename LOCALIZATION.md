# unkernel 中文汉化（非官方）

基于 [pithings/unkernel](https://github.com/pithings/unkernel) `v0.3.0-261130-3ef745b`（main 分支 2026-12-01 快照）。
内核本体（GPL-2.0）未改动一行，只汉化 `web/` 这个前端页面（MIT）。

---

## 一、改了哪些文件（共 6 个）

| 文件 | 作用 | 改动量 |
|---|---|---|
| `web/src/zh.ts` | **新增**：词典。301 条英文→中文映射 + 24 条带变量的正则规则 | 新文件 ~340 行 |
| `web/src/zh-dom.ts` | **新增**：DOM 运行时翻译器（MutationObserver），统一替换界面文字与 `title/placeholder/alt` | 新文件 ~90 行 |
| `web/src/main.tsx` | 挂载翻译器：`installZhDom()` | +3 行 |
| `web/src/boot.ts` | 终端启动输出走 `zh()`：`status()`、`okLine()`、标题、启动摘要、提示行 | 改 6 处 |
| `web/src/ui.ts` | 启动阶段名称（`STAGES`）改中文 | 改 1 处 |
| `web/scripts/kernel.ts` | **构建适配**：release 资源改从 `api.github.com` 下载（国内 `github.com` 直连超时） | 改 2 处 |

### 为什么用 DOM 翻译而不是逐文件改

上游把文案硬编码在 182 个 `.ts/.tsx` 里（没有 i18n 层），逐文件改会把手彻底插进上游代码，以后无法跟进更新。
DOM 层只依赖词典，**未命中的字符串原样显示英文**，因此：

- 上游明天改了代码 → 汉化不会崩，只是新句子不翻译
- 想加词 → 只改 `zh.ts` 一行
- 想撤掉 → 删掉 `main.tsx` 里那 3 行即可

### 两个必须注意的实现细节（踩过的坑）

1. **终端内容必须排除**。`boot.ts` 已经自己调 `zh()` 了，DOM 层若再处理，会把启动标记 `[  OK  ]` 误译成 `[  确定  ]`，还会破坏等宽对齐。`zh-dom.ts` 里 `SKIP_CLASS = ["wterm","term-stack","term-row","term-grid","term-tab"]` 就是干这个的。
2. **`MutationObserver` 的 `characterData` 回调会绕过祖先检查**，必须用 `inSkipped(node)` 手工向上遍历，否则终端照样被改。

---

## 二、怎么重新构建

```bash
cd web
pnpm install
KW_KERNEL_RELEASE=v0.3.0-261130-3ef745b pnpm build
```

产物在 `web/.output/public`（静态站，约 5 MB）和 `web/.output/server`（Nitro 服务端）。

启动本地预览：

```bash
cd web && PORT=3000 node .output/server/index.mjs
# 打开 http://127.0.0.1:3000/
```

> **为什么要带 `KW_KERNEL_RELEASE`**：构建要从 GitHub Releases 取 `page.json`。
> 国内 `github.com` 直连超时（`ConnectTimeoutError`），带了版本号 + 打过的 `kernel.ts` 补丁就能走 `api.github.com` 拿到资产。
> 内核 wasm 和发行版镜像本身**不进构建产物**，页面运行时才从 `mirror.unkernel.dev` 拉。

---

## 三、汉化覆盖情况

| 区域 | 状态 |
|---|---|
| 终端启动过程（阶段、耗时、挂载、启动完成） | ✅ 全中文，内核日志保持英文（有意为之） |
| 应用启动器（终端/设置/系统/文档/AI/工具/运行时/服务器/游戏/媒体/浏览器） | ✅ |
| 设置面板 10 个分页（机器/发行版/存储/网络/显示与声音/串口/蓝牙/USB/桌面/会话） | ✅ 标题、说明、按钮全中 |
| 程序坞、窗口按钮、右键菜单、tooltip | ✅ |
| 系统/概览面板（CPU、内存、磁盘 I/O、网络流量、进程） | ✅ |
| 快捷键面板 | ✅ 说明文字中文，按键名（Ctrl-A、Tab）保留 |
| 关于/致谢 | 部分（人名、项目名保留原文） |
| 各应用内部（如 Neovim、VLC） | ❌ 那是客户机里的真实软件，不在本次范围 |

### 已知残留

- **被拆成多个元素的句子**会留下英文片段（如 `/data, saved in this browser`），因为原文一个句子被 JSX 切成几段，词典只能按段命中。
- 宿主机的 `/dev/...` 路径、命令行示例、版本号、哈希值：**故意不翻**。
- 照片版权「Photo by X」按规则翻成「摄影：X」，人名保留。

---

## 四、许可

- 上游内核与补丁：GPL-2.0-or-later
- `web/`（页面与 SDK）：MIT
- 本汉化：同样按 MIT 发布，可自由合并、二次分发；请保留上游版权声明。
