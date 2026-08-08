import { useMemo, useState, type ReactNode } from "react";
import type { DemoKind } from "@/data/lessons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Box,
  Check,
  Container,
  Layers,
  Network,
  Play,
  Square,
  Trash2,
} from "lucide-react";

export function InteractiveDemo({
  kind,
  title,
  hint,
}: {
  kind: DemoKind;
  title: string;
  hint?: string;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-soft">
      <div className="border-b border-border px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">
          交互 Demo · 模拟器
        </p>
        <h3 className="mt-0.5 font-display text-base font-semibold text-fg">{title}</h3>
        {hint ? <p className="mt-1 text-sm text-muted">{hint}</p> : null}
      </div>
      <div className="p-4 sm:p-5">
        <DemoBody kind={kind} />
        <p className="mt-4 text-xs text-subtle">
          浏览器内模拟，帮助建立心智模型；真实环境请用本机 Docker 验证命令。
        </p>
      </div>
    </section>
  );
}

function DemoBody({ kind }: { kind: DemoKind }) {
  switch (kind) {
    case "container-run":
      return <ContainerRunDemo />;
    case "env-compare":
      return <EnvCompareDemo />;
    case "cli-help":
      return <CliHelpDemo />;
    case "image-layers":
      return <ImageLayersDemo />;
    case "lifecycle":
      return <LifecycleDemo />;
    case "run-flags":
      return <RunFlagsDemo />;
    case "debug-exec":
      return <DebugExecDemo />;
    case "dockerfile-build":
      return <DockerfileBuildDemo />;
    case "build-cache":
      return <BuildCacheDemo />;
    case "port-map":
      return <PortMapDemo />;
    case "env-inject":
      return <EnvInjectDemo />;
    case "prune":
      return <PruneDemo />;
    case "volume":
      return <VolumeDemo />;
    case "bind-mount":
      return <BindMountDemo />;
    case "network":
      return <NetworkDemo />;
    case "multi-stage":
      return <MultiStageDemo />;
    case "context-size":
      return <ContextSizeDemo />;
    case "compose-up":
      return <ComposeUpDemo />;
    case "compose-stack":
      return <ComposeStackDemo />;
    case "entry-cmd":
      return <EntryCmdDemo />;
    case "ship-app":
      return <ShipAppDemo />;
    case "fullstack":
      return <FullstackDemo />;
    case "health":
      return <HealthDemo />;
    case "resources":
      return <ResourcesDemo />;
    case "registry":
      return <RegistryDemo />;
    case "troubleshoot":
      return <TroubleshootDemo />;
    case "security":
      return <SecurityDemo />;
    case "pipeline":
      return <PipelineDemo />;
    case "prod-checklist":
      return <ProdChecklistDemo />;
    case "interview-board":
      return <InterviewBoardDemo />;
    default:
      return <p className="text-sm text-muted">Demo 即将上线</p>;
  }
}

function Shell({ lines }: { lines: string[] }) {
  return (
    <pre className="scrollbar-thin max-h-48 overflow-auto rounded-lg border border-border bg-code-bg p-3 font-mono text-[12px] leading-relaxed text-code-fg">
      {lines.map((l, i) => (
        <div key={i}>
          {l.startsWith("$") ? (
            <span>
              <span className="text-primary">{l.slice(0, 1)}</span>
              {l.slice(1)}
            </span>
          ) : (
            <span className="text-muted">{l}</span>
          )}
        </div>
      ))}
    </pre>
  );
}

function Pill({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "ok" | "warn" | "danger";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[11px]",
        tone === "default" && "bg-surface-3 text-muted",
        tone === "ok" && "bg-primary/15 text-primary",
        tone === "warn" && "bg-warn/15 text-warn",
        tone === "danger" && "bg-danger/15 text-danger",
      )}
    >
      {children}
    </span>
  );
}

