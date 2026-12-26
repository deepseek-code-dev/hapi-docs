---
layout: home
hero:
  name: HAPI
  text: 在手机上接着写代码
  tagline: 代理在你的电脑上运行。用手机查看进度、发消息、批准操作。这里是接入 DeepSeek Code 的非官方分支手册。
  image:
    src: /connection.svg
    alt: 电脑上的终端与手机共享同一会话
  actions:
    - theme: brand
      text: 原作者仓库 · tiann/hapi
      link: https://github.com/tiann/hapi
    - theme: alt
      text: 开始使用
      link: /zh/01_start/01
    - theme: alt
      text: 文档导航
      link: /zh/
features:
  - title: 手机已装好，怎么连？
    details: 确认 HTTPS 入口，扫描配对码。能登录却看不到会话时，先判断是否只是空列表。
    link: /zh/01_start/02
    linkText: 配对并发起会话
  - title: 选择模型、推理强度与权限
    details: 看懂 DeepSeek Code 与 Codex 的区别，分清界面选项、实际执行值和测试版限制。
    link: /zh/02_agents/01
    linkText: 配置 DeepSeek Code
  - title: 自建 Cloudflare Tunnel
    details: 选择同机或路由器回源，为手机开放必要接口，检查证书、持续连接与回退路径。
    link: /zh/03_ops/01
    linkText: 配置安全入口
---

## 三个仓库，三个用途

**[原作者仓库 · tiann/hapi](https://github.com/tiann/hapi)** 是 HAPI 的来源，采用 [AGPL-3.0](https://github.com/tiann/hapi/blob/main/LICENSE)。查阅[官方文档](https://hapi.run/docs/guide/quick-start)了解上游版本。

[DeepSeek Code 分支 · litongjava/hapi](https://github.com/litongjava/hapi) 增加 `dcl` 接入。Web 和 Android 的动态模型、强度和权限选择在[功能分支](https://github.com/litongjava/hapi/tree/feat/dcl-app-server)，不在早期基线 `759d57ca`。查看[验证范围](/zh/03_ops/02#status)。

[文档仓库 · deepseek-code-dev/hapi-docs](https://github.com/deepseek-code-dev/hapi-docs) 只维护本手册。本站不是 Hub，不能用于配对。
