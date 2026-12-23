"use client";

import { ProjectsScreen } from "@/components/screens/projects-screen";

import { SHELL } from "../samples/shell";
import { ME, PROJECTS } from "../samples/work";
import { Fresh, later, search, useGo } from "./shared";

let projects = PROJECTS;

function ProjectsDemo() {
  const go = useGo();
  return (
    <ProjectsScreen
      defaultProjects={projects}
      me={ME}
      onCreate={async () => {
        await later(400);
        return { id: `project-${Date.now()}` };
      }}
      onUpdate={() => later(300)}
      onChange={(next) => {
        projects = next;
      }}
      onNavigate={go}
      onSearch={search}
      shell={SHELL}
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
