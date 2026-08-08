export type QuestId =
  | "run-nginx"
  | "map-port"
  | "write-dockerfile"
  | "build-image"
  | "use-volume"
  | "compose-up"
  | "cleanup";

export type QuestDef = {
  id: QuestId;
  title: string;
  hint: string;
};

export const QUEST_DEFS: QuestDef[] = [
  { id: "run-nginx", title: "运行 nginx 容器", hint: "使用镜像 nginx:alpine 创建并启动" },
  { id: "map-port", title: "映射端口 8080→80", hint: "让宿主 8080 访问容器 80" },
  { id: "write-dockerfile", title: "编写最小 Dockerfile", hint: "FROM + CMD 至少两行" },
  { id: "build-image", title: "构建镜像 myapp:dev", hint: "基于当前 Dockerfile 构建" },
  { id: "use-volume", title: "挂载命名卷 data", hint: "把卷挂到 /data" },
  { id: "compose-up", title: "Compose 拉起 web+redis", hint: "模拟 docker compose up" },
  { id: "cleanup", title: "清理退出容器", hint: "模拟 container prune" },
];

const KEY = "docker-learn-studio-quests-v1";

export function loadQuestDone(): QuestId[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    const ok = new Set(QUEST_DEFS.map((q) => q.id));
    return parsed.filter((id): id is QuestId => ok.has(id as QuestId));
  } catch {
    return [];
  }
}

export function saveQuestDone(ids: QuestId[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    /* ignore */
  }
}

export function resetQuests() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
