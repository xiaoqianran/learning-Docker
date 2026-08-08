import fs from "node:fs";
import path from "node:path";

const root = "/workspace";

// ---------- lessons ----------
const lessons = [];

function L(p) {
  lessons.push(p);
}

function quiz(idPrefix, items) {
  return {
    type: "quiz",
    questions: items.map((q, i) => ({
      id: `${idPrefix}${i + 1}`,
      question: q.q,
      options: q.o,
      answer: q.a,
      explain: q.e,
    })),
  };
}

// ===== 基础 =====
L({
  slug: "intro",
  title: "Docker 是什么",
  summary: "容器、镜像与「一次构建，到处运行」。",
  level: "入门",
  track: "基础",
  minutes: 8,
  official: "/get-started/docker-overview/",
  blocks: [
    {
      type: "text",
      title: "一句话理解",
      body: "Docker 把应用及其依赖打成「镜像」，运行时变成「容器」。容器共享宿主内核，比虚拟机更轻；目标是：开发、测试、生产环境一致。\n\n本站用交互 Demo 模拟镜像 / 容器 / 网络 / Compose，命令可复制到本机真 Docker 验证。",
    },
    {
      type: "code",
      title: "第一印象 · 跑一个容器",
      lang: "bash",
      code: `# 拉取并运行官方 hello-world
docker run hello-world

# 后台跑 Nginx，映射本机 8080 → 容器 80
docker run -d --name web -p 8080:80 nginx:alpine`,
    },
    { type: "demo", kind: "container-run", title: "动手：运行第一个容器" },
    {
      type: "tip",
      body: "镜像 = 只读模板；容器 = 镜像的可写运行实例。同一镜像可启动多个容器。",
    },
    quiz("intro", [
      {
        q: "Docker 容器与虚拟机最大区别？",
        o: ["容器更重", "容器共享宿主内核", "容器必须装完整 Guest OS", "只能跑 Linux 桌面"],
        a: 1,
        e: "容器是进程级隔离，共享宿主内核。",
      },
      {
        q: "镜像与容器关系？",
        o: ["容器是镜像的模板", "镜像是容器的只读模板", "二者完全相同", "镜像只能本地建"],
        a: 1,
        e: "镜像只读；容器是可写运行实例。",
      },
    ]),
  ],
});

L({
  slug: "why-containers",
  title: "为什么用容器",
  summary: "一致性、隔离、密度与交付速度。",
  level: "入门",
  track: "基础",
  minutes: 7,
  official: "/get-started/introduction/",
  blocks: [
    {
      type: "text",
      title: "痛点 → 容器解法",
      body: "「在我机器上能跑」：依赖版本、系统库、端口冲突。容器把依赖锁进镜像；进程隔离避免污染宿主；编排后可水平扩展。\n\n不是银弹：需要学镜像分层、网络与持久化；内核安全边界要重视。",
    },
    {
      type: "code",
      title: "同一应用 · 三种环境",
      lang: "bash",
      code: `# 开发
docker compose up web

# CI
docker build -t app:$CI_SHA .
docker run --rm app:$CI_SHA npm test

# 生产（示意）
docker run -d --restart=always -e NODE_ENV=production app:1.2.3`,
    },
    { type: "demo", kind: "env-compare", title: "动手：环境一致性示意" },
    quiz("why", [
      {
        q: "容器最常解决的问题？",
        o: ["替代 Git", "环境不一致", "写前端 CSS", "加密硬盘"],
        a: 1,
        e: "交付与环境一致性是核心价值。",
      },
    ]),
  ],
});

L({
  slug: "cli-basics",
  title: "CLI 与架构一览",
  summary: "docker 客户端、daemon、镜像存储。",
  level: "入门",
  track: "基础",
  minutes: 8,
  official: "/engine/",
  blocks: [
    {
      type: "text",
      title: "三层结构",
      body: "你敲的 docker 是 CLI 客户端，通过 API 与 dockerd（守护进程）通信。守护进程管镜像、容器、网络、卷。Docker Desktop 在 Mac/Windows 上还带了 Linux VM。",
    },
    {
      type: "code",
      title: "自检命令",
      lang: "bash",
      code: `docker version
docker info
docker context ls
# 看本机已有镜像 / 容器
docker images
docker ps -a`,
    },
    { type: "demo", kind: "cli-help", title: "动手：命令地图" },
    quiz("cli", [
      {
        q: "docker CLI 默认和谁通信？",
        o: ["Kubernetes API", "dockerd", "Nginx", "systemd 仅"],
        a: 1,
        e: "客户端 → Docker daemon。",
      },
    ]),
  ],
});

