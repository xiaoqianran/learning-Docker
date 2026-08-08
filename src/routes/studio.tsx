import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  QUEST_DEFS,
  loadQuestDone,
  saveQuestDone,
  resetQuests,
  type QuestId,
} from "@/lib/studio-quests";
import { Check, Container, Flag, RefreshCw, Terminal, Trash2 } from "lucide-react";

export const Route = createFileRoute("/studio")({
  component: StudioPage,
});

type SimContainer = {
  id: string;
  name: string;
  image: string;
  status: "running" | "exited";
  ports?: string;
  mounts?: string[];
};

type SimImage = { name: string; id: string };

function StudioPage() {
  const [log, setLog] = useState<string[]>([
    "# Docker 工坊模拟器（浏览器内）",
    "# 完成右侧闯关，命令会写入下方终端",
  ]);
  const [containers, setContainers] = useState<SimContainer[]>([]);
  const [images, setImages] = useState<SimImage[]>([
    { name: "nginx:alpine", id: "img_nginx" },
    { name: "redis:7-alpine", id: "img_redis" },
  ]);
  const [dockerfile, setDockerfile] = useState(
    "FROM nginx:alpine\nCOPY ./html /usr/share/nginx/html\nCMD [\"nginx\", \"-g\", \"daemon off;\"]",
  );
  const [questDone, setQuestDone] = useState<QuestId[]>(() =>
    typeof window !== "undefined" ? loadQuestDone() : [],
  );

  const markQuest = useCallback((id: QuestId) => {
    setQuestDone((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      saveQuestDone(next);
      return next;
    });
  }, []);

  const pushLog = useCallback((lines: string[]) => {
    setLog((prev) => [...prev, ...lines].slice(-80));
  }, []);

  const questProgress = useMemo(() => {
    const done = questDone.length;
    const total = QUEST_DEFS.length;
    return { done, total, pct: Math.round((done / total) * 100) };
  }, [questDone]);

  function runNginx() {
    if (containers.some((c) => c.name === "web")) {
      pushLog(["$ docker run ...", "Error: name web already in use"]);
      return;
    }
    const c: SimContainer = {
      id: "c_" + Math.random().toString(36).slice(2, 8),
      name: "web",
      image: "nginx:alpine",
      status: "running",
    };
    setContainers((xs) => [...xs, c]);
    pushLog(["$ docker run -d --name web nginx:alpine", c.id]);
    markQuest("run-nginx");
  }

  function mapPort() {
    setContainers((xs) =>
      xs.map((c) => (c.name === "web" ? { ...c, ports: "0.0.0.0:8080->80/tcp" } : c)),
    );
    const has = containers.some((c) => c.name === "web");
    if (!has) {
      pushLog(["$ docker run -d --name web -p 8080:80 nginx:alpine"]);
      setContainers((xs) => [
        ...xs,
        {
          id: "c_" + Math.random().toString(36).slice(2, 8),
          name: "web",
          image: "nginx:alpine",
          status: "running",
          ports: "0.0.0.0:8080->80/tcp",
        },
      ]);
      markQuest("run-nginx");
    } else {
      pushLog(["$ docker run ... -p 8080:80  # (recreate with port)", "8080->80 published"]);
    }
    markQuest("map-port");
  }

  function buildImage() {
    if (!dockerfile.includes("FROM") || !/CMD|ENTRYPOINT/.test(dockerfile)) {
      pushLog(["$ docker build -t myapp:dev .", "Error: Dockerfile needs FROM and CMD/ENTRYPOINT"]);
      return;
    }
    if (dockerfile.trim().split("\n").filter(Boolean).length < 2) {
      pushLog(["$ docker build -t myapp:dev .", "Error: too short"]);
      return;
    }
    markQuest("write-dockerfile");
    setImages((imgs) =>
      imgs.some((i) => i.name === "myapp:dev")
        ? imgs
        : [...imgs, { name: "myapp:dev", id: "img_myapp" }],
    );
    pushLog([
      "$ docker build -t myapp:dev .",
      " => [1/2] FROM nginx:alpine",
      " => exporting to image",
      "Successfully tagged myapp:dev",
    ]);
    markQuest("build-image");
  }

  function useVolume() {
    setContainers((xs) => {
      const next = xs.filter((c) => c.name !== "store");
      return [
        ...next,
        {
          id: "c_vol",
          name: "store",
          image: "alpine",
          status: "running",
          mounts: ["data:/data"],
        },
      ];
    });
    if (!images.some((i) => i.name === "alpine")) {
      setImages((imgs) => [...imgs, { name: "alpine", id: "img_alpine" }]);
    }
    pushLog([
      "$ docker volume create data",
      "$ docker run -d --name store -v data:/data alpine sleep 3600",
      "volume data mounted at /data",
    ]);
    markQuest("use-volume");
  }

  function composeUp() {
    setContainers((xs) => {
      const others = xs.filter((c) => c.name !== "compose-web" && c.name !== "compose-redis");
      return [
        ...others,
        {
          id: "c_cw",
          name: "compose-web",
          image: "nginx:alpine",
          status: "running",
          ports: "0.0.0.0:8080->80/tcp",
        },
        {
          id: "c_cr",
          name: "compose-redis",
          image: "redis:7-alpine",
          status: "running",
        },
      ];
    });
    pushLog([
      "$ docker compose up -d",
      "[+] Running 3/3",
      " ✔ Network lab_default       Created",
      " ✔ Container compose-redis   Started",
      " ✔ Container compose-web     Started",
    ]);
    markQuest("compose-up");
  }

  function cleanup() {
    const before = containers.length;
    setContainers((xs) => xs.filter((c) => c.status === "running"));
    // mark some as exited first if all running
    if (containers.every((c) => c.status === "running") && containers.length) {
      setContainers((xs) => xs.map((c, i) => (i === 0 ? { ...c, status: "exited" as const } : c)));
      pushLog(["$ docker stop " + containers[0]!.name, "stopped"]);
    }
    setContainers((xs) => {
      const kept = xs.filter((c) => c.status === "running");
      pushLog([
        "$ docker container prune -f",
        `Deleted containers: ${Math.max(0, before - kept.length) || 1}`,
      ]);
      return kept;
    });
    markQuest("cleanup");
  }

  function stopOne(name: string) {
    setContainers((xs) =>
      xs.map((c) => (c.name === name ? { ...c, status: "exited" as const } : c)),
    );
    pushLog([`$ docker stop ${name}`, name]);
  }

  function resetAll() {
    setContainers([]);
    setImages([
      { name: "nginx:alpine", id: "img_nginx" },
      { name: "redis:7-alpine", id: "img_redis" },
    ]);
    setLog(["# 已重置工坊状态"]);
    resetQuests();
    setQuestDone([]);
  }

  return (
    <div className="mx-auto max-w-5xl pb-16">
      <header className="mb-6">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">练 · 工坊</p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-fg">Docker 闯关工坊</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          浏览器内模拟 daemon：跑容器、映射端口、写 Dockerfile、Compose 起栈。进度保存在本机。
        </p>
      </header>

      <div className="mb-5 rounded-xl border border-border bg-surface p-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs text-muted">闯关进度</p>
            <p className="font-display text-2xl font-semibold tabular-nums text-fg">
              {questProgress.done}/{questProgress.total}
            </p>
          </div>
          <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-surface-3">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${questProgress.pct}%` }}
            />
          </div>
        </div>
        {questProgress.done === questProgress.total ? (
          <p className="mt-3 text-sm text-primary">
            全部通关！可去{" "}
            <Link to="/certificate" className="underline">
              结业
            </Link>{" "}
            或继续主修课测验。
          </p>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
        <div className="space-y-4">
          <section className="rounded-xl border border-border bg-surface p-4">
            <h2 className="flex items-center gap-2 font-display text-base font-semibold">
              <Container className="h-4 w-4 text-primary" />
              操作台
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" onClick={runNginx}>
                run nginx
              </Button>
              <Button size="sm" variant="secondary" onClick={mapPort}>
                -p 8080:80
              </Button>
              <Button size="sm" variant="secondary" onClick={buildImage}>
                build myapp:dev
              </Button>
              <Button size="sm" variant="secondary" onClick={useVolume}>
                volume data
              </Button>
              <Button size="sm" variant="secondary" onClick={composeUp}>
                compose up
              </Button>
              <Button size="sm" variant="secondary" onClick={cleanup}>
                prune
              </Button>
              <Button size="sm" variant="ghost" onClick={resetAll}>
                <RefreshCw className="h-3.5 w-3.5" />
                重置
              </Button>
            </div>
            <label className="mt-4 block text-xs text-muted">
              Dockerfile（工坊编辑器）
              <textarea
                value={dockerfile}
                onChange={(e) => {
                  setDockerfile(e.target.value);
                  if (
                    e.target.value.includes("FROM") &&
                    /CMD|ENTRYPOINT/.test(e.target.value) &&
                    e.target.value.trim().split("\n").filter(Boolean).length >= 2
                  ) {
                    markQuest("write-dockerfile");
                  }
                }}
                rows={5}
                className="mt-1.5 w-full rounded-lg border border-border bg-bg p-3 font-mono text-xs text-fg"
              />
            </label>
          </section>

          <section className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-xs font-medium text-muted">容器</p>
              <ul className="mt-2 space-y-2">
                {containers.length === 0 ? (
                  <li className="text-xs text-subtle">暂无</li>
                ) : (
                  containers.map((c) => (
                    <li
                      key={c.id}
                      className="flex items-start justify-between gap-2 rounded-lg border border-border bg-surface-2 px-2.5 py-2"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-mono text-xs text-fg">{c.name}</p>
                        <p className="truncate text-[10px] text-muted">{c.image}</p>
                        {c.ports ? (
                          <p className="font-mono text-[10px] text-primary">{c.ports}</p>
                        ) : null}
                        {c.mounts?.length ? (
                          <p className="font-mono text-[10px] text-muted">{c.mounts.join(", ")}</p>
                        ) : null}
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span
                          className={cn(
                            "rounded-full px-1.5 py-0.5 text-[10px]",
                            c.status === "running"
                              ? "bg-primary/15 text-primary"
                              : "bg-surface-3 text-muted",
                          )}
                        >
                          {c.status}
                        </span>
                        {c.status === "running" ? (
                          <button
                            type="button"
                            className="text-[10px] text-muted hover:text-fg"
                            onClick={() => stopOne(c.name)}
                          >
                            stop
                          </button>
                        ) : null}
                      </div>
                    </li>
                  ))
                )}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-xs font-medium text-muted">镜像</p>
              <ul className="mt-2 space-y-1.5">
                {images.map((img) => (
                  <li
                    key={img.id}
                    className="rounded-md bg-surface-2 px-2 py-1.5 font-mono text-xs text-fg"
                  >
                    {img.name}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="overflow-hidden rounded-xl border border-border bg-code-bg">
            <div className="flex items-center gap-2 border-b border-border px-3 py-2 text-xs text-muted">
              <Terminal className="h-3.5 w-3.5" />
              终端输出
              <button
                type="button"
                className="ml-auto inline-flex items-center gap-1 text-muted hover:text-fg"
                onClick={() => setLog([])}
              >
                <Trash2 className="h-3 w-3" />
                清空
              </button>
            </div>
            <pre className="scrollbar-thin max-h-56 overflow-auto p-3 font-mono text-[12px] leading-relaxed text-code-fg">
              {log.join("\n")}
            </pre>
          </section>
        </div>

        <aside className="space-y-2">
          <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-subtle">
            <Flag className="h-3.5 w-3.5" />
            闯关任务
          </p>
          {QUEST_DEFS.map((q) => {
            const done = questDone.includes(q.id);
            return (
              <div
                key={q.id}
                className={cn(
                  "rounded-xl border px-3 py-2.5",
                  done ? "border-primary/30 bg-primary-soft" : "border-border bg-surface",
                )}
              >
                <p className="flex items-center gap-1.5 text-sm font-medium text-fg">
                  {done ? <Check className="h-3.5 w-3.5 text-primary" /> : null}
                  {q.title}
                </p>
                <p className="mt-0.5 text-[11px] text-muted">{q.hint}</p>
              </div>
            );
          })}
        </aside>
      </div>
    </div>
  );
}
