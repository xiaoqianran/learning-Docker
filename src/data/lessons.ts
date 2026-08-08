export type QuizQuestion = {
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
  {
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
        code: "# 拉取并运行官方 hello-world\ndocker run hello-world\n\n# 后台跑 Nginx，映射本机 8080 → 容器 80\ndocker run -d --name web -p 8080:80 nginx:alpine",
      },
      { type: "demo", kind: "container-run", title: "动手：运行第一个容器" },
      {
        type: "tip",
        body: "镜像 = 只读模板；容器 = 镜像的可写运行实例。同一镜像可启动多个容器。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "intro1",
            "question": "Docker 容器与虚拟机最大区别？",
            "options": [
              "容器更重",
              "容器共享宿主内核",
              "容器必须装完整 Guest OS",
              "只能跑 Linux 桌面"
            ],
            "answer": 1,
            "explain": "容器是进程级隔离，共享宿主内核。"
          },
          {
            "id": "intro2",
            "question": "镜像与容器关系？",
            "options": [
              "容器是镜像的模板",
              "镜像是容器的只读模板",
              "二者完全相同",
              "镜像只能本地建"
            ],
            "answer": 1,
            "explain": "镜像只读；容器是可写运行实例。"
          }
        ]
      }
    ],
  },
  {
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
        code: "# 开发\ndocker compose up web\n\n# CI\ndocker build -t app:$CI_SHA .\ndocker run --rm app:$CI_SHA npm test\n\n# 生产（示意）\ndocker run -d --restart=always -e NODE_ENV=production app:1.2.3",
      },
      { type: "demo", kind: "env-compare", title: "动手：环境一致性示意" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "why1",
            "question": "容器最常解决的问题？",
            "options": [
              "替代 Git",
              "环境不一致",
              "写前端 CSS",
              "加密硬盘"
            ],
            "answer": 1,
            "explain": "交付与环境一致性是核心价值。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker version\ndocker info\ndocker context ls\n# 看本机已有镜像 / 容器\ndocker images\ndocker ps -a",
      },
      { type: "demo", kind: "cli-help", title: "动手：命令地图" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "cli1",
            "question": "docker CLI 默认和谁通信？",
            "options": [
              "Kubernetes API",
              "dockerd",
              "Nginx",
              "systemd 仅"
            ],
            "answer": 1,
            "explain": "客户端 → Docker daemon。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker pull nginx:alpine\ndocker image ls\ndocker image inspect nginx:alpine\ndocker history nginx:alpine\n# 用 digest 固定版本（生产推荐）\ndocker pull nginx@sha256:...",
      },
      { type: "demo", kind: "image-layers", title: "动手：镜像分层" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "img1",
            "question": "镜像层的主要好处？",
            "options": [
              "加密",
              "构建缓存与共享",
              "自动写测试",
              "替代 DNS"
            ],
            "answer": 1,
            "explain": "层可缓存、可在镜像间共享。"
          },
          {
            "id": "img2",
            "question": "生产更稳的引用方式？",
            "options": [
              "latest 标签",
              "digest（sha256）",
              "随机名",
              "只用 ID 前 3 位"
            ],
            "answer": 1,
            "explain": "digest 不可变。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker create --name box alpine sleep 3600\ndocker start box\ndocker stop box\ndocker start box\ndocker rm -f box   # 强制停并删",
      },
      { type: "demo", kind: "lifecycle", title: "动手：生命周期" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "ctr1",
            "question": "容器默认可写层删除后？",
            "options": [
              "自动备份到云",
              "数据丢失（除非 volume）",
              "写入镜像",
              "变成虚拟机"
            ],
            "answer": 1,
            "explain": "持久数据请用 volume / bind。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker run -d \\\n  --name api \\\n  -p 3000:3000 \\\n  -e NODE_ENV=production \\\n  -e PORT=3000 \\\n  --restart unless-stopped \\\n  myapp:1.0.0",
      },
      { type: "demo", kind: "run-flags", title: "动手：拼一条 docker run" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "run1",
            "question": "-p 8080:80 含义？",
            "options": [
              "容器 8080→宿主 80",
              "宿主 8080→容器 80",
              "两个都 8080",
              "仅防火墙"
            ],
            "answer": 1,
            "explain": "宿主端口:容器端口。"
          },
          {
            "id": "run2",
            "question": "--rm 作用？",
            "options": [
              "删除镜像",
              "容器退出后自动删除",
              "强制 kill",
              "重置网络"
            ],
            "answer": 1,
            "explain": "临时容器常用 --rm。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker logs -f --tail 100 web\ndocker exec -it web sh\ndocker inspect web --format '{{.NetworkSettings.IPAddress}}'\ndocker stats --no-stream",
      },
      { type: "demo", kind: "debug-exec", title: "动手：模拟 logs / exec" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "log1",
            "question": "应用日志推荐写到？",
            "options": [
              "容器内随机文件且不挂卷",
              "stdout/stderr",
              "仅邮件",
              "宿主 /tmp 乱写"
            ],
            "answer": 1,
            "explain": "便于 docker logs 与采集。"
          }
        ]
      }
    ],
  },
  {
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
        code: "FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nENV NODE_ENV=production\nEXPOSE 3000\nUSER node\nCMD [\"node\", \"server.js\"]",
      },
      { type: "demo", kind: "dockerfile-build", title: "动手：逐步「构建」Dockerfile" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "df1",
            "question": "COPY 与 ADD 更推荐？",
            "options": [
              "ADD 总是更好",
              "多数场景用 COPY",
              "二者禁用",
              "只能 ADD URL"
            ],
            "answer": 1,
            "explain": "COPY 意图更清晰；ADD 有解压等副作用。"
          },
          {
            "id": "df2",
            "question": "CMD 的典型用途？",
            "options": [
              "编译内核",
              "容器默认启动命令",
              "删除层",
              "声明卷"
            ],
            "answer": 1,
            "explain": "默认进程命令。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker build -t myapp:1.0.0 -t myapp:latest .\ndocker build --build-arg NODE_ENV=production -t myapp:prod .\ndocker build --no-cache -t myapp:debug .",
      },
      { type: "demo", kind: "build-cache", title: "动手：缓存命中模拟" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "bld1",
            "question": "为何先 COPY package.json 再 COPY 源码？",
            "options": [
              "好看",
              "利用层缓存加速依赖安装",
              "减小基础镜像",
              "跳过 FROM"
            ],
            "answer": 1,
            "explain": "依赖层可在源码变更时复用。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker run -d -p 8080:80 nginx:alpine\n# 仅本机回环\ndocker run -d -p 127.0.0.1:8080:80 nginx:alpine\n# 随机宿主端口\ndocker run -d -P nginx:alpine\ndocker port <container>",
      },
      { type: "demo", kind: "port-map", title: "动手：端口映射" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "port1",
            "question": "EXPOSE 80 是否自动打开宿主 80？",
            "options": [
              "是",
              "否，需要 -p",
              "仅 IPv6",
              "仅 Swarm"
            ],
            "answer": 1,
            "explain": "需显式 publish。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker run -e DATABASE_URL=postgres://... myapp\ndocker run --env-file .env.prod myapp\n# Dockerfile\n# ENV NODE_ENV=production",
      },
      { type: "demo", kind: "env-inject", title: "动手：环境变量" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "env1",
            "question": "密钥放镜像层的风险？",
            "options": [
              "更快",
              "历史层可被导出泄露",
              "自动轮换",
              "无风险"
            ],
            "answer": 1,
            "explain": "层可 docker history / 导出。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker container prune\ndocker image prune\ndocker volume prune   # 危险：删未使用卷\ndocker system df\ndocker system prune -a --volumes  # 更危险，慎用",
      },
      { type: "demo", kind: "prune", title: "动手：清理模拟" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "prn1",
            "question": "volume prune 风险？",
            "options": [
              "无",
              "可能删掉未挂载但仍需的数据卷",
              "只删镜像",
              "只关 daemon"
            ],
            "answer": 1,
            "explain": "未连接容器的卷也会删。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker volume create pgdata\ndocker run -d --name db \\\n  -v pgdata:/var/lib/postgresql/data \\\n  -e POSTGRES_PASSWORD=secret \\\n  postgres:16-alpine\ndocker volume ls\ndocker volume inspect pgdata",
      },
      { type: "demo", kind: "volume", title: "动手：卷与数据持久" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "vol1",
            "question": "命名卷默认生命周期？",
            "options": [
              "随容器删",
              "独立于容器，需显式删",
              "每天清空",
              "只读"
            ],
            "answer": 1,
            "explain": "卷独立管理。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker run --rm -it \\\n  -v \"$PWD\":/app \\\n  -w /app \\\n  node:22-alpine sh\n# Compose\n# volumes:\n#   - ./src:/app/src",
      },
      { type: "demo", kind: "bind-mount", title: "动手：bind vs volume" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "bind1",
            "question": "bind mount 典型场景？",
            "options": [
              "生产密钥唯一方案",
              "本地开发同步代码",
              "替代镜像",
              "只用于 Windows"
            ],
            "answer": 1,
            "explain": "开发同步最常见。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker network create appnet\ndocker run -d --name db --network appnet postgres:16-alpine\ndocker run -d --name api --network appnet -p 3000:3000 myapi\n# api 内连接：postgres://db:5432/...",
      },
      { type: "demo", kind: "network", title: "动手：网络与服务发现" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "net1",
            "question": "自定义 bridge 的好处？",
            "options": [
              "自动 HTTPS",
              "容器名 DNS 解析",
              "免装 Docker",
              "只支持 UDP"
            ],
            "answer": 1,
            "explain": "内置 DNS 用服务名访问。"
          }
        ]
      }
    ],
  },
  {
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
        code: "FROM node:22-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:22-alpine AS runner\nWORKDIR /app\nENV NODE_ENV=production\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY --from=build /app/dist ./dist\nUSER node\nCMD [\"node\", \"dist/server.js\"]",
      },
      { type: "demo", kind: "multi-stage", title: "动手：阶段与最终体积" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "ms1",
            "question": "多阶段构建主要目的？",
            "options": [
              "更多层好看",
              "分离构建与运行，缩小镜像",
              "必须用 Ubuntu",
              "禁用缓存"
            ],
            "answer": 1,
            "explain": "runtime 不带工具链。"
          }
        ]
      }
    ],
  },
  {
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
        code: "node_modules\n.git\n.env\n.env.*\ndist\ncoverage\n*.md\n.DS_Store",
      },
      { type: "demo", kind: "context-size", title: "动手：上下文体积" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "ign1",
            "question": ".dockerignore 作用？",
            "options": [
              "运行时防火墙",
              "排除构建上下文文件",
              "替代 Dockerfile",
              "仅 CI 用"
            ],
            "answer": 1,
            "explain": "减小/净化 build context。"
          }
        ]
      }
    ],
  },
  {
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
        code: "services:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"8080:80\"\n    volumes:\n      - ./html:/usr/share/nginx/html:ro\n  redis:\n    image: redis:7-alpine",
      },
      { type: "demo", kind: "compose-up", title: "动手：Compose 起停" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "cmp1",
            "question": "compose up -d 含义？",
            "options": [
              "删除全部",
              "后台创建并启动服务",
              "仅构建",
              "进入 shell"
            ],
            "answer": 1,
            "explain": "detached 启动栈。"
          }
        ]
      }
    ],
  },
  {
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
        code: "services:\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_PASSWORD: secret\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U postgres\"]\n      interval: 5s\n      retries: 5\n  api:\n    build: .\n    ports:\n      - \"3000:3000\"\n    environment:\n      DATABASE_URL: postgres://postgres:secret@db:5432/postgres\n    depends_on:\n      db:\n        condition: service_healthy\nvolumes:\n  pgdata:",
      },
      { type: "demo", kind: "compose-stack", title: "动手：多服务依赖" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "cmps1",
            "question": "depends_on  alone 是否保证 DB 可接受连接？",
            "options": [
              "保证",
              "不保证，需 healthcheck/重试",
              "保证事务",
              "仅 IPv6"
            ],
            "answer": 1,
            "explain": "进程起来≠就绪。"
          }
        ]
      }
    ],
  },
  {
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
        code: "ENTRYPOINT [\"nginx\"]\nCMD [\"-g\", \"daemon off;\"]\n# run 覆盖 CMD：\n# docker run mynginx -T",
      },
      { type: "demo", kind: "entry-cmd", title: "动手：ENTRYPOINT + CMD" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "ec1",
            "question": "推荐的 CMD 形式？",
            "options": [
              "shell 字符串总是最好",
              "exec JSON 数组",
              "空 CMD 必须",
              "只能写 Windows"
            ],
            "answer": 1,
            "explain": "信号与 PID1 更正确。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker build -t hello-api:1.0 .\ndocker run --rm -p 3000:3000 hello-api:1.0\ncurl -s localhost:3000/health\ndocker tag hello-api:1.0 myuser/hello-api:1.0\n# docker push myuser/hello-api:1.0",
      },
      { type: "demo", kind: "ship-app", title: "动手：容器化流水线" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "ship1",
            "question": "推送前通常需要？",
            "options": [
              "删掉本地镜像",
              "docker login + 正确 tag",
              "关闭网络",
              "改内核"
            ],
            "answer": 1,
            "explain": "登录仓库并打远程标签。"
          }
        ]
      }
    ],
  },
  {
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
        code: "services:\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_PASSWORD: dev\n    volumes: [pgdata:/var/lib/postgresql/data]\n  api:\n    build: ./api\n    environment:\n      DATABASE_URL: postgres://postgres:dev@db:5432/postgres\n    ports: [\"3000:3000\"]\n    depends_on: [db]\n  web:\n    build: ./web\n    ports: [\"8080:80\"]\n    depends_on: [api]\nvolumes:\n  pgdata:",
      },
      { type: "demo", kind: "fullstack", title: "动手：三服务拓扑" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "fs1",
            "question": "db 是否必须 -p 到宿主？",
            "options": [
              "必须",
              "开发调试可选；生产常不暴露",
              "禁止卷",
              "只能 host 网络"
            ],
            "answer": 1,
            "explain": "内网访问即可，少暴露。"
          }
        ]
      }
    ],
  },
  {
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
        code: "HEALTHCHECK --interval=10s --timeout=3s --retries=3 \\\n  CMD wget -qO- http://127.0.0.1:3000/health || exit 1",
      },
      { type: "demo", kind: "health", title: "动手：健康状态机" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "hc1",
            "question": "HEALTHCHECK 失败多次后状态？",
            "options": [
              "healthy",
              "unhealthy",
              "deleted",
              "paused 一定"
            ],
            "answer": 1,
            "explain": "标记 unhealthy。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker run -d --name hungry \\\n  --memory=256m --memory-swap=256m \\\n  --cpus=0.5 \\\n  myapp",
      },
      { type: "demo", kind: "resources", title: "动手：资源限额" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "res1",
            "question": "内存超限常见结果？",
            "options": [
              "自动扩容无限",
              "OOM kill",
              "变成 VM",
              "忽略"
            ],
            "answer": 1,
            "explain": "内核 OOM killer。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker login\ndocker tag myapp:1.0.0 myuser/myapp:1.0.0\ndocker push myuser/myapp:1.0.0\ndocker pull myuser/myapp:1.0.0",
      },
      { type: "demo", kind: "registry", title: "动手：tag / push / pull" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "reg1",
            "question": "docker push 需要？",
            "options": [
              "仅本地 tag 成远程名并 login",
              "root 密码",
              "关闭 TLS 永远",
              "删掉容器"
            ],
            "answer": 0,
            "explain": "正确远程引用 + 认证。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker ps -a\ndocker logs --tail 200 api\ndocker inspect api\ndocker exec -it api sh\ndf -h\ndocker system df",
      },
      { type: "demo", kind: "troubleshoot", title: "动手：故障树" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "dbg1",
            "question": "容器秒退先看？",
            "options": [
              "重装系统",
              "logs 与退出码",
              "删全部 volume",
              "改 DNS 随便"
            ],
            "answer": 1,
            "explain": "日志与 ExitCode。"
          }
        ]
      }
    ],
  },
  {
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
        code: "FROM gcr.io/distroless/nodejs22-debian12\n# 或 alpine + USER\nUSER nonroot\n# run:\n# --read-only --cap-drop=ALL",
      },
      { type: "demo", kind: "security", title: "动手：安全检查表" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "sec1",
            "question": "为何避免容器内 root？",
            "options": [
              "更慢",
              "缩小逃逸后危害面",
              "Docker 禁止 root",
              "不能联网"
            ],
            "answer": 1,
            "explain": "最小权限原则。"
          }
        ]
      }
    ],
  },
  {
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
        code: "- uses: docker/setup-buildx-action@v3\n- uses: docker/login-action@v3\n  with:\n    username: ${{ secrets.DOCKER_USER }}\n    password: ${{ secrets.DOCKER_PAT }}\n- uses: docker/build-push-action@v6\n  with:\n    push: true\n    tags: myuser/app:${{ github.sha }}",
      },
      { type: "demo", kind: "pipeline", title: "动手：流水线阶段" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "ci1",
            "question": "生产部署标签更推荐？",
            "options": [
              "永远 latest",
              "git sha / 版本 + digest",
              "random",
              "未打 tag"
            ],
            "answer": 1,
            "explain": "可追溯、可回滚。"
          }
        ]
      }
    ],
  },
  {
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
        code: "docker run -d --name api \\\n  --restart=unless-stopped \\\n  --memory=512m --cpus=1 \\\n  -p 3000:3000 \\\n  --env-file /etc/app/env \\\n  myuser/api:1.4.2",
      },
      { type: "demo", kind: "prod-checklist", title: "动手：上线检查" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "prod1",
            "question": "unless-stopped 含义？",
            "options": [
              "从不重启",
              "异常退出自动重启，除非手动 stop",
              "忽略信号",
              "仅周一"
            ],
            "answer": 1,
            "explain": "手动 stop 后不自动起。"
          }
        ]
      }
    ],
  },
  {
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
        code: "镜像=分层只读模板 / 容器=运行实例\n数据→Volume  互通→User bridge DNS\n构建→缓存友好 + 多阶段\n编排→Compose 本地 / K8s 生产\n安全→非 root + 小镜像 + 扫漏洞 + 密钥外置",
      },
      { type: "demo", kind: "interview-board", title: "动手：知识点闪卡" },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "iv1",
            "question": "K8s 与 Docker 关系（当代）？",
            "options": [
              "K8s 只能用 Docker Desktop",
              "K8s 编排容器；镜像规范兼容 OCI",
              "互相替代无关",
              "禁止 CI 用镜像"
            ],
            "answer": 1,
            "explain": "编排层 vs 镜像/运行时。"
          },
          {
            "id": "iv2",
            "question": "容器删了数据库文件还在？",
            "options": [
              "一定在可写层",
              "若在 volume 则在",
              "永远在镜像",
              "在 EXPOSE"
            ],
            "answer": 1,
            "explain": "持久化靠卷。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-cli-run",
    title: "CLI: container run",
    summary: "run 全参数索引",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/reference/cli/docker/container/run/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "run 全参数索引。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/reference/cli/docker/container/run/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refcli1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-cli-build",
    title: "CLI: build",
    summary: "buildx 与经典 build",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/reference/cli/docker/build/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "buildx 与经典 build。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/reference/cli/docker/build/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refcli1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-dockerfile",
    title: "Dockerfile 参考",
    summary: "全部指令语义",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/reference/dockerfile/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "全部指令语义。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/reference/dockerfile/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refdoc1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-compose-file",
    title: "Compose 文件",
    summary: "spec 字段",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/compose/compose-file/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "spec 字段。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/compose/compose-file/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refcom1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-network",
    title: "网络驱动",
    summary: "bridge/host/none/overlay",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/engine/network/drivers/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "bridge/host/none/overlay。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/engine/network/drivers/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refnet1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-storage",
    title: "存储概览",
    summary: "volume/bind/tmpfs",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/engine/storage/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "volume/bind/tmpfs。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/engine/storage/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refsto1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-buildkit",
    title: "BuildKit",
    summary: "现代构建引擎",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/build/buildkit/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "现代构建引擎。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/build/buildkit/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refbui1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-context",
    title: "Context 与构建",
    summary: "上下文细节",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/build/building/context/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "上下文细节。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/build/building/context/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refcon1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-multi-platform",
    title: "多架构镜像",
    summary: "arm64/amd64",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/build/building/multi-platform/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "arm64/amd64。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/build/building/multi-platform/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refmul1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-scout",
    title: "镜像分析",
    summary: "漏洞与供应链",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/scout/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "漏洞与供应链。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/scout/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refsco1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-desktop",
    title: "Docker Desktop",
    summary: "桌面发行版",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/desktop/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "桌面发行版。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/desktop/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refdes1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  },
  {
    slug: "ref-rootless",
    title: "Rootless 模式",
    summary: "非 root 守护进程",
    level: "进阶",
    track: "官方对齐",
    format: "reference",
    minutes: 6,
    official: "/engine/security/rootless/",
    blocks: [
      {
        type: "text",
        title: "对照官方",
        body: "非 root 守护进程。本卡片指向 docs.docker.com 权威页；动手练习请回到主修路径对应课。",
      },
      {
        type: "code",
        title: "快速入口",
        lang: "text",
        code: "官方文档: https://docs.docker.com/engine/security/rootless/\n主站学习: 按侧边栏「基础→进阶→实战→工程化」顺序。",
      },
      {
        type: "tip",
        body: "知识卡片不阻塞结业；主修课测验 ≥80% 才算掌握。",
      },
      {
        "type": "quiz",
        "questions": [
          {
            "id": "refroo1",
            "question": "官方文档角色？",
            "options": [
              "可被本站完全替代",
              "权威规范与完整 API",
              "仅营销",
              "仅中文论坛"
            ],
            "answer": 1,
            "explain": "以官方为权威，本站重实践。"
          }
        ]
      }
    ],
  }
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