L({
  slug: "images",
  title: "镜像：分层与元数据",
  summary: "层缓存、标签、digest。",
  level: "入门",
  track: "基础",
  minutes: 10,
  official: "/get-started/docker-concepts/the-basics/what-is-an-image/",
  blocks: [
    {
      type: "text",
      title: "镜像是什么",
      body: "镜像是分层只读文件系统 + 配置（入口、环境、暴露端口）。标签如 nginx:alpine 指向某个 digest。重建时未改的层可复用缓存，加快 build。",
    },
    {
      type: "code",
      title: "查看镜像",
      lang: "bash",
      code: `docker pull nginx:alpine
docker image ls
docker image inspect nginx:alpine
docker history nginx:alpine
# 用 digest 固定版本（生产推荐）
docker pull nginx@sha256:...`,
    },
    { type: "demo", kind: "image-layers", title: "动手：镜像分层" },
    quiz("img", [
      {
        q: "镜像层的主要好处？",
        o: ["加密", "构建缓存与共享", "自动写测试", "替代 DNS"],
        a: 1,
        e: "层可缓存、可在镜像间共享。",
      },
      {
        q: "生产更稳的引用方式？",
        o: ["latest 标签", "digest（sha256）", "随机名", "只用 ID 前 3 位"],
        a: 1,
        e: "digest 不可变。",
      },
    ]),
  ],
});

L({
  slug: "containers",
  title: "容器：可写层与生命周期",
  summary: "create → start → stop → rm。",
  level: "入门",
  track: "基础",
  minutes: 10,
  official: "/get-started/docker-concepts/the-basics/what-is-a-container/",
  blocks: [
    {
      type: "text",
      title: "容器 = 镜像 + 可写层",
      body: "启动容器时，Docker 在镜像只读层上叠一层可写层。容器删除后，可写层默认消失（数据要放卷里）。状态：created / running / paused / exited。",
    },
    {
      type: "code",
      title: "生命周期命令",
      lang: "bash",
      code: `docker create --name box alpine sleep 3600
docker start box
docker stop box
docker start box
docker rm -f box   # 强制停并删`,
    },
    { type: "demo", kind: "lifecycle", title: "动手：生命周期" },
    quiz("ctr", [
      {
        q: "容器默认可写层删除后？",
        o: ["自动备份到云", "数据丢失（除非 volume）", "写入镜像", "变成虚拟机"],
        a: 1,
        e: "持久数据请用 volume / bind。",
      },
    ]),
  ],
});

L({
  slug: "docker-run",
  title: "docker run 核心参数",
  summary: "-d -p -e --name -v --rm。",
  level: "入门",
  track: "基础",
  minutes: 12,
  official: "/reference/cli/docker/container/run/",
  blocks: [
    {
      type: "text",
      title: "最常用开关",
      body: "-d 后台；-p 宿主:容器 端口；-e 环境变量；--name 命名；-v 挂载；--rm 退出即删；--network 指定网络；-it 交互终端。",
    },
    {
      type: "code",
      title: "典型 run",
      lang: "bash",
      code: `docker run -d \\
  --name api \\
  -p 3000:3000 \\
  -e NODE_ENV=production \\
  -e PORT=3000 \\
  --restart unless-stopped \\
  myapp:1.0.0`,
    },
    { type: "demo", kind: "run-flags", title: "动手：拼一条 docker run" },
    quiz("run", [
      {
        q: "-p 8080:80 含义？",
        o: ["容器 8080→宿主 80", "宿主 8080→容器 80", "两个都 8080", "仅防火墙"],
        a: 1,
        e: "宿主端口:容器端口。",
      },
      {
        q: "--rm 作用？",
        o: ["删除镜像", "容器退出后自动删除", "强制 kill", "重置网络"],
        a: 1,
        e: "临时容器常用 --rm。",
      },
    ]),
  ],
});

L({
  slug: "logs-exec",
  title: "日志、exec 与调试",
  summary: "logs / exec / inspect / top。",
  level: "入门",
  track: "基础",
  minutes: 9,
  official: "/reference/cli/docker/container/logs/",
  blocks: [
    {
      type: "text",
      title: "容器里出问题了怎么办",
      body: "先看 docker logs；再 docker exec -it 进 shell；docker inspect 看配置与 IP；docker top 看进程。应用日志最好打 stdout/stderr。",
    },
    {
      type: "code",
      title: "调试三板斧",
      lang: "bash",
      code: `docker logs -f --tail 100 web
docker exec -it web sh
docker inspect web --format '{{.NetworkSettings.IPAddress}}'
docker stats --no-stream`,
    },
    { type: "demo", kind: "debug-exec", title: "动手：模拟 logs / exec" },
    quiz("log", [
      {
        q: "应用日志推荐写到？",
        o: ["容器内随机文件且不挂卷", "stdout/stderr", "仅邮件", "宿主 /tmp 乱写"],
        a: 1,
        e: "便于 docker logs 与采集。",
      },
    ]),
  ],
});

L({
  slug: "dockerfile-basics",
  title: "Dockerfile 基础",
  summary: "FROM COPY RUN CMD ENTRYPOINT。",
  level: "入门",
  track: "基础",
  minutes: 12,
  official: "/build/building/packaging/",
  blocks: [
    {
      type: "text",
      title: "指令心智模型",
      body: "FROM 选基础镜像；WORKDIR 设目录；COPY/ADD 拷文件（优先 COPY）；RUN 装依赖；ENV 环境；EXPOSE 文档化端口；CMD/ENTRYPOINT 定义启动。每条 RUN/COPY 常产生新层。",
    },
    {
      type: "code",
      title: "最小 Node 镜像",
      lang: "dockerfile",
      code: `FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["node", "server.js"]`,
    },
    { type: "demo", kind: "dockerfile-build", title: "动手：逐步「构建」Dockerfile" },
    quiz("df", [
      {
        q: "COPY 与 ADD 更推荐？",
        o: ["ADD 总是更好", "多数场景用 COPY", "二者禁用", "只能 ADD URL"],
        a: 1,
        e: "COPY 意图更清晰；ADD 有解压等副作用。",
      },
      {
        q: "CMD 的典型用途？",
        o: ["编译内核", "容器默认启动命令", "删除层", "声明卷"],
        a: 1,
        e: "默认进程命令。",
      },
    ]),
  ],
});

