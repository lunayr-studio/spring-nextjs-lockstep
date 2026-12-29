import type { CreateProjectRequest, ProjectResponse } from "./api-types";

function getBaseUrl(): string {
  if (typeof window === "undefined") {
    return process.env.INTERNAL_API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";
  }
  return process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";
}

export async function fetchProjects(): Promise<ProjectResponse[]> {
  const res = await fetch(`${getBaseUrl()}/api/v1/projects`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch projects: HTTP ${res.status}`);
  }
  return (await res.json()) as ProjectResponse[];
}

export async function createProject(payload: CreateProjectRequest): Promise<ProjectResponse> {
  const res = await fetch(`${getBaseUrl()}/api/v1/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`Failed to create project: HTTP ${res.status}`);
  }
  return (await res.json()) as ProjectResponse;
}
