<div  align=center>
    <img src="https://raw.githubusercontent.com/HIT-ReFreSH/VeryFS.Clients.TypeScript/main/images/logo.svg" width = 30% height = 30%  />
</div>

# VeryFS.Clients.TypeScript

![GitHub](https://img.shields.io/github/license/HIT-ReFreSH/VeryFS.Clients.TypeScript?style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/HIT-ReFreSH/VeryFS.Clients.TypeScript?style=flat-square)
![GitHub repo size](https://img.shields.io/github/repo-size/HIT-ReFreSH/VeryFS.Clients.TypeScript?style=flat-square)
![GitHub code size](https://img.shields.io/github/languages/code-size/HIT-ReFreSH/VeryFS.Clients.TypeScript?style=flat-square)

[Project Hub](https://github.com/HIT-ReFreSH/VeryFS) | [Call for Contributions](https://github.com/HIT-ReFreSH/VeryFS/blob/main/CALL_FOR_CONTRIBUTIONS.md)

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