L({
  slug: "build-tag",
  title: "构建、标签与缓存",
  summary: "docker build -t 与层缓存策略。",
  level: "入门",
  track: "基础",
  minutes: 10,
  official: "/build/building/base-images/",
  blocks: [
    {
      type: "text",
      title: "缓存友好写法",
      body: "先复制 package.json 再 npm install，最后 COPY 源码——源码改动不使依赖层失效。多标签：app:1.0.0 与 app:latest。--no-cache 强制全量重建。",
    },
    {
      type: "code",
      title: "build 示例",
      lang: "bash",
      code: `docker build -t myapp:1.0.0 -t myapp:latest .
docker build --build-arg NODE_ENV=production -t myapp:prod .
docker build --no-cache -t myapp:debug .`,
    },
    { type: "demo", kind: "build-cache", title: "动手：缓存命中模拟" },
    quiz("bld", [
      {
        q: "为何先 COPY package.json 再 COPY 源码？",
        o: ["好看", "利用层缓存加速依赖安装", "减小基础镜像", "跳过 FROM"],
        a: 1,
        e: "依赖层可在源码变更时复用。",
      },
    ]),
  ],
});

L({
  slug: "ports",
  title: "端口映射",
  summary: "发布端口与 EXPOSE 的区别。",
  level: "入门",
  track: "基础",
  minutes: 8,
  official: "/engine/network/",
  blocks: [
    {
      type: "text",
      title: "EXPOSE ≠ 映射",
      body: "EXPOSE 只是文档/元数据；真正让宿主访问要用 -p 或 -P。同一宿主端口不能被两个容器占用。",
    },
    {
      type: "code",
      title: "映射写法",
      lang: "bash",
      code: `docker run -d -p 8080:80 nginx:alpine
# 仅本机回环
docker run -d -p 127.0.0.1:8080:80 nginx:alpine
# 随机宿主端口
docker run -d -P nginx:alpine
docker port <container>`,
    },
    { type: "demo", kind: "port-map", title: "动手：端口映射" },
    quiz("port", [
      {
        q: "EXPOSE 80 是否自动打开宿主 80？",
        o: ["是", "否，需要 -p", "仅 IPv6", "仅 Swarm"],
        a: 1,
        e: "需显式 publish。",
      },
    ]),
  ],
});

L({
  slug: "env-config",
  title: "环境变量与配置",
  summary: "-e、--env-file、ENV。",
  level: "入门",
  track: "基础",
  minutes: 8,
  official: "/compose/how-tos/environment-variables/",
  blocks: [
    {
      type: "text",
      title: "配置注入",
      body: "12-factor：配置走环境变量。镜像内 ENV 给默认值；运行时 -e 覆盖。密钥不要写进镜像层——用密钥管理或运行时注入。",
    },
    {
      type: "code",
      title: "注入配置",
      lang: "bash",
      code: `docker run -e DATABASE_URL=postgres://... myapp
docker run --env-file .env.prod myapp
# Dockerfile
# ENV NODE_ENV=production`,
    },
    { type: "demo", kind: "env-inject", title: "动手：环境变量" },
    quiz("env", [
      {
        q: "密钥放镜像层的风险？",
        o: ["更快", "历史层可被导出泄露", "自动轮换", "无风险"],
        a: 1,
        e: "层可 docker history / 导出。",
      },
    ]),
  ],
});

L({
  slug: "cleanup",
  title: "清理：prune 与磁盘",
  summary: "image / container / volume / system prune。",
  level: "入门",
  track: "基础",
  minutes: 7,
  official: "/reference/cli/docker/system/prune/",
  blocks: [
    {
      type: "text",
      title: "磁盘被吃光时",
      body: "悬空镜像、退出容器、未用卷、build cache 都会占空间。prune 前确认没有需要的数据卷。",
    },
    {
      type: "code",
      title: "清理命令",
      lang: "bash",
      code: `docker container prune
docker image prune
docker volume prune   # 危险：删未使用卷
docker system df
docker system prune -a --volumes  # 更危险，慎用`,
    },
    { type: "demo", kind: "prune", title: "动手：清理模拟" },
    quiz("prn", [
      {
        q: "volume prune 风险？",
        o: ["无", "可能删掉未挂载但仍需的数据卷", "只删镜像", "只关 daemon"],
        a: 1,
        e: "未连接容器的卷也会删。",
      },
    ]),
  ],
});

