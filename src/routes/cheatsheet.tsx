import { createFileRoute } from "@tanstack/react-router";
import { BookMarked } from "lucide-react";

export const Route = createFileRoute("/cheatsheet")({
  component: CheatsheetPage,
});

const SECTIONS: { title: string; items: { k: string; v: string }[] }[] = [
  {
    title: "镜像",
    items: [
      { k: "docker pull img:tag", v: "拉取镜像" },
      { k: "docker images / image ls", v: "列出本地镜像" },
      { k: "docker build -t name:tag .", v: "构建；. 为上下文" },
      { k: "docker history img", v: "查看层历史" },
      { k: "docker rmi img", v: "删除镜像" },
      { k: "docker tag a b", v: "打新标签（常用于 push）" },
    ],
  },
  {
    title: "容器",
    items: [
      { k: "docker run -d --name n img", v: "后台运行并命名" },
      { k: "docker run -p H:C", v: "宿主端口:容器端口" },
      { k: "docker run -e K=V / --env-file", v: "环境变量" },
      { k: "docker run -v name:/path", v: "命名卷挂载" },
      { k: "docker run --rm", v: "退出后自动删除容器" },
      { k: "docker ps / ps -a", v: "运行中 / 全部" },
      { k: "docker start|stop|rm", v: "启停删" },
      { k: "docker logs -f c", v: "跟踪日志" },
      { k: "docker exec -it c sh", v: "进入容器 shell" },
      { k: "docker inspect c", v: "元数据 / IP / 挂载" },
    ],
  },
  {
    title: "Dockerfile",
    items: [
      { k: "FROM", v: "基础镜像" },
      { k: "WORKDIR", v: "工作目录" },
      { k: "COPY", v: "复制文件（优先于 ADD）" },
      { k: "RUN", v: "构建期命令；合并减少层" },
      { k: "ENV / ARG", v: "环境 / 构建参数" },
      { k: "EXPOSE", v: "文档化端口（≠ 映射）" },
      { k: "USER", v: "非 root 更安全" },
      { k: "CMD / ENTRYPOINT", v: "默认进程；推荐 exec 数组" },
      { k: "HEALTHCHECK", v: "健康探针" },
      { k: "多阶段 AS name", v: "COPY --from=name 取产物" },
    ],
  },
  {
    title: "Compose",
    items: [
      { k: "docker compose up -d", v: "后台创建并启动" },
      { k: "docker compose down", v: "停止并移除" },
      { k: "docker compose logs -f", v: "服务日志" },
      { k: "docker compose ps", v: "服务状态" },
      { k: "services / volumes / networks", v: "核心顶层字段" },
      { k: "depends_on + healthcheck", v: "顺序与就绪" },
    ],
  },
  {
    title: "网络 · 卷 · 清理",
    items: [
      { k: "docker network create n", v: "自定义 bridge + DNS" },
      { k: "docker volume create v", v: "命名卷" },
      { k: "docker system df", v: "磁盘占用" },
      { k: "docker container|image prune", v: "清退出容器 / 悬空镜像" },
      { k: "docker system prune", v: "综合清理（慎用 --volumes）" },
    ],
  },
  {
    title: "生产习惯",
    items: [
      { k: "固定 tag / digest", v: "可回滚、可审计" },
      { k: "--restart=unless-stopped", v: "异常自愈" },
      { k: "--memory / --cpus", v: "资源上限" },
      { k: "密钥运行时注入", v: "勿写入镜像层" },
      { k: ".dockerignore", v: "缩小上下文、防泄密" },
      { k: "CI: build → test → push sha", v: "标准流水线" },
    ],
  },
];

function CheatsheetPage() {
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <header className="mb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
          <BookMarked className="h-3.5 w-3.5" />
          速查
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-fg">Docker 速查表</h1>
        <p className="mt-2 text-sm text-muted">写命令时扫一眼；细节回课程与官方文档。</p>
      </header>
      <div className="space-y-6">
        {SECTIONS.map((sec) => (
          <section key={sec.title} className="rounded-xl border border-border bg-surface p-4 sm:p-5">
            <h2 className="font-display text-base font-semibold text-fg">{sec.title}</h2>
            <ul className="mt-3 divide-y divide-border">
              {sec.items.map((it) => (
                <li
                  key={it.k}
                  className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:gap-4"
                >
                  <code className="shrink-0 font-mono text-[12px] text-primary sm:w-[42%]">
                    {it.k}
                  </code>
                  <span className="text-sm text-muted">{it.v}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
