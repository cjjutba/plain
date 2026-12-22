"use client";

import { type Project, ProjectsScreen } from "@/components/screens/projects-screen";

import { Fresh, search, useGo } from "./shared";

let projects: Project[] | undefined;

function ProjectsDemo() {
  const go = useGo();
  return (
    <ProjectsScreen
      defaultProjects={projects}
      onChange={(next) => {
        projects = next;
      }}
      onNavigate={go}
      onSearch={search}
    />
  );
}

export default function ProjectsScreenPreview() {
  return (
    <Fresh>
      <ProjectsDemo />
    </Fresh>
  );
}
