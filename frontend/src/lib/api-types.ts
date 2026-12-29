import type { components } from "./openapi";

export type ProjectResponse = components["schemas"]["ProjectResponse"];
export type CreateProjectRequest = components["schemas"]["CreateProjectRequest"];
export type ProjectStatus = ProjectResponse["status"];
