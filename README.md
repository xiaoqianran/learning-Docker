# Docker 实战学习

交互式中文 Docker 教程：课程 + 测验 + 进度 + Dockerfile 实验室 + 闯关工坊。

**在线访问：** [https://xiaoqianran.github.io/learning-Docker/](https://xiaoqianran.github.io/learning-Docker/)  
**仓库：** [https://github.com/xiaoqianran/learning-Docker](https://github.com/xiaoqianran/learning-Docker)

---

## 这是什么

面向想系统学习 **Docker** 的同学。内容以「读一点、动手一点、测一点」组织。

你可以：

- 按路径学完 **主修课**（讲解 + 命令示例 + 交互模拟 Demo + 小测验）
- 在 **Dockerfile 实验室** 里改配方并做静态检查
- 在 **工坊** 里模拟 run / build / volume / compose 闯关
- 用 **速查表** 复习，用 **学习中心 / 错题本 / 结业证明** 跟进度

> 说明：本站用 React + TanStack Start 承载教学内容；Demo 为浏览器内模拟，真实 Docker 请在本机验证。

---

## 功能一览

| 模块 | 路径 | 说明 |
|------|------|------|
| 课程 | `/lesson/:slug` | 正文、命令、交互 Demo、测验、笔记 |
| 首页大纲 | `/` | 搜索、路径筛选、进度条 |
| Dockerfile 实验室 | `/playground` | 预设配方 + 静态分析 |
| 闯关工坊 | `/studio` | 模拟 daemon 操作 |
| 文档地图 | `/docs` | 对照 docs.docker.com |
| 主题 | 全局 | Catppuccin（默认 Blue accent） |
| 速查表 | `/cheatsheet` | 一页核心命令 |
| 学习中心 | `/hub` | 打卡、收藏、路径进度 |
| 练习场 | `/lab` | 综合测验 |
| 错题本 | `/mistakes` | 测验错题回顾 |
| 结业证明 | `/certificate` | 主修掌握后解锁 |

---

## 学习路径

| 路径 | 你学到什么 |
|------|------------|
| **基础** | 镜像/容器、run、Dockerfile、端口与环境、清理 |
| **进阶** | 卷、网络、多阶段、Compose、ENTRYPOINT |
| **实战** | 容器化应用、全栈 Compose、健康检查、仓库、排查 |
| **工程化** | 安全、CI/CD、生产模式、面试串讲 |
| **官方对齐** | docs.docker.com 对照卡片（可选） |

建议顺序：

```text
基础 → 进阶 → 实战 → 工坊闯关 → 工程化 → 官方补全
```

---

## 本地运行

环境：Node 22+ 推荐。

```bash
git clone https://github.com/xiaoqianran/learning-Docker.git
cd learning-Docker
npm install
npm run dev
```

开发服务默认：`http://127.0.0.1:8080`（绑定 `0.0.0.0:8080`）。

```bash
npm run dev        # 开发
npm run build      # 生产构建
npm run typecheck  # TypeScript 检查
```

GitHub Pages 静态构建设置 `GITHUB_PAGES=true`，`base` 为 `/learning-Docker/`。

---

## 技术栈

- React 19、TanStack Start / Router、Vite
- Tailwind CSS v4
- Zustand（学习进度 localStorage）
- 部署：GitHub Actions → GitHub Pages

---

## 进度与隐私

- 学习进度、笔记、错题、工坊数据保存在 **浏览器 localStorage**
- 不上传到服务器；结业证明为本地成就展示

---

## 相关链接

- 姊妹站：[learning-vue3](https://github.com/xiaoqianran/learning-vue3)
- Docker 官方文档：[https://docs.docker.com/](https://docs.docker.com/)