function ContainerRunDemo() {
  const [running, setRunning] = useState(false);
  const [name] = useState("web");
  const lines = running
    ? [
        "$ docker run -d --name web -p 8080:80 nginx:alpine",
        "a1b2c3d4e5f6",
        "$ docker ps",
        "CONTAINER ID   IMAGE          STATUS         PORTS",
        "a1b2c3d4e5f6   nginx:alpine   Up 2 seconds   0.0.0.0:8080->80/tcp",
      ]
    : [
        "$ docker ps",
        "CONTAINER ID   IMAGE     STATUS    PORTS",
        "(empty)",
      ];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Pill tone={running ? "ok" : "default"}>{running ? "running" : "stopped"}</Pill>
        <Pill>
          <Container className="mr-1 h-3 w-3" />
          {name}
        </Pill>
        <Pill>8080→80</Pill>
      </div>
      <Shell lines={lines} />
      <div className="flex flex-wrap gap-2">
        <Button size="sm" disabled={running} onClick={() => setRunning(true)}>
          <Play className="h-3.5 w-3.5" />
          run
        </Button>
        <Button
          size="sm"
          variant="secondary"
          disabled={!running}
          onClick={() => setRunning(false)}
        >
          <Square className="h-3.5 w-3.5" />
          stop & rm
        </Button>
      </div>
    </div>
  );
}

function EnvCompareDemo() {
  const envs = [
    { name: "开发机", node: "18", pg: "14", ok: false },
    { name: "CI", node: "20", pg: "15", ok: false },
    { name: "生产", node: "22", pg: "16", ok: false },
    { name: "容器镜像", node: "22", pg: "16", ok: true },
  ];
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {envs.map((e) => (
        <div
          key={e.name}
          className={cn(
            "rounded-lg border p-3",
            e.ok ? "border-primary/40 bg-primary-soft" : "border-border bg-surface-2",
          )}
        >
          <p className="text-sm font-medium text-fg">{e.name}</p>
          <p className="mt-1 font-mono text-xs text-muted">
            Node {e.node} · Postgres {e.pg}
          </p>
          <p className="mt-2 text-xs">{e.ok ? "依赖锁定在镜像内 ✓" : "版本漂移风险"}</p>
        </div>
      ))}
    </div>
  );
}

function CliHelpDemo() {
  const groups = [
    { t: "镜像", c: "pull · images · build · history · rmi" },
    { t: "容器", c: "run · ps · start · stop · logs · exec · rm" },
    { t: "网络/卷", c: "network · volume" },
    { t: "系统", c: "info · version · system df · prune" },
    { t: "Compose", c: "compose up · down · logs · ps" },
  ];
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {groups.map((g) => (
        <li key={g.t} className="rounded-lg border border-border bg-surface-2 px-3 py-2.5">
          <p className="text-sm font-medium text-fg">{g.t}</p>
          <p className="mt-1 font-mono text-[11px] text-muted">{g.c}</p>
        </li>
      ))}
    </ul>
  );
}

function ImageLayersDemo() {
  const layers = [
    { id: "L1", label: "FROM alpine", size: "7MB", shared: true },
    { id: "L2", label: "RUN apk add nodejs", size: "42MB", shared: true },
    { id: "L3", label: "COPY package.json", size: "1MB", shared: false },
    { id: "L4", label: "RUN npm ci", size: "90MB", shared: false },
    { id: "L5", label: "COPY src", size: "2MB", shared: false },
  ];
  return (
    <div className="space-y-2">
      {layers.map((l, i) => (
        <div
          key={l.id}
          className="flex items-center gap-3 rounded-lg border border-border bg-surface-2 px-3 py-2"
          style={{ marginLeft: i * 8 }}
        >
          <Layers className="h-4 w-4 text-primary" />
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs text-fg">{l.label}</p>
            <p className="text-[11px] text-muted">{l.size}</p>
          </div>
          {l.shared ? <Pill tone="ok">可缓存</Pill> : <Pill>易失效</Pill>}
        </div>
      ))}
    </div>
  );
}

function LifecycleDemo() {
  type St = "none" | "created" | "running" | "exited";
  const [st, setSt] = useState<St>("none");
  const actions: { label: string; to: St; need?: St[] }[] = [
    { label: "create", to: "created", need: ["none", "exited"] },
    { label: "start", to: "running", need: ["created", "exited"] },
    { label: "stop", to: "exited", need: ["running"] },
    { label: "rm", to: "none", need: ["created", "exited"] },
  ];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted">状态</span>
        <Pill tone={st === "running" ? "ok" : st === "exited" ? "warn" : "default"}>{st}</Pill>
      </div>
      <div className="flex flex-wrap gap-2">
        {actions.map((a) => {
          const ok = !a.need || a.need.includes(st);
          return (
            <Button key={a.label} size="sm" variant="secondary" disabled={!ok} onClick={() => setSt(a.to)}>
              {a.label}
            </Button>
          );
        })}
      </div>
      <Shell
        lines={[
          `$ docker ${st === "none" ? "ps -a  # empty" : "ps -a"}`,
          st === "none" ? "(no containers)" : `box   alpine   ${st}`,
        ]}
      />
    </div>
  );
}

