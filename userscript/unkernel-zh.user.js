// ==UserScript==
// @name         unkernel 中文界面
// @name:en      unkernel Chinese UI
// @namespace    https://github.com/jcssws123456/unkernel-zh
// @version      1.0.0
// @description  把 unkernel.dev 的英文界面换成中文（未命中的字符串保持英文，不影响功能）
// @description:en Translate the unkernel.dev UI into Chinese; unmatched strings stay English.
// @author       jcssws123456
// @match        https://unkernel.dev/*
// @match        https://*.unkernel.dev/*
// @run-at       document-start
// @grant        none
// @license      MIT
// ==/UserScript==

(function () {
	"use strict";

	/* ---------- 词典（英文 → 中文）---------- */
	const DICT = {", Python's bleak). Only devices added here can be found.": ", Python 的 bleak）。只有这里添加过的设备才能被发现。", ", then a key": "，再按一个键", ", then a key.": "，再按一个键。", "A USB serial device (an ESP32, an Arduino) for the guest: Connect, pick it, then use its": "把 USB 串口设备（ESP32、Arduino）交给客户机：先连接、选中它，然后使用它的", "A new terminal tab with its own shell": "新开一个带独立 shell 的终端标签页", "A page script failed to load": "页面脚本加载失败", "A web server running in the guest (e.g.": "客户机里运行的 Web 服务（例如", "AI": "AI", "AI: Coding agents and local models": "AI：编码助手与本地模型", "ALSA capture; the browser asks for the microphone only when a program records": "ALSA 采集；只有在程序录音时浏览器才会请求麦克风", "About": "关于", "About: credits and the build (in Settings)": "关于：致谢与构建设息（在设置里）", "Adapter": "适配器", "Add device…": "添加设备…", "After 30 s": "30 秒后", "After 5 min": "5 分钟后", "Allocate memory": "分配内存", "Allocating memory": "正在分配内存", "Alpine": "Alpine", "Another terminal window, with a new terminal in it": "另一个终端窗口，其中新开一个终端", "Anywhere:": "任意位置：", "Applies at once.": "立即生效。", "Applies when you reboot.": "重启后生效。", "Apps": "应用", "Apps: the launcher (again closes it)": "应用：启动器（再按一次关闭）", "Ask before closing": "关闭前询问", "At once": "立即", "Aurora": "极光", "Auth key (optional)": "认证密钥（可选）", "Auto": "自动", "Auto (14 px)": "自动（14 px）", "Auto (2 GiB)": "自动（2 GiB）", "Black": "纯黑", "Bluetooth": "蓝牙", "Bluetooth: on": "蓝牙：已开启", "Blur": "模糊", "Booting": "正在启动", "Welcome to": "欢迎使用", "Booting the kernel": "正在引导内核", "Browser Bluetooth (BLE devices)": "浏览器蓝牙（BLE 设备）", "Browser: a web server in the guest (the last port, or 8000; in front, minimizes it)": "浏览器：客户机里的 Web 服务（最近一次端口或 8000；已在前面则最小化）", "Browsers": "浏览器", "Browsers: Web browsers in windows on the page": "浏览器：在页面窗口中运行的网页浏览器", "Built on": "构建于", "CPU": "CPU", "CPU use": "CPU 占用", "CPUs": "CPU", "CPUs (suggested)": "CPU 核数（推荐）", "Camera": "摄像头", "Cancel": "取消", "Checked browser features": "检查浏览器特性", "Checking": "检查中", "Checking the browser": "正在检查浏览器", "Choose file…": "选择文件…", "Clipboard unavailable here: select the text below and copy it": "此环境无法使用剪贴板：请选中下方文字自行复制", "Close": "关闭", "Close the current terminal tab (asks first)": "关闭当前终端标签页（会先询问）", "Close the window (focus goes back where it was)": "关闭窗口（焦点回到原处）", "Colours": "配色", "Compile kernel": "编译内核", "Compiled the kernel": "内核编译完成", "Compiling the kernel": "正在编译内核", "Connect…": "连接…", "Console": "控制台", "Control Center: Running": "控制中心：运行中", "Copy": "复制", "Copy diagnostics": "复制诊断信息", "Custom service UUIDs": "自定义服务 UUID", "Dark": "深色", "Data disk": "数据盘", "Debian": "Debian", "Default": "默认", "Delete": "删除", "Desktop": "桌面", "Diagnostics copied": "诊断信息已复制", "Diagnostics text": "诊断文本", "Dim": "暗色", "Disconnect": "断开", "Disk": "磁盘", "Disk I/O": "磁盘 I/O", "Disk size": "磁盘大小", "Disk size in GiB": "磁盘大小（GiB）", "Display": "显示", "Display and sound": "显示与声音", "Distro": "发行版", "Dock": "程序坞", "Docs": "文档", "Docs: unkernel's documentation: the SDK, the guest, the page": "文档：unkernel 的文档：SDK、客户机、页面", "Download /data as a .kwsparse.gz file": "把 /data 导出为 .kwsparse.gz 文件", "Download kernel + root file system": "下载内核与根文件系统", "Dusk": "黄昏", "Each CPU's use": "各核占用", "Edit": "编辑", "Ember": "余烬", "Empty: Tailscale's. For headscale, its URL.": "留空：使用 Tailscale；headscale 请填其 URL。", "Environment": "环境", "Errors": "错误", "Exit node": "出口节点", "Export": "导出", "Extra keys": "额外按键", "Feature checks": "特性检查", "First, last section": "首项、末项", "Font size": "字号", "Forest": "森林", "Forget": "忘记", "Found the base initramfs": "找到基础 initramfs", "GPU": "GPU", "Games": "游戏", "Games: Games on the guest's display and in windows": "游戏：运行在客户机显示器或窗口中的游戏", "Graphics": "图形", "Graphite": "石墨", "Grows when you reboot, never shrinks; space is used as /data fills": "重启时只增不减；随着 /data 使用而占用空间", "Guest GL": "客户机 GL", "Guest Vulkan": "客户机 Vulkan", "Guest memory": "客户机内存", "Guest memory in use": "已用客户机内存", "Guest web servers": "客户机 Web 服务", "Hide": "隐藏", "Hide the console after boot": "启动后隐藏控制台", "Host name": "主机名", "Import…": "导入…", "In Settings and System": "在设置与系统里", "JIT compiler": "JIT 编译器", "Keep": "保留", "Keep this photo as the wallpaper": "将此照片设为壁纸", "Kernel boot": "内核引导", "Kernel command line": "内核命令行", "Kernel log": "内核日志", "Keyboard": "键盘", "Launcher": "启动器", "Light": "浅色", "Linux": "Linux", "Linux: The system itself: processes, files, FUSE, an Ubuntu chroot, Docker, Kubernetes": "Linux：系统本身：进程、文件、FUSE、Ubuntu chroot、Docker、Kubernetes", "Loading": "加载中", "Login server": "登录服务器", "Login server key": "登录服务器密钥", "Machine": "机器", "Made with": "用", "Maximize": "最大化", "Maximize the window (a half: its top quarter; a bottom quarter: its half)": "最大化窗口（半个窗口：其上方四分之一；下四分之一：其一半）", "Media": "媒体", "Media: VLC, mpv, FilmCraft, internet radio and speech": "媒体：VLC、mpv、FilmCraft、网络电台与语音", "Memories": "内存", "Memory": "内存", "Menu bar": "菜单栏", "Menus": "菜单", "Microphone": "麦克风", "Midnight": "午夜", "Minimize": "最小化", "More options: host name, exit node": "更多选项：主机名、出口节点", "More photos": "更多照片", "More than one boots the SMP kernel, each CPU in a Web Worker (as with Worker thread); a suspended session resumes on as many.": "大于 1 时会启用 SMP 内核，每个 CPU 跑在独立的 Web Worker 里（与「Worker 线程」同理）；恢复已挂起的会话时也会按这个数量。", "Move between the list and the controls": "在列表与控件之间移动", "Network": "网络", "Network traffic": "网络流量", "New Terminal window": "新建终端窗口", "New Terminal window, with a new terminal in it": "新建终端窗口，并在其中新开一个终端", "New terminal tab (1 to 9: its own shell) in the current Terminal window": "在当前终端窗口中新建标签页（1~9 各带独立 shell）", "New terminal tab (Ctrl-A n); right click or hold: new window (Ctrl-A N)": "新建终端标签页（Ctrl-A n）；右键或长按：新建窗口（Ctrl-A N）", "Next": "下一个", "No data disk: off (?data=0).": "无数据盘：已关闭（?data=0）。", "None (base shell)": "无（基础 shell）", "None (internet through Wisp)": "无（通过 Wisp 联网）", "OK": "确定", "Off": "关闭", "Off (default)": "关闭（默认）", "Off (no Bluetooth in the guest)": "关闭（客户机内无蓝牙）", "On": "开启", "Options apply when you reboot": "选项在重启后生效", "Options apply when you reboot. ": "选项在重启后生效。", "Overview": "概览", "Paste": "粘贴", "Photo": "照片", "Photos": "照片", "Photos come from": "照片来源", "Pick a Bluetooth device for the guest": "为客户机选择蓝牙设备", "Pick a USB device for the guest": "为客户机选择一个 USB 设备", "Pick a serial device for the guest": "为客户机选择一个串口设备", "Port": "端口", "Preview": "预览", "Previous, next section (on the section list)": "上一节、下一节（在分区列表上）", "Processes": "进程", "Random photo, a new one each load": "随机照片，每次加载更换", "Reboot": "重启", "Reboot (asks first)": "重启（会先询问）", "Reboot and join": "重启并加入", "Reboot with the plain image as the root (kw.root=initramfs), to repair an overlay root": "用原始镜像作为根启动（kw.root=initramfs），用于修复损坏的 overlay 根", "Replace /data with an exported file": "用导出的文件替换 /data", "Reset": "重置", "Resources widget": "资源小组件", "Restore the window's own size (a half: its bottom quarter; a top quarter: its half)": "恢复窗口自身大小（半个窗口：其下方四分之一；上四分之一：其一半）", "Resume": "恢复", "Resuming": "正在恢复", "Running": "运行中", "Runtimes": "运行时", "Runtimes: Language runtimes with their REPLs": "运行时：各语言运行时及其 REPL", "Safe mode": "安全模式", "Save the running system in this browser and stop it; Resume, or the next load, resumes it": "把运行中的系统保存在此浏览器中并停止；点「恢复」或下次加载时恢复", "Saving the running system when the tab is hidden or closed.": "当标签页隐藏或关闭时保存运行中的系统。", "Search": "搜索", "Search the apps": "搜索应用", "See-through window": "窗口透明", "Send": "发送", "Serial ports": "串口", "Serial ports: no device connected": "串口：未连接设备", "Servers": "服务器", "Servers: Web servers and databases, the web ones shown in the Browser": "服务器：Web 服务与数据库，网页类会在浏览器中显示", "Session": "会话", "Settings": "设置", "Settings sections": "设置分区", "Settings, Keyboard: this list": "设置 → 键盘：本列表", "Settings, Storage: the data disk": "设置 → 存储：数据盘", "Settings: the machine, distro, storage, network, display, session": "设置：机器、发行版、存储、网络、显示、会话", "Shortcuts work anywhere:": "快捷键在任意位置可用：", "Show": "显示", "Show all kernel messages": "显示全部内核消息", "Show resources": "显示资源", "Site storage": "站点存储", "Site storage: data disk 0 B, other site data 6.9 MiB": "站点存储：数据盘 0 B，其他站点数据 6.9 MiB", "Snap the window to the left half (from a right quarter, the left one)": "把窗口贴到左半屏（从右侧四分之一出发则贴左四分之一）", "Snap the window to the right half (from a left quarter, the right one)": "把窗口贴到右半屏（从左侧四分之一出发则贴右四分之一）", "Sound": "声音", "Start /data again from an empty file system": "用一个空文件系统重新开始 /data", "Start user space": "启动用户空间", "Started Alpine": "Alpine 已启动", "Started Debian": "Debian 已启动", "Started Linux": "Linux 已启动", "Starting Linux": "正在启动 Linux", "Status": "状态", "Storage": "存储", "Suspend": "挂起", "Suspend in the background": "后台挂起", "Suspend: save the system in this browser and stop (Resume, or the next load, resumes it)": "挂起：把系统保存在此浏览器中并停止（点「恢复」或下次加载时恢复）", "Switch between the Wayland apps' windows and the other windows": "在 Wayland 应用窗口与其他窗口之间切换", "System": "系统", "System sections": "系统分区", "System, Environment: browser, memory, storage, JIT": "系统 → 环境：浏览器、内存、存储、JIT", "System, Errors": "系统 → 错误", "System, Kernel log": "系统 → 内核日志", "System: The state, the boot, the environment, the kernel log and errors": "系统：状态、启动、环境、内核日志与错误", "System: the state, the boot, the environment": "系统：状态、启动、环境", "Tailscale": "Tailscale", "Terminal": "终端", "Terminal 0: the console": "终端 0：控制台", "Terminal: A new terminal tab with its own shell": "终端：新开一个带独立 shell 的终端标签页", "Terminals": "终端", "Terminals 1 to 9: tabs of the Terminal windows, each its own shell (": "终端 1~9：各终端窗口的标签页，每个都有自己的 shell（", "The browser keeps this site's data under storage pressure (navigator.storage.persisted())": "浏览器在存储紧张时仍保留本站数据（navigator.storage.persisted()）", "The console, terminal 0": "控制台，终端 0", "The data disk: /data and your changes to the root, kept in this browser.": "数据盘：/data 以及对根文件系统的改动，保存在此浏览器中。", "The display: bring its window to the front, or minimize it": "显示器：把它的窗口提到前面，或最小化", "The guest's Bluetooth adapter, and the devices it can find. Applied at once.": "客户机的蓝牙适配器，以及它能发现的设备。立即生效。", "The guest's internet, and its web servers in a browser window.": "客户机的网络，以及它运行在浏览器窗口中的 Web 服务。", "The root file system the guest boots. Applied when you reboot.": "客户机启动所用的根文件系统。重启后生效。", "The stages, the environment, the errors and the last 300 log lines, as text.": "各阶段、环境、错误以及最近 300 行日志（纯文本）。", "The theme, the wallpaper and the console after boot. Applied at once.": "主题、壁纸与启动后是否显示控制台。立即生效。", "The virtual machine and the kernel. Applied when you reboot.": "虚拟机与内核。重启后生效。", "Theme": "主题", "This browser's USB devices on the guest's USB ports. Applied at once.": "把此浏览器的 USB 设备接到客户机的 USB 口。立即生效。", "This browser's serial devices as the guest's /dev/ttyACM ports. Applied at once.": "把此浏览器的串口设备作为客户机的 /dev/ttyACM 端口。立即生效。", "Through": "经由", "Tools": "工具", "Tools: Git, editors, tmux, compilers, microcontroller boards and Bluetooth": "工具：Git、编辑器、tmux、编译器、单片机开发板与蓝牙", "Transfers": "传输", "Type a name or 100.x address…": "输入名称或 100.x 地址…", "USB devices": "USB 设备", "USB devices: none connected": "USB 设备：未连接", "Untouched for": "空闲超过", "V4L2 /dev/video0; the browser asks for the camera only when a program streams": "V4L2 /dev/video0；只有在程序推流时浏览器才会请求摄像头", "Verbose boot": "详细启动", "Vulkan": "Vulkan", "Vulkan 1.0 in the guest on this browser's WebGPU (kwvk); loaded on first use": "客户机内的 Vulkan 1.0 走此浏览器的 WebGPU（kwvk）；首次使用时加载", "Wallpaper": "壁纸", "What this browser offers the kernel.": "此浏览器提供给内核的能力。", "Windows and system": "窗口与系统", "Wisp": "Wisp", "Wisp server, which sees the guest's connections.": "Wisp 服务器，能看到客户机的连接。", "Wisp servers (comma-separated)": "Wisp 服务器（逗号分隔）", "Wisp, custom servers": "Wisp，自定义服务器", "With text selected, Ctrl-C copies instead of sending ^C; Ctrl-Shift-C always copies.": "选中文字时 Ctrl-C 是复制而非发送 ^C；Ctrl-Shift-C 始终复制。", "Worker thread": "Worker 线程", "always on with several CPUs": "多个 CPU 时始终启用", "applies at once": "立即生效", "applies when the node starts": "节点启动时生效", "auto": "自动", "boot without your changes: the plain image as the root": "不加载你的改动：用原始镜像作为根", "by": "作者", "full credits": "完整致谢", "headscale answers the page's request for it without CORS: give its": "headscale 对页面的请求不回 CORS，请填它的", "hot guest code to WebAssembly": "把热点客户机代码编译成 WebAssembly", "licenses": "许可证", "love": "爱心", "opens one; its tab closes when its shell exits)": "会打开一个；shell 退出时标签页自动关闭）", "other site data: 6.9 MiB": "其他站点数据：6.9 MiB", "show all kernel messages": "显示全部内核消息", "site data": "站点数据", "sponsored by": "赞助方", "suggested": "推荐", "the desktop shows through, blurred": "桌面透过窗口显示（模糊）", "while a system you used runs": "当有使用过的系统在运行时", "↑↓ open · arrows select · esc close": "↑↓ 打开 · 方向键选择 · esc 关闭", "↵ open · arrows select · esc": "↵ 打开 · 方向键选择 · esc 关闭", "A read-only image under the root overlay; its changes are kept per distro on the data disk. Default debian.": "根文件系统是一个只读镜像，叠在根 overlay 之下；改动按发行版分别保存在数据盘上。默认 Debian。", "None: the guest's internet goes through Wisp. The tailnet's devices are listed here once this device is connected to it.": "无：客户机通过 Wisp 上网。等这台设备加入 tailnet 后，网内设备会列在这里。", "The guest restarts with Tailscale on (unsaved state in the guest is lost); then, without an auth key, log in with the link shown here.": "客户机会在开启 Tailscale 的情况下重启（客户机内未保存的状态会丢失）；若没有认证密钥，请用这里显示的链接登录。", "Without one you log in with a link. Kept in this browser only, for the next login at this server, then forgotten; never in the URL.": "不填则用链接登录。只保存在此浏览器中，供下次登录该服务器使用，之后即遗忘；绝不会出现在 URL 里。", "The browser limits how much this site may store, so the data disk can be at most 10 GiB here: the quota less the site's other data.": "浏览器限制了本站可用的存储上限，所以这里的数据盘最多 10 GiB：即配额减去本站其他数据占用的部分。", "The guest's devices (applied when you reboot), and the terminal's font and colours (at once).": "客户机的设备（重启后生效），以及终端的字体与配色（立即生效）。", "guest Mesa on this browser's WebGL2 (virgl), through /dev/dri (virtio-gpu); loaded on first use": "客户机里的 Mesa 通过 /dev/dri（virtio-gpu）走本浏览器的 WebGL2（virgl）；首次使用时加载", "On phones, pinch the terminal to change the font size; the extra keys show above the on-screen keyboard.": "手机上双指缩放终端可调整字号；额外按键显示在屏幕键盘上方。", "Saved in this browser (OPFS)": "保存在此浏览器（OPFS）", "best effort": "尽力而为", "disk size": "磁盘大小", "data disk": "数据盘", "other site data": "其他站点数据", "free": "可用", "A BLE device (a sensor, a heart rate strap, a micro:bit, a board's BLE UART) for the guest, through this browser's Bluetooth: Add device…, pick it, then scan and connect in the guest (": "把蓝牙设备（传感器、心率带、micro:bit、开发板的 BLE UART）通过本浏览器的蓝牙交给客户机：点「添加设备…」选中它，再在客户机里扫描并连接（", "A USB device for the guest (a phone for adb or fastboot, a board in DFU mode, a debug probe, an FTDI, CP210x or CH340 adapter, an SDR): Connect, pick it, and the guest sees it as its own (": "把 USB 设备交给客户机（adb/fastboot 的手机、DFU 模式开发板、调试探针、FTDI/CP210x/CH340 转串口、SDR）：点「连接」选中它，客户机就像访问自己的设备一样访问它（", "for serial adapters). Keyboards, drives, cameras and sound devices stay with the browser. Devices allowed here before come back at the next boot.": "（用于串口适配器）。键盘、硬盘、摄像头和声音设备仍留在浏览器这边。之前允许过的设备会在下次启动时自动回来。", ": Linux compiled to WebAssembly, running unmodified aarch64 user space in your browser tab.": "：编译成 WebAssembly 的 Linux，在你的浏览器标签页里运行未经修改的 aarch64 用户空间。", "s once the system runs, the console goes into its Dock tile. Not on phones, in safe mode or after a resume.": "系统运行后，控制台会收进程序坞图标。手机上、安全模式以及恢复会话后不会这样。", "), in a window over the terminal or a tab of its own while this page stays open.": "），在终端上方以窗口打开，或在此页面保持打开时独立成标签页。", ", esptool, arduino-cli). Ports allowed here before come back at the next boot.": "，esptool，arduino-cli）。之前允许过的端口会在下次启动时自动回来。", ", which this page contacts on every load; Default and the presets make no request.": "，此页面每次加载都会访问它；选「默认」或预设则不会发起请求。", "Ales Krivec": "（摄影：Ales Krivec）"};
	const TERM = {"Checked browser features": "检查浏览器特性", "Downloaded the kernel": "内核已下载", "Downloaded": "已下载", "Compiled the kernel": "内核编译完成", "Found the base initramfs": "找到基础 initramfs", "Allocated": "已分配内存", " of memory": "", "Attached the Debian image": "已挂载 Debian 镜像", "Attached the Alpine image": "已挂载 Alpine 镜像", "Attached the data disk": "已挂载数据盘", "Starting Linux": "正在启动 Linux", "Started Linux": "Linux 已启动", "Started Debian": "Debian 已启动", "Started Alpine": "Alpine 已启动", "Booted in": "启动耗时", "Linux on WebAssembly": "浏览器中的 Linux", "Source": "源码", "Apps": "应用", "press": "按", "on ": "· ", "CPUs": "核", "Resuming": "正在恢复", "Checking the browser": "正在检查浏览器", "Loading": "加载中", "Booting": "正在启动", "Welcome to": "欢迎使用"};
	const RULES = [
	[/^Photo by (.+)$/, "摄影：$1"],
	[/^Photo by (.+) on Unsplash\.?$/, "摄影：$1（Unsplash）"],
	[/^on Unsplash\.?$/, "（Unsplash）"],
	[/^Terminal (\d+) \(not open\)$/, "终端 $1（未打开）"],
	[/^Terminal (\d+)$/, "终端 $1"],
	[/^(\d+) CPUs \(suggested\)$/, "$1 核（推荐）"],
	[/^CPU (<?[\d.]+%) · load ([\d.]+) · (\d+) CPUs$/, "CPU $1 · 负载 $2 · $3 核"],
	[/^Memory (\d+) of (\d+) MiB in use \((\d+)%\)$/, "内存已用 $1 / $2 MiB（$3%）"],
	[/^([\d.]+ MiB) used of ([\d.]+ GiB)$/, "已用 $1 / $2"],
	[/^([\d.]+ MiB) used of ([\d.]+ MiB)$/, "已用 $1 / $2"],
	[/^Network ↓ (.+) · ↑ (.+)$/, "网络 ↓ $1 · ↑ $2"],
	[/^Site storage: data disk (.+), other site data (.+)$/, "站点存储：数据盘 $1，其他站点数据 $2"],
	[/^other site data: (.+)$/, "其他站点数据：$1"],
	[/^hci0: Browser Bluetooth \((.+)\), powered off\.$/, "hci0：浏览器蓝牙（$1），已关闭。"],
	[/^Welcome to (.+)$/, "欢迎使用 $1"],
	[/^Downloaded (.+)$/, "已下载 $1"],
	[/^Found the base initramfs \((.+)\)$/, "找到基础 initramfs（$1）"],
	[/^Allocated (.+) of memory$/, "已分配内存 $1"],
	[/^Attaching (.+)$/, "正在挂载 $1"],
	[/^Attached the (.+) image \((.+)\)$/, "已挂载 $1 镜像（$2）"],
	[/^Attached the data disk (.+)$/, "已挂载数据盘 $1"],
	[/^Started (.+)$/, "$1 已启动"],
	[/^on (\d+) CPUs$/, "$1 核"],
	[/^in a Web Worker$/, "运行于 Web Worker"],
	[/^press (.+)$/, "按 $1"],
	[/^Resuming$/, "正在恢复"]
];

	const TABLE = new Map(Object.entries(DICT));
	const TERM_KEYS = Object.keys(TERM).sort((a, b) => b.length - a.length);

	/* ---------- 翻译 ---------- */
	function zh(s) {
		if (!s) return s;
		const t = s.trim();
		const direct = TABLE.get(t);
		if (direct !== undefined) return s.replace(t, direct);
		for (const [re, rep] of RULES) {
			const m = t.match(re);
			if (m) return s.replace(t, rep.replace(/\$(\d)/g, (_, i) => m[Number(i)] ?? ""));
		}
		return s;
	}

	// 终端区：只做片段替换，保留 [  OK  ] 之类的等宽标记
	function zhTerm(s) {
		let out = s;
		for (const en of TERM_KEYS) {
			if (out.indexOf(en) !== -1) out = out.split(en).join(TERM[en]);
		}
		return out;
	}

	const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "CODE", "PRE", "NOSCRIPT"]);
	const TERM_CLASS = ["wterm", "term-stack", "term-row", "term-grid", "term-tab"];
	const ATTRS = ["title", "aria-label", "placeholder", "alt"];

	function inTerminal(el) {
		for (let n = el; n && n.classList; n = n.parentElement) {
			for (const c of TERM_CLASS) if (n.classList.contains(c)) return true;
		}
		return false;
	}

	function fixAttrs(el) {
		for (const a of ATTRS) {
			const v = el.getAttribute && el.getAttribute(a);
			if (!v) continue;
			const out = zh(v.trim());
			if (out !== v.trim()) el.setAttribute(a, out);
		}
	}

	function fixText(node) {
		const v = node.nodeValue;
		if (!v) return;
		const t = v.trim();
		if (t.length < 2 || t.length > 300) return;
		const parent = node.parentElement;
		const out = parent && inTerminal(parent) ? zhTerm(t) : zh(t);
		if (out !== t) node.nodeValue = v.replace(t, out);
	}

	function walk(node) {
		if (node.nodeType === Node.TEXT_NODE) return fixText(node);
		if (node.nodeType !== Node.ELEMENT_NODE) return;
		const el = node;
		if (SKIP_TAGS.has(el.tagName)) return;
		fixAttrs(el);
		for (let c = el.firstChild; c; c = c.nextSibling) walk(c);
	}

	function start() {
		if (document.body) walk(document.body);
		const mo = new MutationObserver((records) => {
			for (const r of records) {
				if (r.type === "characterData") {
					if (r.target && r.target.parentElement &&
						!SKIP_TAGS.has(r.target.parentElement.tagName)) fixText(r.target);
					continue;
				}
				if (r.type === "attributes") {
					if (r.target) fixAttrs(r.target);
					continue;
				}
				for (const n of r.addedNodes) walk(n);
			}
		});
		mo.observe(document.documentElement, {
			childList: true, subtree: true, characterData: true,
			attributes: true, attributeFilter: ATTRS,
		});
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", start, { once: true });
	} else {
		start();
	}
})();