// ===== 进阶 =====
L({
  slug: "volumes",
  title: "数据卷 Volume",
  summary: "命名卷持久化数据。",
  level: "进阶",
  track: "进阶",
  minutes: 10,
  official: "/engine/storage/volumes/",
  blocks: [
    {
      type: "text",
      title: "为何需要卷",
      body: "容器可写层随容器删除而丢。数据库、上传文件应放在 volume。命名卷由 Docker 管理路径；适合生产数据。",
    },
    {
      type: "code",
      title: "命名卷",
      lang: "bash",
      code: `docker volume create pgdata
docker run -d --name db \\
  -v pgdata:/var/lib/postgresql/data \\
  -e POSTGRES_PASSWORD=secret \\
  postgres:16-alpine
docker volume ls
docker volume inspect pgdata`,
    },
    { type: "demo", kind: "volume", title: "动手：卷与数据持久" },
    quiz("vol", [
      {
        q: "命名卷默认生命周期？",
        o: ["随容器删", "独立于容器，需显式删", "每天清空", "只读"],
        a: 1,
        e: "卷独立管理。",
      },
    ]),
  ],
});

L({
  slug: "bind-mounts",
  title: "绑定挂载",
  summary: "开发时挂宿主目录。",
  level: "进阶",
  track: "进阶",
  minutes: 8,
  official: "/engine/storage/bind-mounts/",
  blocks: [
    {
      type: "text",
      title: "开发热更新",
      body: "bind mount 把宿主路径直接挂进容器，改代码即时可见。生产更推荐命名卷或镜像内文件，避免依赖宿主路径。",
    },
    {
      type: "code",
      title: "开发挂载",
      lang: "bash",
      code: `docker run --rm -it \\
  -v "$PWD":/app \\
  -w /app \\
  node:22-alpine sh
# Compose
# volumes:
#   - ./src:/app/src`,
    },
    { type: "demo", kind: "bind-mount", title: "动手：bind vs volume" },
    quiz("bind", [
      {
        q: "bind mount 典型场景？",
        o: ["生产密钥唯一方案", "本地开发同步代码", "替代镜像", "只用于 Windows"],
        a: 1,
        e: "开发同步最常见。",
      },
    ]),
  ],
});

L({
  slug: "networks",
  title: "容器网络",
  summary: "bridge、DNS、互联。",
  level: "进阶",
  track: "进阶",
  minutes: 11,
  official: "/engine/network/",
  blocks: [
    {
      type: "text",
      title: "用户自定义 bridge",
      body: "默认 bridge 上容器靠 IP；自定义网络提供内置 DNS，可用容器名互访。前端 → api:3000，db 不映射宿主端口更安全。",
    },
    {
      type: "code",
      title: "自定义网络",
      lang: "bash",
      code: `docker network create appnet
docker run -d --name db --network appnet postgres:16-alpine
docker run -d --name api --network appnet -p 3000:3000 myapi
# api 内连接：postgres://db:5432/...`,
    },
    { type: "demo", kind: "network", title: "动手：网络与服务发现" },
    quiz("net", [
      {
        q: "自定义 bridge 的好处？",
        o: ["自动 HTTPS", "容器名 DNS 解析", "免装 Docker", "只支持 UDP"],
        a: 1,
        e: "内置 DNS 用服务名访问。",
      },
    ]),
  ],
});

L({
  slug: "multi-stage",
  title: "多阶段构建",
  summary: "减小镜像、分离 build/runtime。",
  level: "进阶",
  track: "进阶",
  minutes: 12,
  official: "/build/building/multi-stage/",
  blocks: [
    {
      type: "text",
      title: "builder → runtime",
      body: "第一阶段装编译工具、跑 npm run build；第二阶段只用 dist + 生产依赖。最终镜像不含编译器与源码，更小更安全。",
    },
    {
      type: "code",
      title: "多阶段示例",
      lang: "dockerfile",
      code: `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "dist/server.js"]`,
    },
    { type: "demo", kind: "multi-stage", title: "动手：阶段与最终体积" },
    quiz("ms", [
      {
        q: "多阶段构建主要目的？",
        o: ["更多层好看", "分离构建与运行，缩小镜像", "必须用 Ubuntu", "禁用缓存"],
        a: 1,
        e: "runtime 不带工具链。",
      },
    ]),
  ],
});

L({
  slug: "dockerignore",
  title: ".dockerignore 与构建上下文",
  summary: "别把 node_modules / .git 送进 daemon。",
  level: "进阶",
  track: "进阶",
  minutes: 7,
  official: "/build/building/context/",
  blocks: [
    {
      type: "text",
      title: "上下文很贵",
      body: "docker build 会把上下文目录打包发给 daemon。.dockerignore 排除无用文件，加快构建、避免泄露 .env。",
    },
    {
      type: "code",
      title: ".dockerignore 示例",
      lang: "text",
      code: `node_modules
.git
.env
.env.*
dist
coverage
*.md
.DS_Store`,
    },
    { type: "demo", kind: "context-size", title: "动手：上下文体积" },
    quiz("ign", [
      {
        q: ".dockerignore 作用？",
        o: ["运行时防火墙", "排除构建上下文文件", "替代 Dockerfile", "仅 CI 用"],
        a: 1,
        e: "减小/净化 build context。",
      },
    ]),
  ],
});

