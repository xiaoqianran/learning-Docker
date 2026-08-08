import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/CodeBlock";

const PRESETS = [
  {
    id: "node-api",
    title: "Node API",
    summary: "生产依赖 + 非 root",
    dockerfile: `FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["node", "server.js"]`,
  },
  {
    id: "multi-stage",
    title: "多阶段前端",
    summary: "build → nginx 静态",
    dockerfile: `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80`,
  },
  {
    id: "python",
    title: "Python 服务",
    summary: "uvicorn 最小例",
    dockerfile: `FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
  },
  {
    id: "compose",
    title: "Compose 片段",
    summary: "api + db",
    dockerfile: `services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: secret
    volumes:
      - pgdata:/var/lib/postgresql/data
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://postgres:secret@db:5432/postgres
    depends_on:
      - db
volumes:
  pgdata:`,
  },
] as const;

export const Route = createFileRoute("/playground")({
  component: PlaygroundPage,
});

function PlaygroundPage() {
  const [activeId, setActiveId] = useState<string>(PRESETS[0].id);
  const preset = useMemo(
    () => PRESETS.find((p) => p.id === activeId) ?? PRESETS[0],
    [activeId],
  );
  const [text, setText] = useState<string>(preset.dockerfile);
  const [built, setBuilt] = useState(false);

  function select(id: string) {
    const p = PRESETS.find((x) => x.id === id) ?? PRESETS[0];
    setActiveId(id);
    setText(p.dockerfile);
    setBuilt(false);
  }

  const lang = preset.id === "compose" ? "yaml" : "dockerfile";
  const tips = analyzeDockerfile(text, lang);

  return (
    <div className="mx-auto max-w-4xl pb-16">
      <header className="mb-5">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
          <Code2 className="h-3.5 w-3.5" />
          实验室
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          Dockerfile / Compose 实验室
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          选择预设，改配方，查看静态分析提示。不在浏览器内真构建，命令可复制到本机 Docker。
        </p>
      </header>

      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => select(p.id)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              activeId === p.id
                ? "bg-primary text-primary-fg"
                : "bg-surface-3 text-muted hover:text-fg",
            )}
          >
            {p.title}
          </button>
        ))}
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm">
          <span className="font-medium text-fg">{preset.title}</span>
          <span className="text-muted"> · {preset.summary}</span>
        </div>
        <Button size="sm" onClick={() => setBuilt(true)} disabled={lang === "yaml"}>
          模拟 build
        </Button>
      </div>

      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setBuilt(false);
        }}
        rows={16}
        spellCheck={false}
        className="w-full rounded-xl border border-border bg-code-bg p-4 font-mono text-[13px] leading-relaxed text-code-fg"
      />

      {built ? (
        <div className="mt-3 rounded-lg border border-primary/30 bg-primary-soft px-3 py-2 text-sm text-fg">
          模拟构建成功 → 标签{" "}
          <code className="font-mono text-primary">local/{preset.id}:dev</code>
          （未真正调用 daemon）
        </div>
      ) : null}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-subtle">静态检查</p>
          <ul className="mt-2 space-y-1.5">
            {tips.map((t) => (
              <li key={t} className="text-sm text-muted">
                · {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-surface p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-subtle">本机命令</p>
          <div className="mt-2">
            <CodeBlock
              lang="bash"
              title="复制到终端"
              code={
                lang === "yaml"
                  ? "docker compose -f compose.yaml up -d --build"
                  : `docker build -t local/${preset.id}:dev .\ndocker run --rm -p 3000:3000 local/${preset.id}:dev`
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function analyzeDockerfile(text: string, lang: string): string[] {
  if (lang === "yaml") {
    const tips = ["Compose：用服务名互访", "敏感信息用 env_file / secrets"];
    if (!text.includes("services:")) tips.push("缺少 services: 根字段");
    if (text.includes("latest")) tips.push("避免依赖 latest，固定次要版本更稳");
    return tips;
  }
  const tips: string[] = [];
  if (!/^FROM /m.test(text)) tips.push("需要 FROM 基础镜像");
  if (!/CMD|ENTRYPOINT/.test(text)) tips.push("建议设置 CMD 或 ENTRYPOINT");
  if (/USER\s+root/i.test(text)) tips.push("尽量避免以 root 运行");
  if (!/USER /m.test(text)) tips.push("可考虑添加非 root USER");
  if (/ADD /.test(text)) tips.push("多数场景优先 COPY 而非 ADD");
  if (text.includes("npm install") && !text.includes("package")) {
    tips.push("安装依赖前先复制 package 清单以利用缓存");
  }
  if (tips.length === 0) tips.push("结构看起来不错，记得配 .dockerignore");
  return tips;
}
