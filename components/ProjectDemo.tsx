"use client";

import type { DemoKey } from "@/data/projects";
import BookDemo from "./demos/BookDemo";
import DiscordDemo from "./demos/DiscordDemo";
import DockerDemo from "./demos/DockerDemo";
import ServiceDemo from "./demos/ServiceDemo";
import SiteDemo from "./demos/SiteDemo";

const demos: Record<DemoKey, () => React.JSX.Element> = {
  docker: DockerDemo,
  discord: DiscordDemo,
  service: ServiceDemo,
  book: BookDemo,
  site: SiteDemo,
};

/** Renders the interactive mini-demo that belongs to a project. */
export default function ProjectDemo({ demoKey }: { demoKey: DemoKey }) {
  const Demo = demos[demoKey];
  return <Demo />;
}
