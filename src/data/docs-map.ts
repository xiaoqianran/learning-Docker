export type DocItem = {
  title: string;
  official: string;
  lessonSlug?: string;
  note?: string;
};

export type DocSection = {
  title: string;
  items: DocItem[];
};

export const DOC_SECTIONS: DocSection[] = [
  {
    title: "Get started",
    items: [
      { title: "Docker overview", official: "/get-started/docker-overview/", lessonSlug: "intro" },
      { title: "Introduction", official: "/get-started/introduction/", lessonSlug: "why-containers" },
      { title: "What is an image", official: "/get-started/docker-concepts/the-basics/what-is-an-image/", lessonSlug: "images" },
      { title: "What is a container", official: "/get-started/docker-concepts/the-basics/what-is-a-container/", lessonSlug: "containers" },
      { title: "Workshop", official: "/get-started/workshop/", lessonSlug: "containerize-app" },
    ],
  },
  {
    title: "Build",
    items: [
      { title: "Packaging your software", official: "/build/building/packaging/", lessonSlug: "dockerfile-basics" },
      { title: "Multi-stage", official: "/build/building/multi-stage/", lessonSlug: "multi-stage" },
      { title: "Build context", official: "/build/building/context/", lessonSlug: "dockerignore" },
      { title: "BuildKit", official: "/build/buildkit/", lessonSlug: "ref-buildkit" },
      { title: "Multi-platform", official: "/build/building/multi-platform/", lessonSlug: "ref-multi-platform" },
      { title: "CI", official: "/build/ci/", lessonSlug: "ci-cd" },
    ],
  },
  {
    title: "Engine · Storage · Network",
    items: [
      { title: "Volumes", official: "/engine/storage/volumes/", lessonSlug: "volumes" },
      { title: "Bind mounts", official: "/engine/storage/bind-mounts/", lessonSlug: "bind-mounts" },
      { title: "Storage overview", official: "/engine/storage/", lessonSlug: "ref-storage" },
      { title: "Networking", official: "/engine/network/", lessonSlug: "networks" },
      { title: "Network drivers", official: "/engine/network/drivers/", lessonSlug: "ref-network" },
      { title: "Resource constraints", official: "/engine/containers/resource_constraints/", lessonSlug: "resources" },
      { title: "Restart policies", official: "/engine/containers/start-containers-automatically/", lessonSlug: "prod-patterns" },
      { title: "Security", official: "/engine/security/", lessonSlug: "security" },
      { title: "Rootless", official: "/engine/security/rootless/", lessonSlug: "ref-rootless" },
    ],
  },
  {
    title: "Compose",
    items: [
      { title: "Compose overview", official: "/compose/", lessonSlug: "compose-intro" },
      { title: "Getting started", official: "/compose/gettingstarted/", lessonSlug: "compose-fullstack" },
      { title: "Compose file", official: "/compose/compose-file/", lessonSlug: "compose-services" },
      { title: "Environment variables", official: "/compose/how-tos/environment-variables/", lessonSlug: "env-config" },
    ],
  },
  {
    title: "Reference",
    items: [
      { title: "docker container run", official: "/reference/cli/docker/container/run/", lessonSlug: "docker-run" },
      { title: "docker build", official: "/reference/cli/docker/build/", lessonSlug: "build-tag" },
      { title: "Dockerfile reference", official: "/reference/dockerfile/", lessonSlug: "dockerfile-basics" },
      { title: "docker logs", official: "/reference/cli/docker/container/logs/", lessonSlug: "logs-exec" },
      { title: "system prune", official: "/reference/cli/docker/system/prune/", lessonSlug: "cleanup" },
      { title: "Docker Hub", official: "/docker-hub/", lessonSlug: "registry" },
      { title: "Desktop", official: "/desktop/", lessonSlug: "ref-desktop" },
      { title: "Scout", official: "/scout/", lessonSlug: "ref-scout" },
    ],
  },
];

export function getDocsCoverage() {
  let total = 0;
  let linked = 0;
  for (const sec of DOC_SECTIONS) {
    for (const it of sec.items) {
      total += 1;
      if (it.lessonSlug) linked += 1;
    }
  }
  return {
    total,
    linked,
    percent: total ? Math.round((linked / total) * 100) : 0,
  };
}
