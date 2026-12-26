# HAPI 非官方分支手册

[原作者仓库 · tiann/hapi](https://github.com/tiann/hapi) 是 HAPI 的上游项目，以 [AGPL-3.0](https://github.com/tiann/hapi/blob/main/LICENSE) 发布。上游维护[官方文档](https://hapi.run/docs/guide/quick-start)。

- [DeepSeek Code 分支 · litongjava/hapi](https://github.com/litongjava/hapi)：在 HAPI 上增加 `dcl` 接入。需要 Web 和 Android 动态模型、强度和权限时，使用[功能分支](https://github.com/litongjava/hapi/tree/feat/dcl-app-server)，而非早期基线 `759d57ca`。
- [文档仓库 · deepseek-code-dev/hapi-docs](https://github.com/deepseek-code-dev/hapi-docs)：只维护这份[非官方中文手册](https://hapi.io.nexus/)，不发布应用、凭据或 Hub 服务。

正文依据实现与实测另行编写，未复制上游文档。需要转载上游内容时保留署名、版权、许可证及来源。不要把分支功能写成官方承诺。

## 本地预览

使用 Node.js 22 或更高版本和 pnpm 10。运行 `pnpm install --frozen-lockfile`、`pnpm docs:dev`。在 `docs/zh/` 下按章节编写，每章 `readme.md` 为导读，其余按两位数字命名。发布前执行 `pnpm docs:build && pnpm docs:check`。Cloudflare Pages 输出目录为 `docs/.vitepress/dist`。

只用占位域名和合成数据。请勿在议题、截图和示例中包含二维码、生产地址、个人目录、凭据或聊天记录。