L({
  slug: "compose-intro",
  title: "Compose 入门",
  summary: "多容器应用一键 up。",
  level: "进阶",
  track: "进阶",
  minutes: 12,
  official: "/compose/",
  blocks: [
    {
      type: "text",
      title: "声明式多服务",
      body: "docker-compose.yml（或 compose.yaml）描述 services、networks、volumes。一条 docker compose up -d 拉起整栈。",
    },
    {
      type: "code",
      title: "最小 compose",
      lang: "yaml",
      code: `services:
  web:
    image: nginx:alpine
    ports:
      - "8080:80"
    volumes:
      - ./html:/usr/share/nginx/html:ro
  redis:
    image: redis:7-alpine`,
    },
    { type: "demo", kind: "compose-up", title: "动手：Compose 起停" },
    quiz("cmp", [
      {
        q: "compose up -d 含义？",
        o: ["删除全部", "后台创建并启动服务", "仅构建", "进入 shell"],
        a: 1,
        e: "detached 启动栈。",
      },
    ]),
  ],
});

L({
  slug: "compose-services",
  title: "Compose 服务编排",
  summary: "depends_on、环境、网络。",
  level: "进阶",
  track: "进阶",
  minutes: 11,
  official: "/compose/compose-file/",
  blocks: [
    {
      type: "text",
      title: "服务关系",
      body: "depends_on 控制启动顺序（不保证应用就绪，需 healthcheck）。同项目默认同一网络，用服务名访问。",
    },
    {
      type: "code",
      title: "API + DB",
      lang: "yaml",
      code: `services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: secret
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 5
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://postgres:secret@db:5432/postgres
    depends_on:
      db:
        condition: service_healthy
volumes:
  pgdata:`,
    },
    { type: "demo", kind: "compose-stack", title: "动手：多服务依赖" },
    quiz("cmps", [
      {
        q: "depends_on  alone 是否保证 DB 可接受连接？",
        o: ["保证", "不保证，需 healthcheck/重试", "保证事务", "仅 IPv6"],
        a: 1,
        e: "进程起来≠就绪。",
      },
    ]),
  ],
});

L({
  slug: "entrypoint-cmd",
  title: "ENTRYPOINT 与 CMD",
  summary: "可执行入口与默认参数。",
  level: "进阶",
  track: "进阶",
  minutes: 9,
  official: "/reference/dockerfile/#entrypoint",
  blocks: [
    {
      type: "text",
      title: "组合方式",
      body: "ENTRYPOINT 固定主进程；CMD 提供默认参数。docker run 镜像后的参数会替换 CMD。用 exec 形式 JSON 数组，信号转发更正确。",
    },
    {
      type: "code",
      title: "exec 形式",
      lang: "dockerfile",
      code: `ENTRYPOINT ["nginx"]
CMD ["-g", "daemon off;"]
# run 覆盖 CMD：
# docker run mynginx -T`,
    },
    { type: "demo", kind: "entry-cmd", title: "动手：ENTRYPOINT + CMD" },
    quiz("ec", [
      {
        q: "推荐的 CMD 形式？",
        o: ["shell 字符串总是最好", "exec JSON 数组", "空 CMD 必须", "只能写 Windows"],
        a: 1,
        e: "信号与 PID1 更正确。",
      },
    ]),
  ],
});

// ===== 实战 =====
L({
  slug: "containerize-app",
  title: "容器化一个 Web 应用",
  summary: "从零 Dockerfile 到可访问。",
  level: "实战",
  track: "实战",
  minutes: 14,
  official: "/get-started/workshop/",
  blocks: [
    {
      type: "text",
      title: "步骤清单",
      body: "1) 确认本地能跑 2) 写 Dockerfile + .dockerignore 3) build 4) run 映射端口 5) 看 logs 6) 固化标签推送仓库。",
    },
    {
      type: "code",
      title: "端到端",
      lang: "bash",
      code: `docker build -t hello-api:1.0 .
docker run --rm -p 3000:3000 hello-api:1.0
curl -s localhost:3000/health
docker tag hello-api:1.0 myuser/hello-api:1.0
# docker push myuser/hello-api:1.0`,
    },
    { type: "demo", kind: "ship-app", title: "动手：容器化流水线" },
    quiz("ship", [
      {
        q: "推送前通常需要？",
        o: ["删掉本地镜像", "docker login + 正确 tag", "关闭网络", "改内核"],
        a: 1,
        e: "登录仓库并打远程标签。",
      },
    ]),
  ],
});

L({
  slug: "compose-fullstack",
  title: "Compose 全栈示例",
  summary: "web + api + db 一键环境。",
  level: "实战",
  track: "实战",
  minutes: 14,
  official: "/compose/gettingstarted/",
  blocks: [
    {
      type: "text",
      title: "本地全栈",
      body: "前端静态或 dev server、API、Postgres。开发用 bind mount；生产用 build 产物镜像。用 profiles 区分 dev/tools。",
    },
    {
      type: "code",
      title: "示意 compose",
      lang: "yaml",
      code: `services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: dev
    volumes: [pgdata:/var/lib/postgresql/data]
  api:
    build: ./api
    environment:
      DATABASE_URL: postgres://postgres:dev@db:5432/postgres
    ports: ["3000:3000"]
    depends_on: [db]
  web:
    build: ./web
    ports: ["8080:80"]
    depends_on: [api]
volumes:
  pgdata:`,
    },
    { type: "demo", kind: "fullstack", title: "动手：三服务拓扑" },
    quiz("fs", [
      {
        q: "db 是否必须 -p 到宿主？",
        o: ["必须", "开发调试可选；生产常不暴露", "禁止卷", "只能 host 网络"],
        a: 1,
        e: "内网访问即可，少暴露。",
      },
    ]),
  ],
});

