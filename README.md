# Simple Danmaku System

一个基于 Node.js + Socket.io 实现的极简跨公网实时弹幕系统原型。

## 🌟 项目简介

这是一个为了验证 Web 实时通信（WebSocket）在多终端互动场景下的实验性项目。用户可以通过手机浏览器发送弹幕，文字会实时滑过本地或云端的展示大屏。

### 核心功能
- **实时通信**：基于 Socket.io，实现亚秒级延迟的消息传输。
- **平滑动画**：利用 CSS3 GPU 硬件加速实现丝滑的弹幕滚动效果。
- **跨平台访问**：支持手机、平板、PC 等多种终端。
- **极简部署**：特别针对 Windows 10 云服务器环境进行了优化和坑点总结。

---

## 🏗️ 系统架构

1.  **服务端 (Server)**：Node.js + Express + Socket.io。作为中心枢纽，接收并处理消息广播。
2.  **发送端 (Sender)**：`/public/index.html`。手机访问，极简输入。
3.  **展示端 (Display)**：`/public/display.html`。本地大屏访问，全屏动画呈现。

---

## 🚀 快速开始

### 1. 环境准备
确保你的机器上安装了 [Node.js](https://nodejs.org/) (推荐 LTS 版本)。

### 2. 下载并安装
```bash
git clone https://github.com/ShenyfZero9211/simple-danmaku-system.git
cd simple-danmaku-system
npm install
```

### 3. 本地运行
```bash
node server.js
```
启动后访问：
- **发送页面**: `http://localhost:3000`
- **显示端页面**: `http://localhost:3000/display.html`

---

## ☁️ 云端部署 (Windows 10 示例)

1.  **代码同步**：将项目文件夹上传至云服务器。
2.  **安装依赖**：在项目根目录运行 `npm install`。
3.  **开放端口**：
    - 在云服务商安全组中放通 **TCP 3000** 端口。
    - 在 Windows 防火墙中增加“入站规则”，勾选 **TCP 3000**。
4.  **进程守护 (推荐)**：
    为了防止 CMD 窗口因点击而挂起进度，建议使用 [PM2](https://pm2.keymetrics.io/)。
    ```bash
    npm install -g pm2
    pm2 start server.js --name danmaku
    ```

---

## 🔧 技术要点

- **CSS3 Transform**: 使用 `translateX` 而非 `left` 属性，避免浏览器重排（Reflow），提升滚动性能。
- **DOM 生命周期**: 自动监听 `animationend` 事件并销毁元素，防止长时间运行导致的内存溢出。
- **快速编辑模式防护**: 针对 Windows CMD 的 QuickEdit 限制提供了部署解决方案。

---

## 📝 开源协议
[MIT](LICENSE)
