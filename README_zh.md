# VeryFS.Clients.TypeScript

VeryFS 的 TypeScript SDK，用于浏览器、Node.js 服务和前端应用访问 VeryFS
Core HTTP API。

## 定位

该 SDK 面向 Web 管理界面、Electron/桌面工具、Node.js 自动化任务，以及需要
把 VeryFS 资源呈现给 AI Agent 的应用。

## AI 原生能力

- 提供稳定的 VFS API 封装，避免前端直接耦合不同后端来源。
- 后续将支持 manifest、recent、mount schema 动态表单和签名请求。
- 与 Core 的能力声明配合，便于前端和 Agent 判断可执行操作。

## 构建

```powershell
npm install
npm run build
```

## 许可证

MIT License。