function RunFlagsDemo() {
  const [det, setDet] = useState(true);
  const [port, setPort] = useState("3000");
  const [name, setName] = useState("api");
  const [env, setEnv] = useState("production");
  const cmd = useMemo(() => {
    const parts = ["docker run"];
    if (det) parts.push("-d");
    parts.push(`--name ${name}`);
    parts.push(`-p ${port}:3000`);
    parts.push(`-e NODE_ENV=${env}`);
    parts.push("myapp:1.0");
    return parts.join(" \\\n  ");
  }, [det, port, name, env]);
  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <label className="flex items-center gap-2 text-sm text-fg">
          <input type="checkbox" checked={det} onChange={(e) => setDet(e.target.checked)} />
          -d 后台
        </label>
        <label className="text-sm text-fg">
          名称
          <input
            className="mt-1 w-full rounded-md border border-border bg-bg px-2 py-1.5 font-mono text-xs"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label className="text-sm text-fg">
          宿主端口
          <input
            className="mt-1 w-full rounded-md border border-border bg-bg px-2 py-1.5 font-mono text-xs"
            value={port}
            onChange={(e) => setPort(e.target.value)}
          />
        </label>
        <label className="text-sm text-fg">
          NODE_ENV
          <input
            className="mt-1 w-full rounded-md border border-border bg-bg px-2 py-1.5 font-mono text-xs"
            value={env}
            onChange={(e) => setEnv(e.target.value)}
          />
        </label>
      </div>
      <Shell lines={cmd.split("\n")} />
    </div>
  );
}

function DebugExecDemo() {
  const [tab, setTab] = useState<"logs" | "exec" | "inspect">("logs");
  const content = {
    logs: ["$ docker logs --tail 5 api", "Listening on :3000", "GET /health 200", "GET / 200"],
    exec: ["$ docker exec -it api sh", "/app # ls", "package.json  server.js  node_modules"],
    inspect: [
      "$ docker inspect api --format '{{.State.Status}} {{.NetworkSettings.IPAddress}}'",
      "running 172.18.0.3",
    ],
  }[tab];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(["logs", "exec", "inspect"] as const).map((t) => (
          <Button key={t} size="sm" variant={tab === t ? "default" : "secondary"} onClick={() => setTab(t)}>
            {t}
          </Button>
        ))}
      </div>
      <Shell lines={content} />
    </div>
  );
}

