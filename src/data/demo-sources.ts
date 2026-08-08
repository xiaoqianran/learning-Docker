/** Demo kinds used by lessons — real UI in InteractiveDemos.tsx */
export const DEMO_KINDS = [
  "container-run",
  "env-compare",
  "cli-help",
  "image-layers",
  "lifecycle",
  "run-flags",
  "debug-exec",
  "dockerfile-build",
  "build-cache",
  "port-map",
  "env-inject",
  "prune",
  "volume",
  "bind-mount",
  "network",
  "multi-stage",
  "context-size",
  "compose-up",
  "compose-stack",
  "entry-cmd",
  "ship-app",
  "fullstack",
  "health",
  "resources",
  "registry",
  "troubleshoot",
  "security",
  "pipeline",
  "prod-checklist",
  "interview-board",
] as const;

export type DemoSourceKind = (typeof DEMO_KINDS)[number];

export function getDemoSource(kind: string) {
  return { kind, title: kind, code: `# demo: ${kind}` };
}
