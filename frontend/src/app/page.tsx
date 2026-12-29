import { CreateProjectForm } from "@/components/CreateProjectForm";
import { fetchProjects } from "@/lib/api-client";
import type { ProjectResponse } from "@/lib/api-types";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let projects: ProjectResponse[] = [];
  let apiError: string | null = null;

  try {
    projects = await fetchProjects();
  } catch (err) {
    apiError = err instanceof Error ? err.message : "Backend unavailable";
  }

  return (
    <main style={{ maxWidth: "48rem", margin: "0 auto" }}>
      <h1>Spring + Next.js Lockstep</h1>
      <p>Contract-first Java 21 / Spring Boot 3 API paired with Next.js 15 TypeScript.</p>

      <CreateProjectForm />

      {apiError ? (
        <p style={{ color: "#fbbf24" }}>API offline ({apiError}). Start the Spring Boot backend on :8080.</p>
      ) : (
        <ul>
          {projects.map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong> - {p.status}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
