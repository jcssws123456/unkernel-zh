# 让客户机联网（Wisp 代理）

默认部署的版本，虚拟机能启动、能敲命令，但 **`apt install` 会失败**。
这份文档说明原因，以及三种补上的办法。

---

## 为什么需要 Wisp

浏览器**不允许网页直接开 TCP 连接**（安全限制）。所以 unkernel 在客户机里跑的是真 Linux 网络栈，但要出网必须经过一个中间人：

```
客户机里的程序  →  unkernel 的网络层  →  WebSocket  →  Wisp 服务端  →  真实互联网
                                    （浏览器唯一允许的通道）
```

官方站 `unkernel.dev` 用的是自己的 Wisp 服务端，并且**只服务官方域名**。
所以你部署到自己的域名上，官方那台不会替你转发 —— 这就是"没网"的原因。

**验证方法**（在客户机终端里）：

```
~ ⇒ getent hosts deb.debian.org
198.51.100.1    deb.debian.org        ← TEST-NET 保留地址，等于黑洞
~ ⇒ wget http://deb.debian.org
WEB_FAIL
```

---

## 三种方案

| 方案 | 成本 | 稳定性 | 适合 |
|---|---|---|---|
| **A. 一台 VPS 跑 Wisp** | 3~5 美元/月 | 高 | **想长期公开给别人用** |
| **B. 自己电脑 + Cloudflare 隧道** | 0 元 | 低（关机就没） | 自己和朋友试试 |
| **C. Cloudflare Worker（Rust）** | 0 元 | 高 | 有 Rust 工具链、想折腾 |

> ⚠️ **不要用公共 Wisp 代理**。实测把页面参数指向公共代理会卡在启动阶段，而且别人的代理随时会关，也不能拿别人的带宽当自己的服务。

---

## 方案 A：VPS（推荐）

### 1. 买一台最便宜的

任意一家都行（1 核 512MB 就够，因为重活在访客浏览器里，你的服务器只做转发）。
系统选 **Debian 12 / Ubuntu 22.04**。

### 2. 装 Node 和 Wisp

```bash
# 装 Node 18+
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# 装 Wisp 服务端（官方包）
sudo npm i -g @mercuryworkshop/wisp-js

# 试跑（前台，占住终端）
wisp-js-server -H 0.0.0.0 -P 6001
```

看到 `HTTP server listening on 0.0.0.0:6001` 就成功了，`Ctrl+C` 停掉。

### 3. 用 Caddy 套上 HTTPS/WSS

浏览器要求：**HTTPS 页面只能连 `wss://`**，明文 `ws://` 会被拦。

```bash
sudo apt install -y caddy
sudo tee /etc/caddy/Caddyfile > /dev/null <<'EOF'
wisp.你的域名.com {
    reverse_proxy 127.0.0.1:6001
}
EOF
sudo systemctl restart caddy
```

DNS 里把 `wisp.你的域名.com` 的 A 记录指向这台 VPS 的 IP。
Caddy 会自动申请证书（需要 80/443 端口放行）。

### 4. 开机自启

```bash
sudo tee /etc/systemd/system/wisp.service > /dev/null <<'EOF'
[Unit]
Description=Wisp server
After=network.target

[Service]
ExecStart=/usr/bin/wisp-js-server -H 127.0.0.1 -P 6001 -L WARN
Restart=always
User=nobody

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl enable --now wisp
```

### 5. 接到页面上

**方式一（临时）**：地址后面加参数，立刻生效，不用重新部署：

```
https://你的站点/?wisp=wss://wisp.你的域名.com/
```

**方式二（永久，推荐）**：构建时设环境变量，所有人默认都有网：

| 位置 | 变量 |
|---|---|
| Cloudflare Pages → Settings → 环境变量 | `KW_WISP` = `wss://wisp.你的域名.com/` |

改完重新部署一次即可。

---

## 方案 B：自己电脑 + Cloudflare 隧道（0 元）

前提：电脑装着 Node，且开机。

```bash
# 1) 跑 Wisp
npx @mercuryworkshop/wisp-js -H 127.0.0.1 -P 6001

# 2) 另开一个终端，把它暴露成公网 wss
npx cloudflared tunnel --url http://localhost:6001
```

cloudflared 会打印一个地址，类似：

```
https://random-words-1234.trycloudflare.com
```

把它换成 `wss://` 用：

```
https://你的站点/?wisp=wss://random-words-1234.trycloudflare.com/
```

> 这个域名**每次重启都会变**，而且电脑关机就断。适合自测，不适合给别人长期用。

**Windows 一键脚本**（存成 `启动wisp.bat`）：

```bat
@echo off
chcp 65001 >nul
start "wisp" cmd /k "npx --yes @mercuryworkshop/wisp-js -H 127.0.0.1 -P 6001"
timeout /t 3 >nul
start "tunnel" cmd /k "npx --yes cloudflared tunnel --url http://localhost:6001"
echo 等两个窗口出现地址后，用 ?wisp=wss://那个地址 访问你的站点
pause
```

---

## 方案 C：Cloudflare Worker（Rust）

官方有这个实现：<https://github.com/MercuryWorkshop/wisp-server-workers>（Rust + workers-rs，需要 Rust 工具链 `rustup` + `wasm-pack`，然后 `wrangler deploy`）。

适合已经有 Rust 环境的人。**没有 Rust 环境不建议走这条**，编译链比方案 A 折腾得多。

---

## 接入后的验证

```
~ ⇒ getent hosts deb.debian.org
151.101.x.x     deb.debian.org        ← 真实 IP（不再是 198.51.100.1）
~ ⇒ wget -q -T 10 -O /dev/null http://deb.debian.org && echo WEB_OK
WEB_OK
~ ⇒ sudo apt update
```

---

## 两个必须注意的坑

### 坑 1：本机测试可能"假失败"

如果你在**自己电脑**上跑 Wisp，而这台电脑开着代理（v2ray / Clash 的 TUN 模式），
本机 DNS 会返回 **fake-IP** 段（如 `198.18.0.1`），客户机拿到的就是不可路由的地址。

```
~ ⇒ getent hosts www.baidu.com
198.18.0.1      www.baidu.com        ← 这是 fake-IP，不是真地址
```

**这不是 Wisp 坏了**。要测真实效果，请关掉代理，或用 VPS 测。

### 坑 2：Wisp 是开放代理，会被白嫖

任何人拿到你的地址，都能用你的服务器出口 IP 上网。
**务必**：
- 用 Wisp 的配置项限制允许的来源域名
- 在 Caddy / 云防火墙做限速
- 定期看日志，发现异常流量立刻关掉

否则你的 VPS IP 可能被别人拿去干坏事，责任算你的。

---

## 现状小结

| 项 | 状态 |
|---|---|
| Wisp 服务端能否跑起来 | ✅ 实测 `npx @mercuryworkshop/wisp-js` 正常，8 条 TCP 流都建起来了 |
| 本机自测能否通 | ❌ 受本机代理 fake-IP 干扰，测不出真实结果 |
| 线上站点当前 | ❌ 未接入（需要你先有一台能出网的机器） |

相关文档：`DEPLOY.md`（部署）、`LOCALIZATION.md`（汉化改动）、`README.zh-CN.md`（使用说明）