function DockerfileBuildDemo() {
  const steps = [
    "FROM node:22-alpine",
    "WORKDIR /app",
    "COPY package*.json ./",
    "RUN npm ci --omit=dev",
    "COPY . .",
    'CMD ["node","server.js"]',
  ];
  const [n, setN] = useState(1);
  return (
    <div className="space-y-3">
      <div className="space-y-1">
        {steps.map((s, i) => (
          <div
            key={s}
            className={cn(
              "rounded-md border px-3 py-1.5 font-mono text-xs",
              i < n
                ? "border-primary/40 bg-primary-soft text-fg"
                : "border-border bg-surface-2 text-muted",
            )}
          >
            {i < n ? <Check className="mr-1 inline h-3 w-3 text-primary" /> : null}
            {s}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <Button size="sm" disabled={n >= steps.length} onClick={() => setN((x) => Math.min(steps.length, x + 1))}>
          下一步构建
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setN(1)}>
          重置
        </Button>
      </div>
      <p className="text-xs text-muted">
        层 {n}/{steps.length}
        {n >= steps.length ? " · 镜像就绪 myapp:latest" : ""}
      </p>
    </div>
  );
}

function BuildCacheDemo() {
  const [srcChanged, setSrcChanged] = useState(false);
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={srcChanged}
          onChange={(e) => setSrcChanged(e.target.checked)}
        />
        仅修改了 src/（package.json 未变）
      </label>
      <div className="grid gap-2">
        {[
          { s: "FROM + apk", hit: true },
          { s: "COPY package.json + npm ci", hit: true },
          { s: "COPY src + CMD", hit: !srcChanged },
        ].map((r) => (
          <div
            key={r.s}
            className="flex items-center justify-between rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm"
          >
            <span className="font-mono text-xs">{r.s}</span>
            <Pill tone={r.hit ? "ok" : "warn"}>{r.hit ? "CACHED" : "RUN"}</Pill>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortMapDemo() {
  const [host, setHost] = useState(8080);
  return (
    <div className="space-y-3">
      <label className="text-sm text-fg">
        宿主端口
        <input
          type="range"
          min={8000}
          max={8090}
          value={host}
          onChange={(e) => setHost(Number(e.target.value))}
          className="mt-2 w-full"
        />
        <span className="ml-2 font-mono text-primary">{host}</span>
      </label>
      <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-border bg-surface-2 p-4 text-sm">
        <div className="rounded-lg bg-bg px-3 py-2 text-center">
          浏览器
          <div className="font-mono text-xs text-primary">localhost:{host}</div>
        </div>
        <span className="text-muted">→</span>
        <div className="rounded-lg bg-bg px-3 py-2 text-center">
          容器 nginx
          <div className="font-mono text-xs text-primary">:80</div>
        </div>
      </div>
      <Shell lines={[`$ docker run -d -p ${host}:80 nginx:alpine`]} />
    </div>
  );
}

function EnvInjectDemo() {
  const [env, setEnv] = useState({ NODE_ENV: "production", PORT: "3000", LOG: "info" });
  return (
    <div className="space-y-3">
      {Object.entries(env).map(([k, v]) => (
        <label key={k} className="block text-sm">
          <span className="font-mono text-xs text-muted">{k}</span>
          <input
            className="mt-1 w-full rounded-md border border-border bg-bg px-2 py-1.5 font-mono text-xs"
            value={v}
            onChange={(e) => setEnv((s) => ({ ...s, [k]: e.target.value }))}
          />
        </label>
      ))}
      <Shell
        lines={[
          "$ docker run \\",
          ...Object.entries(env).map(([k, v]) => `  -e ${k}=${v} \\`),
          "  myapp",
        ]}
      />
    </div>
  );
}

function PruneDemo() {
  const [disk, setDisk] = useState({ img: 4.2, ctr: 1.1, vol: 2.0, cache: 3.5 });
  const total = disk.img + disk.ctr + disk.vol + disk.cache;
  return (
    <div className="space-y-3">
      <p className="font-mono text-sm text-fg">docker system df · {total.toFixed(1)} GB</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(
          [
            ["镜像", "img"],
            ["容器", "ctr"],
            ["卷", "vol"],
            ["缓存", "cache"],
          ] as const
        ).map(([label, key]) => (
          <div key={key} className="rounded-lg border border-border bg-surface-2 p-2 text-center">
            <p className="text-[11px] text-muted">{label}</p>
            <p className="font-mono text-sm text-fg">{disk[key].toFixed(1)}G</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={() => setDisk((d) => ({ ...d, ctr: 0.1 }))}>
          container prune
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setDisk((d) => ({ ...d, img: 1.2, cache: 0.5 }))}>
          image/cache prune
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setDisk({ img: 4.2, ctr: 1.1, vol: 2.0, cache: 3.5 })}>
          重置
        </Button>
      </div>
    </div>
  );
}

function VolumeDemo() {
  const [data, setData] = useState("user rows: 3");
  const [alive, setAlive] = useState(true);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Pill tone={alive ? "ok" : "danger"}>{alive ? "db running" : "db removed"}</Pill>
        <Pill>volume: pgdata</Pill>
      </div>
      <div className="rounded-lg border border-border bg-surface-2 p-3">
        <p className="text-xs text-muted">卷内数据</p>
        <p className="font-mono text-sm text-fg">{data}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setData((d) => d.replace(/\d+/, (n) => String(Number(n) + 1)))}>
          写入一行
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setAlive(false)} disabled={!alive}>
          rm 容器
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setAlive(true)} disabled={alive}>
          新容器挂同一卷
        </Button>
      </div>
      <p className="text-xs text-muted">删容器后卷数据仍在 — 这就是持久化。</p>
    </div>
  );
}

function BindMountDemo() {
  const [hostFile, setHostFile] = useState("console.log('v1')");
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-lg border border-border bg-surface-2 p-3">
        <p className="text-xs font-medium text-muted">宿主 ./app.js</p>
        <textarea
          className="mt-2 h-24 w-full rounded-md border border-border bg-bg p-2 font-mono text-xs"
          value={hostFile}
          onChange={(e) => setHostFile(e.target.value)}
        />
      </div>
      <div className="rounded-lg border border-primary/30 bg-primary-soft p-3">
        <p className="text-xs font-medium text-primary">容器 /app/app.js（bind）</p>
        <pre className="mt-2 font-mono text-xs text-fg whitespace-pre-wrap">{hostFile}</pre>
      </div>
    </div>
  );
}

function NetworkDemo() {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-surface-2 p-4">
        <p className="mb-3 text-xs font-medium text-muted">network: appnet</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="rounded-lg border border-border bg-bg px-3 py-2 text-center text-sm">
            <Network className="mx-auto mb-1 h-4 w-4 text-primary" />
            api
            <div className="font-mono text-[10px] text-muted">→ db:5432</div>
          </div>
          <div className="rounded-lg border border-border bg-bg px-3 py-2 text-center text-sm">
            <Box className="mx-auto mb-1 h-4 w-4 text-primary" />
            db
            <div className="font-mono text-[10px] text-muted">无宿主端口</div>
          </div>
        </div>
      </div>
      <Shell lines={["$ docker network create appnet", "$ # api 用主机名 db 连接 Postgres"]} />
    </div>
  );
}

