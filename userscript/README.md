# 油猴脚本：给官方 unkernel.dev 加中文界面

官方站 `unkernel.dev` 功能最全（4 核 + 客户机联网），但没有中文。
这个脚本在**你自己的浏览器里**把界面换成中文，不修改官方任何代码、不需要服务器。

## 安装

1. 浏览器装 [Tampermonkey](https://www.tampermonkey.net/)（油猴）或 Violentmonkey
2. 打开本目录的 `unkernel-zh.user.js`，点 **Raw**，油猴会弹出安装页 → 点「安装」
3. 打开 <https://unkernel.dev/>，界面就是中文了

## 覆盖范围

- 终端启动日志（`[  OK  ] 检查浏览器特性` 这种，保留 `[  OK  ]` 标记的等宽对齐）
- 应用启动器、程序坞、窗口标题栏
- 设置面板全部分页（机器 / 发行版 / 存储 / 网络 / 显示与声音 / 串口 / 蓝牙 / USB / 桌面 / 会话 / 键盘 / 关于）
- 各种按钮、提示、tooltip

## 不翻译的

- `/dev/...` 路径、命令行示例、版本号、commit hash、人名与项目名
- 客户机内部软件（Neovim、VLC 等）的输出 —— 那是真实 Linux 软件的界面
- 没收录的句子：**保持英文**，不影响任何功能

## 想加词条

编辑 `unkernel-zh.user.js` 里的 `DICT`（精确匹配）或 `RULES`（带变量的正则），保存后油猴自动生效，不用重装。

```js
const DICT = {
  "Worker thread": "Worker 线程",
  // 左边英文原文，右边中文
};
```

词典与仓库里 `web/src/zh.ts` 同源。
