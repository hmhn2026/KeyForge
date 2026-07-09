<div align="center">

<img src="icons/icon128.png" width="120" alt="KeyForge">

# KeyForge

**Secure passwords. Offline. No account.**
**安全、离线、无需账号的密码生成器**

<img src="https://img.shields.io/badge/version-1.0.0-8B5CF6?style=flat-square" alt="version">
<img src="https://img.shields.io/badge/100%25-Offline-6366F1?style=flat-square" alt="offline">
<img src="https://img.shields.io/badge/No-Tracking-34D399?style=flat-square" alt="no tracking">
<img src="https://img.shields.io/badge/Chrome-Manifest_V3-A78BFA?style=flat-square" alt="manifest v3">
<img src="https://img.shields.io/badge/Lang-中文_/_English-9A9AAC?style=flat-square" alt="i18n">

[中文](#中文) · [English](#english)

</div>

---

## 中文

一个纯本地、不联网的高强度密码生成器 Chrome 扩展。

Chrome 自带的「建议强密码」依赖谷歌账号同步，**未登录时不可用**。KeyForge 解决这个问题——不依赖任何账号、不联网，按需生成密码学安全的高强度密码。

### ✨ 特性

| | 特性 | 说明 |
|:---:|---|---|
| 🎨 | **Vault 级深色 UI** | 半透明分层卡片、柔和紫色辉光、玻璃质感，对标 1Password / Bitwarden |
| 🔐 | **密码学安全** | `crypto.getRandomValues()` CSPRNG + 拒绝采样消除取模偏差 |
| 📊 | **实时强度评估** | 彩色强度条 + 等级 + 熵值（bits） |
| ⚙️ | **完全可配置** | 长度 8–64 / 字符类型 / 排除易混淆字符 |
| 🌐 | **中英文切换** | 自动跟随浏览器语言，可手动切换并记住 |
| ✈️ | **一键复制** | 带成功反馈动画 |
| 🚫 | **零网络请求** | 不发起任何网络请求，不存储任何密码 |

### 🚀 快速开始

<details>
<summary>展开加载步骤</summary>

1. 打开 `chrome://extensions/`
2. 右上角开启「**开发者模式**」
3. 点击「**加载已解压的扩展程序**」，选择本项目根目录
4. 工具栏出现 🔑 图标，点击即可生成密码

> 图标已内置，无需额外生成。也适用于 Edge、Arc 等 Chromium 浏览器。

</details>

### 🔒 隐私优先

> **KeyForge 不联网、不追踪、不保存你的密码。**
>
> - 纯本地运行，**零网络请求**
> - **不存储任何生成的密码**（账号密码交给 Chrome 本身管理）
> - 仅用 `chrome.storage.local` 记住你的生成选项与语言偏好

### 🛡️ 安全实现

<details>
<summary>展开技术细节</summary>

- **随机源**：`crypto.getRandomValues()` —— 浏览器密码学安全伪随机数生成器（CSPRNG）
- **拒绝采样**：消除取模偏差，保证每个字符严格等概率（多数简易生成器忽略这点）
- **覆盖保证**：每个被勾选的字符类型至少出现一次
- **强度模型**：`熵 = log2(候选池大小) × 长度`，阈值 <50 弱 / 50–80 中 / ≥80 强

</details>

### 🛠️ 开发

纯原生 HTML / CSS / JavaScript（Manifest V3），**无构建步骤、无依赖**。修改 `src/` 下任意文件后，在 `chrome://extensions/` 点击扩展的「刷新」按钮即可生效。

### 📁 项目结构

<details>
<summary>展开目录结构</summary>

```
keyforge/
├── manifest.json          # Manifest V3 配置
├── src/
│   ├── popup.html         # 弹窗界面
│   ├── popup.css          # Vault 深色主题样式
│   ├── popup.js           # 界面逻辑
│   ├── generator.js       # 密码生成核心（纯逻辑）
│   ├── storage.js         # 配置持久化
│   └── i18n.js            # 中英文国际化
└── icons/                 # icon16 / icon48 / icon128
```

</details>

---

## English

A lightweight, fully-offline Chrome extension that generates cryptographically strong passwords.

Chrome's built-in "suggest password" relies on Google account sync and **is unavailable when not signed in**. KeyForge fixes this — no account, no network, just secure passwords on demand.

### ✨ Features

| | Feature | Description |
|:---:|---|---|
| 🎨 | **Vault-grade dark UI** | Layered glass cards, soft violet glow — on par with 1Password / Bitwarden |
| 🔐 | **Cryptographically secure** | `crypto.getRandomValues()` CSPRNG + rejection sampling (no modulo bias) |
| 📊 | **Live strength meter** | Colored bar + rating + entropy (bits) |
| ⚙️ | **Fully configurable** | Length 8–64 / character sets / exclude look-alikes |
| 🌐 | **Bilingual** | Auto-detects browser language, with manual toggle that persists |
| ✈️ | **One-click copy** | With success feedback animation |
| 🚫 | **Zero network** | No requests, no tracking, no stored passwords |

### 🚀 Quick Start

<details>
<summary>Expand install steps</summary>

1. Open `chrome://extensions/`
2. Enable **Developer mode** (top-right)
3. Click **Load unpacked** and select the project root
4. Click the 🔑 icon in the toolbar to generate a password

> Icons are bundled — no extra step needed. Works on Edge, Arc, and other Chromium browsers too.

</details>

### 🔒 Privacy First

> **KeyForge never goes online, never tracks, never stores your passwords.**
>
> - Runs entirely offline — **zero network requests**
> - **Stores no generated passwords** (leave that to Chrome itself)
> - Uses `chrome.storage.local` only to remember your options and language

### 🛡️ Security Implementation

<details>
<summary>Expand technical details</summary>

- **Randomness**: `crypto.getRandomValues()` — the browser's CSPRNG
- **Rejection sampling**: eliminates modulo bias so every character is strictly equiprobable (most toy generators skip this)
- **Coverage guarantee**: every selected character set appears at least once
- **Strength model**: `entropy = log2(pool size) × length`, thresholds <50 weak / 50–80 medium / ≥80 strong

</details>

### 🛠️ Development

Plain HTML / CSS / JavaScript (Manifest V3) — **no build step, no dependencies**. Edit anything under `src/`, then hit the extension's **Refresh** button in `chrome://extensions/` to see changes.

### 📁 Project Structure

<details>
<summary>Expand directory layout</summary>

```
keyforge/
├── manifest.json          # Manifest V3 config
├── src/
│   ├── popup.html         # popup UI
│   ├── popup.css          # vault dark theme
│   ├── popup.js           # UI logic
│   ├── generator.js       # password core (pure logic)
│   ├── storage.js         # preferences persistence
│   └── i18n.js            # EN/ZH internationalization
└── icons/                 # icon16 / icon48 / icon128
```

</details>

<div align="center">

<sub>Built with care for people who value privacy. · 为重视隐私的人而造。</sub>

</div>