L({
  slug: "healthcheck",
  title: "健康检查",
  summary: "HEALTHCHECK 与编排就绪。",
  level: "实战",
  track: "实战",
  minutes: 9,
  official: "/reference/dockerfile/#healthcheck",
  blocks: [
    {
      type: "text",
      title: "就绪 ≠ 启动",
      body: "进程在跑但端口未听、迁移未完成。HEALTHCHECK 或编排探针让依赖方等待 healthy。",
    },
    {
      type: "code",
      title: "Dockerfile HEALTHCHECK",
      lang: "dockerfile",
      code: `HEALTHCHECK --interval=10s --timeout=3s --retries=3 \\
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1`,
    },
    { type: "demo", kind: "health", title: "动手：健康状态机" },
    quiz("hc", [
      {
        q: "HEALTHCHECK 失败多次后状态？",
        o: ["healthy", "unhealthy", "deleted", "paused 一定"],
        a: 1,
        e: "标记 unhealthy。",
      },
    ]),
  ],
});

L({
  slug: "resources",
  title: "资源限制",
  summary: "CPU、内存与 OOM。",
  level: "实战",
  track: "实战",
  minutes: 8,
  official: "/engine/containers/resource_constraints/",
  blocks: [
    {
      type: "text",
      title: "别让一个容器拖垮宿主",
      body: "--memory、--cpus 限制资源。超内存可能 OOMKill。生产编排（K8s）用 requests/limits 同类概念。",
    },
    {
      type: "code",
      title: "限制示例",
      lang: "bash",
      code: `docker run -d --name hungry \\
  --memory=256m --memory-swap=256m \\
  --cpus=0.5 \\
  myapp`,
    },
    { type: "demo", kind: "resources", title: "动手：资源限额" },
    quiz("res", [
      {
        q: "内存超限常见结果？",
        o: ["自动扩容无限", "OOM kill", "变成 VM", "忽略"],
        a: 1,
        e: "内核 OOM killer。",
      },
    ]),
  ],
});

L({
  slug: "registry",
  title: "镜像仓库",
  summary: "Hub、私有仓库、tag/push/pull。",
  level: "实战",
  track: "实战",
  minutes: 10,
  official: "/docker-hub/",
  blocks: [
    {
      type: "text",
      title: "分发镜像",
      body: "docker.io 是默认 Hub。企业常用 GHCR、ECR、Harbor。命名：registry/user/name:tag。生产用不可变 tag 或 digest。",
    },
    {
      type: "code",
      title: "推送流程",
      lang: "bash",
      code: `docker login
docker tag myapp:1.0.0 myuser/myapp:1.0.0
docker push myuser/myapp:1.0.0
docker pull myuser/myapp:1.0.0`,
    },
    { type: "demo", kind: "registry", title: "动手：tag / push / pull" },
    quiz("reg", [
      {
        q: "docker push 需要？",
        o: ["仅本地 tag 成远程名并 login", "root 密码", "关闭 TLS 永远", "删掉容器"],
        a: 0,
        e: "正确远程引用 + 认证。",
      },
    ]),
  ],
});

L({
  slug: "debug-prod",
  title: "生产排查清单",
  summary: "起不来、502、磁盘、权限。",
  level: "实战",
  track: "实战",
  minutes: 10,
  official: "/engine/reference/commandline/logs/",
  blocks: [
    {
      type: "text",
      title: "系统化排查",
      body: "1) docker ps -a 退出码 2) logs 3) inspect 端口/挂载/环境 4) exec 进容器 5) 宿主防火墙/磁盘 6) 权限 USER 与卷属主。",
    },
    {
      type: "code",
      title: "清单命令",
      lang: "bash",
      code: `docker ps -a
docker logs --tail 200 api
docker inspect api
docker exec -it api sh
df -h
docker system df`,
    },
    { type: "demo", kind: "troubleshoot", title: "动手：故障树" },
    quiz("dbg", [
      {
        q: "容器秒退先看？",
        o: ["重装系统", "logs 与退出码", "删全部 volume", "改 DNS 随便"],
        a: 1,
        e: "日志与 ExitCode。",
      },
    ]),
  ],
});

// ===== 工程化 =====
L({
  slug: "security",
  title: "镜像与运行安全",
  summary: "非 root、最小镜像、扫描。",
  level: "实战",
  track: "工程化",
  minutes: 12,
  official: "/engine/security/",
  blocks: [
    {
      type: "text",
      title: "基线实践",
      body: "用官方精简基础镜像；USER 非 root；只读根文件系统（可行时）；无用 capability 丢掉；密钥运行时注入；CI 做漏洞扫描（Trivy 等）；固定 digest。",
    },
    {
      type: "code",
      title: "硬化片段",
      lang: "dockerfile",
      code: `FROM gcr.io/distroless/nodejs22-debian12
# 或 alpine + USER
USER nonroot
# run:
# --read-only --cap-drop=ALL`,
    },
    { type: "demo", kind: "security", title: "动手：安全检查表" },
    quiz("sec", [
      {
        q: "为何避免容器内 root？",
        o: ["更慢", "缩小逃逸后危害面", "Docker 禁止 root", "不能联网"],
        a: 1,
        e: "最小权限原则。",
      },
    ]),
  ],
});