function MultiStageDemo() {
  const [stage, setStage] = useState(0);
  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <div
          className={cn(
            "rounded-lg border p-3",
            stage >= 0 ? "border-primary/40 bg-primary-soft" : "border-border",
          )}
        >
          <p className="text-sm font-medium">stage build</p>
          <p className="mt-1 font-mono text-[11px] text-muted">node + devDeps + src → dist</p>
          <p className="mt-2 text-xs">~850MB（中间层）</p>
        </div>
        <div
          className={cn(
            "rounded-lg border p-3",
            stage >= 1 ? "border-primary/40 bg-primary-soft" : "border-border opacity-60",
          )}
        >
          <p className="text-sm font-medium">stage runner</p>
          <p className="mt-1 font-mono text-[11px] text-muted">prod deps + dist only</p>
          <p className="mt-2 text-xs">~180MB 最终镜像</p>
        </div>
      </div>
      <Button size="sm" onClick={() => setStage((s) => (s >= 1 ? 0 : s + 1))}>
        {stage >= 1 ? "重置" : "复制产物到 runner"}
      </Button>
    </div>
  );
}

function ContextSizeDemo() {
  const [ignore, setIgnore] = useState(false);
  const size = ignore ? 12 : 480;
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={ignore} onChange={(e) => setIgnore(e.target.checked)} />
        启用 .dockerignore（排除 node_modules/.git）
      </label>
      <div className="h-3 overflow-hidden rounded-full bg-surface-3">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${Math.min(100, size / 5)}%` }}
        />
      </div>
      <p className="font-mono text-sm">context ≈ {size} MB</p>
    </div>
  );
}

function ComposeUpDemo() {
  const [up, setUp] = useState(false);
  return (
    <div className="space-y-3">
      <Shell
        lines={
          up
            ? [
                "$ docker compose up -d",
                "[+] Running 3/3",
                " ✔ Network demo_default  Created",
                " ✔ Container demo-redis  Started",
                " ✔ Container demo-web    Started",
              ]
            : ["$ docker compose ps", "NAME    STATUS", "(empty)"]
        }
      />
      <div className="flex gap-2">
        <Button size="sm" disabled={up} onClick={() => setUp(true)}>
          compose up -d
        </Button>
        <Button size="sm" variant="secondary" disabled={!up} onClick={() => setUp(false)}>
          compose down
        </Button>
      </div>
    </div>
  );
}

function ComposeStackDemo() {
  const services = [
    { name: "db", dep: "—", health: "healthy" },
    { name: "api", dep: "db healthy", health: "starting→healthy" },
    { name: "web", dep: "api", health: "healthy" },
  ];
  return (
    <div className="space-y-2">
      {services.map((s, i) => (
        <div
          key={s.name}
          className="flex items-center gap-3 rounded-lg border border-border bg-surface-2 px-3 py-2"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 font-mono text-[11px] text-primary">
            {i + 1}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-sm text-fg">{s.name}</p>
            <p className="text-[11px] text-muted">depends: {s.dep}</p>
          </div>
          <Pill tone="ok">{s.health}</Pill>
        </div>
      ))}
    </div>
  );
}

function EntryCmdDemo() {
  const [extra, setExtra] = useState("");
  const entry = "nginx";
  const cmd = extra.trim() || "-g 'daemon off;'";
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">
        ENTRYPOINT=<span className="font-mono text-fg">[{entry}]</span> · CMD 默认参数可被 run
        覆盖
      </p>
      <input
        className="w-full rounded-md border border-border bg-bg px-2 py-1.5 font-mono text-xs"
        placeholder="附加参数，如 -T"
        value={extra}
        onChange={(e) => setExtra(e.target.value)}
      />
      <Shell lines={[`$ 最终进程: ${entry} ${cmd}`]} />
    </div>
  );
}

function ShipAppDemo() {
  const steps = ["build", "run+curl", "tag", "push"];
  const [i, setI] = useState(0);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {steps.map((s, idx) => (
          <Pill key={s} tone={idx <= i ? "ok" : "default"}>
            {idx + 1}. {s}
          </Pill>
        ))}
      </div>
      <Shell
        lines={[
          ["$ docker build -t hello-api:1.0 .", " => exporting to image"],
          ["$ docker run --rm -p 3000:3000 hello-api:1.0", "curl /health → ok"],
          ["$ docker tag hello-api:1.0 me/hello-api:1.0", "tagged"],
          ["$ docker push me/hello-api:1.0", "pushed"],
        ]
          .slice(0, i + 1)
          .flat()}
      />
      <Button size="sm" onClick={() => setI((x) => (x >= 3 ? 0 : x + 1))}>
        {i >= 3 ? "重来" : "下一步"}
      </Button>
    </div>
  );
}

function FullstackDemo() {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-surface-2 p-4">
      <div className="rounded-lg bg-bg px-4 py-2 text-sm">web :8080</div>
      <span className="text-muted">↓ HTTP</span>
      <div className="rounded-lg bg-bg px-4 py-2 text-sm">api :3000</div>
      <span className="text-muted">↓ SQL @db:5432</span>
      <div className="rounded-lg bg-bg px-4 py-2 text-sm">postgres 卷:pgdata</div>
    </div>
  );
}

function HealthDemo() {
  const [n, setN] = useState(0);
  const status = n === 0 ? "starting" : n < 3 ? "healthy" : "unhealthy";
  return (
    <div className="space-y-3">
      <Pill tone={status === "healthy" ? "ok" : status === "unhealthy" ? "danger" : "warn"}>
        {status}
      </Pill>
      <p className="text-sm text-muted">模拟探针：连续成功→healthy；失败超限→unhealthy</p>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => setN(2)}>
          探针成功
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setN(5)}>
          探针失败×3
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setN(0)}>
          重置
        </Button>
      </div>
    </div>
  );
}

function ResourcesDemo() {
  const [mem, setMem] = useState(256);
  const [cpu, setCpu] = useState(50);
  return (
    <div className="space-y-3">
      <label className="block text-sm">
        memory {mem}m
        <input
          type="range"
          min={64}
          max={1024}
          step={64}
          value={mem}
          onChange={(e) => setMem(Number(e.target.value))}
          className="mt-1 w-full"
        />
      </label>
      <label className="block text-sm">
        cpus {(cpu / 100).toFixed(2)}
        <input
          type="range"
          min={10}
          max={200}
          step={10}
          value={cpu}
          onChange={(e) => setCpu(Number(e.target.value))}
          className="mt-1 w-full"
        />
      </label>
      <Shell lines={[`$ docker run --memory=${mem}m --cpus=${(cpu / 100).toFixed(2)} myapp`]} />
    </div>
  );
}

function RegistryDemo() {
  const [log, setLog] = useState<string[]>(["(尚未推送)"]);
  return (
    <div className="space-y-3">
      <Shell lines={log} />
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          onClick={() =>
            setLog(["$ docker tag myapp:1.0 me/myapp:1.0", "$ docker push me/myapp:1.0", "Pushed ✓"])
          }
        >
          tag + push
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setLog(["$ docker pull me/myapp:1.0", "Downloaded ✓"])}
        >
          pull
        </Button>
      </div>
    </div>
  );
}

function TroubleshootDemo() {
  const items = [
    { q: "容器秒退", a: "docker logs + 看 ExitCode；检查 CMD/环境变量" },
    { q: "端口访问不了", a: "-p 是否映射；宿主防火墙；监听 0.0.0.0" },
    { q: "权限 denied", a: "USER 与卷属主；SELinux/AppArmor 标签" },
    { q: "磁盘满", a: "docker system df / prune；检查大卷" },
  ];
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-2">
      {items.map((it, i) => (
        <button
          key={it.q}
          type="button"
          onClick={() => setOpen(i)}
          className={cn(
            "w-full rounded-lg border px-3 py-2 text-left",
            open === i ? "border-primary/40 bg-primary-soft" : "border-border bg-surface-2",
          )}
        >
          <p className="text-sm font-medium text-fg">{it.q}</p>
          {open === i ? <p className="mt-1 text-xs text-muted">{it.a}</p> : null}
        </button>
      ))}
    </div>
  );
}

function SecurityDemo() {
  const [checks, setChecks] = useState<Record<string, boolean>>({
    nonroot: true,
    slim: true,
    scan: false,
    secret: true,
    digest: false,
  });
  const list = [
    { k: "nonroot", t: "USER 非 root" },
    { k: "slim", t: "精简基础镜像" },
    { k: "scan", t: "CI 漏洞扫描" },
    { k: "secret", t: "密钥不进层" },
    { k: "digest", t: "固定 digest" },
  ];
  const score = list.filter((x) => checks[x.k]).length;
  return (
    <div className="space-y-3">
      {list.map((x) => (
        <label key={x.k} className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={!!checks[x.k]}
            onChange={(e) => setChecks((s) => ({ ...s, [x.k]: e.target.checked }))}
          />
          {x.t}
        </label>
      ))}
      <p className="text-sm">
        安全基线得分{" "}
        <span className="font-mono text-primary">
          {score}/{list.length}
        </span>
      </p>
    </div>
  );
}

function PipelineDemo() {
  const stages = ["lint", "build image", "test in container", "push sha tag", "deploy"];
  const [i, setI] = useState(0);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {stages.map((s, idx) => (
          <Pill key={s} tone={idx < i ? "ok" : idx === i ? "warn" : "default"}>
            {s}
          </Pill>
        ))}
      </div>
      <Button size="sm" onClick={() => setI((x) => (x >= stages.length ? 0 : x + 1))}>
        {i >= stages.length ? "重置流水线" : "推进阶段"}
      </Button>
    </div>
  );
}

function ProdChecklistDemo() {
  const items = [
    "restart=unless-stopped",
    "memory/cpu limits",
    "healthcheck",
    "env-file / secrets",
    "不可变标签",
    "日志采集",
  ];
  const [done, setDone] = useState<string[]>([]);
  return (
    <div className="space-y-2">
      {items.map((it) => {
        const on = done.includes(it);
        return (
          <button
            key={it}
            type="button"
            onClick={() =>
              setDone((d) => (d.includes(it) ? d.filter((x) => x !== it) : [...d, it]))
            }
            className={cn(
              "flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm",
              on ? "border-primary/40 bg-primary-soft" : "border-border bg-surface-2",
            )}
          >
            {on ? <Check className="h-4 w-4 text-primary" /> : <span className="h-4 w-4" />}
            {it}
          </button>
        );
      })}
      <p className="text-xs text-muted">
        {done.length}/{items.length} 已勾选
      </p>
    </div>
  );
}

function InterviewBoardDemo() {
  const cards = [
    { q: "镜像 vs 容器？", a: "镜像只读模板；容器是可写运行实例。" },
    { q: "为何多阶段？", a: "构建工具不进最终镜像，更小更安全。" },
    { q: "数据放哪？", a: "Volume / 外部存储，别放可写层。" },
    { q: "Compose 用途？", a: "声明多服务本地/简单部署拓扑。" },
  ];
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const c = cards[i]!;
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-surface-2 p-4">
        <p className="text-sm font-medium text-fg">{c.q}</p>
        {show ? <p className="mt-2 text-sm text-primary">{c.a}</p> : null}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={() => setShow((s) => !s)}>
          {show ? "隐藏答案" : "显示答案"}
        </Button>
        <Button
          size="sm"
          onClick={() => {
            setShow(false);
            setI((x) => (x + 1) % cards.length);
          }}
        >
          下一张
        </Button>
      </div>
    </div>
  );
}