L({
  slug: "ci-cd",
  title: "CI/CD 中的 Docker",
  summary: "build → test → push → deploy。",
  level: "实战",
  track: "工程化",
  minutes: 12,
  official: "/build/ci/",
  blocks: [
    {
      type: "text",
      title: "流水线骨架",
      body: "PR：build + 单测；main：打 git sha 标签 push；部署环境 pull 指定 digest。缓存 buildx / registry cache 加速。",
    },
    {
      type: "code",
      title: "GitHub Actions 片段",
      lang: "yaml",
      code: `- uses: docker/setup-buildx-action@v3
- uses: docker/login-action@v3
  with:
    username: \${{ secrets.DOCKER_USER }}
    password: \${{ secrets.DOCKER_PAT }}
- uses: docker/build-push-action@v6
  with:
    push: true
    tags: myuser/app:\${{ github.sha }}`,
    },
    { type: "demo", kind: "pipeline", title: "动手：流水线阶段" },
    quiz("ci", [
      {
        q: "生产部署标签更推荐？",
        o: ["永远 latest", "git sha / 版本 + digest", "random", "未打 tag"],
        a: 1,
        e: "可追溯、可回滚。",
      },
    ]),
  ],
});

L({
  slug: "prod-patterns",
  title: "生产模式",
  summary: "重启策略、日志、只读、编排。",
  level: "实战",
  track: "工程化",
  minutes: 11,
  official: "/engine/containers/start-containers-automatically/",
  blocks: [
    {
      type: "text",
      title: "上线检查单",
      body: "--restart=unless-stopped；日志驱动与轮转；健康检查；资源限制；配置与密钥外置；多副本与滚动更新交给 Swarm/K8s/云服务。",
    },
    {
      type: "code",
      title: "生产 run 示意",
      lang: "bash",
      code: `docker run -d --name api \\
  --restart=unless-stopped \\
  --memory=512m --cpus=1 \\
  -p 3000:3000 \\
  --env-file /etc/app/env \\
  myuser/api:1.4.2`,
    },
    { type: "demo", kind: "prod-checklist", title: "动手：上线检查" },
    quiz("prod", [
      {
        q: "unless-stopped 含义？",
        o: ["从不重启", "异常退出自动重启，除非手动 stop", "忽略信号", "仅周一"],
        a: 1,
        e: "手动 stop 后不自动起。",
      },
    ]),
  ],
});

L({
  slug: "interview",
  title: "面试串讲",
  summary: "高频概念串联自检。",
  level: "实战",
  track: "工程化",
  minutes: 12,
  official: "/get-started/docker-overview/",
  blocks: [
    {
      type: "text",
      title: "能讲清楚这些就算过关",
      body: "镜像 vs 容器；分层缓存；Dockerfile 最佳实践；卷与网络；Compose 场景；多阶段；与 VM/K8s 关系；安全基线。用本站测验 + 工坊闯关巩固。",
    },
    {
      type: "code",
      title: "30 秒口述提纲",
      lang: "text",
      code: `镜像=分层只读模板 / 容器=运行实例
数据→Volume  互通→User bridge DNS
构建→缓存友好 + 多阶段
编排→Compose 本地 / K8s 生产
安全→非 root + 小镜像 + 扫漏洞 + 密钥外置`,
    },
    { type: "demo", kind: "interview-board", title: "动手：知识点闪卡" },
    quiz("iv", [
      {
        q: "K8s 与 Docker 关系（当代）？",
        o: ["K8s 只能用 Docker Desktop", "K8s 编排容器；镜像规范兼容 OCI", "互相替代无关", "禁止 CI 用镜像"],
        a: 1,
        e: "编排层 vs 镜像/运行时。",
      },
      {
        q: "容器删了数据库文件还在？",
        o: ["一定在可写层", "若在 volume 则在", "永远在镜像", "在 EXPOSE"],
        a: 1,
        e: "持久化靠卷。",
      },
    ]),
  ],
});

// ===== 官方对齐 reference =====
const refs = [
  ["ref-cli-run", "CLI: container run", "/reference/cli/docker/container/run/", "run 全参数索引"],
  ["ref-cli-build", "CLI: build", "/reference/cli/docker/build/", "buildx 与经典 build"],
  ["ref-dockerfile", "Dockerfile 参考", "/reference/dockerfile/", "全部指令语义"],
  ["ref-compose-file", "Compose 文件", "/compose/compose-file/", "spec 字段"],
  ["ref-network", "网络驱动", "/engine/network/drivers/", "bridge/host/none/overlay"],
  ["ref-storage", "存储概览", "/engine/storage/", "volume/bind/tmpfs"],
  ["ref-buildkit", "BuildKit", "/build/buildkit/", "现代构建引擎"],
  ["ref-context", "Context 与构建", "/build/building/context/", "上下文细节"],
  ["ref-multi-platform", "多架构镜像", "/build/building/multi-platform/", "arm64/amd64"],
  ["ref-scout", "镜像分析", "/scout/", "漏洞与供应链"],
  ["ref-desktop", "Docker Desktop", "/desktop/", "桌面发行版"],
  ["ref-rootless", "Rootless 模式", "/engine/security/rootless/", "非 root 守护进程"],
];

for (const [slug, title, official, summary] of refs) {
  L({
    slug,
    title,
    summary,
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official,
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: `${summary}。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。`,
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: `官方文档: https://docs.docker.com${official}\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。`,
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      quiz(slug.replace(/-/g, "").slice(0, 6), [
        {
          q: "官方文档角色？",
          o: ["可被本站完全替代", "权威规范与完整 API", "仅营销", "仅中文论坛"],
          a: 1,
          e: "以官方为权威，本站重实践。",
        },
      ]),
    ],
  });
}

// helpers footer for lessons.ts
function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}

function serBlock(b) {
  if (b.type === "text") {
    return `      {\n        type: "text",\n        title: ${JSON.stringify(b.title)},\n        body: ${JSON.stringify(b.body)},\n      }`;
  }
  if (b.type === "code") {
    return `      {\n        type: "code",\n        title: ${JSON.stringify(b.title)},\n        lang: ${JSON.stringify(b.lang)},\n        code: ${JSON.stringify(b.code)},\n      }`;
  }
  if (b.type === "tip") {
    return `      {\n        type: "tip",\n        body: ${JSON.stringify(b.body)},\n      }`;
  }
  if (b.type === "demo") {
    return `      { type: "demo", kind: "${b.kind}", title: ${JSON.stringify(b.title)} }`;
  }
  if (b.type === "quiz") {
    return `      ${JSON.stringify(b, null, 2).replace(/\n/g, "\n      ")}`;
  }
  return "null";
}

function serLesson(l) {
  const fmt = l.format ? `\n    format: ${JSON.stringify(l.format)},` : "";
  const blocks = l.blocks.map(serBlock).join(",\n");
  return `  {
    slug: ${JSON.stringify(l.slug)},
    title: ${JSON.stringify(l.title)},
    summary: ${JSON.stringify(l.summary)},
    level: ${JSON.stringify(l.level)},
    track: ${JSON.stringify(l.track)},${fmt}
    minutes: ${l.minutes},
    official: ${JSON.stringify(l.official)},
    blocks: [
${blocks}
    ],
  }`;
}

const header = `export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explain: string;
};

export type DemoKind =
  | "container-run"
  | "env-compare"
  | "cli-help"
  | "image-layers"
  | "lifecycle"
  | "run-flags"
  | "debug-exec"
  | "dockerfile-build"
  | "build-cache"
  | "port-map"
  | "env-inject"
  | "prune"
  | "volume"
  | "bind-mount"
  | "network"
  | "multi-stage"
  | "context-size"
  | "compose-up"
  | "compose-stack"
  | "entry-cmd"
  | "ship-app"
  | "fullstack"
  | "health"
  | "resources"
  | "registry"
  | "troubleshoot"
  | "security"
  | "pipeline"
  | "prod-checklist"
  | "interview-board";

export type LessonBlock =
  | { type: "text"; title?: string; body: string }
  | { type: "code"; title?: string; lang?: string; code: string }
  | { type: "tip"; body: string }
  | { type: "demo"; kind: DemoKind; title: string; hint?: string }
  | { type: "quiz"; questions: QuizQuestion[] };

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  level: "入门" | "进阶" | "实战";
  track: "基础" | "进阶" | "实战" | "工程化" | "官方对齐";
  format?: "course" | "reference";
  minutes: number;
  /** docs.docker.com 路径 */
  official?: string;
  blocks: LessonBlock[];
};

export const LESSONS: Lesson[] = [
${lessons.map(serLesson).join(",\n")}
];

export const TRACKS = ["基础", "进阶", "实战", "工程化", "官方对齐"] as const;

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

export function getLessonIndex(slug: string): number {
  return LESSONS.findIndex((l) => l.slug === slug);
}

export function getAdjacent(slug: string): { prev?: Lesson; next?: Lesson } {
  const i = getLessonIndex(slug);
  if (i < 0) return {};
  return {
    prev: i > 0 ? LESSONS[i - 1] : undefined,
    next: i < LESSONS.length - 1 ? LESSONS[i + 1] : undefined,
  };
}

export function getLessonsByTrack(track: Lesson["track"]) {
  return LESSONS.filter((l) => l.track === track);
}

export function getAllQuizQuestions(): Array<
  QuizQuestion & { lessonSlug: string; lessonTitle: string }
> {
  const out: Array<QuizQuestion & { lessonSlug: string; lessonTitle: string }> = [];
  for (const lesson of LESSONS) {
    for (const block of lesson.blocks) {
      if (block.type === "quiz") {
        for (const q of block.questions) {
          out.push({ ...q, lessonSlug: lesson.slug, lessonTitle: lesson.title });
        }
      }
    }
  }
  return out;
}

export function isCourseLesson(l: Lesson): boolean {
  if (l.format === "reference") return false;
  if (l.format === "course") return true;
  return l.track !== "官方对齐";
}

export function getCourseLessons(): Lesson[] {
  return LESSONS.filter(isCourseLesson);
}
`;

fs.writeFileSync(path.join(root, "src/data/lessons.ts"), header);
console.log("lessons", lessons.length, "course", lessons.filter((l) => l.track !== "官方对齐").length);
