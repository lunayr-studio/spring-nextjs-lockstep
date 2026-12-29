"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createProject } from "@/lib/api-client";
import type { ProjectStatus } from "@/lib/api-types";

export function CreateProjectForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [status, setStatus] = useState<ProjectStatus>("DISCOVERY");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await createProject({ name: name.trim(), status });
      setName("");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create project");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Project name"
        maxLength={120}
        required
        style={{ padding: "0.5rem 0.75rem", flex: "1 1 14rem" }}
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as ProjectStatus)}
        style={{ padding: "0.5rem 0.75rem" }}
      >
        <option value="DISCOVERY">DISCOVERY</option>
        <option value="IN_DELIVERY">IN_DELIVERY</option>
        <option value="LIVE">LIVE</option>
      </select>
      <button type="submit" disabled={submitting} style={{ padding: "0.5rem 1rem" }}>
        {submitting ? "Creating..." : "Create"}
      </button>
      {error ? <p style={{ color: "#f87171", width: "100%", margin: 0 }}>{error}</p> : null}
    </form>
  );
}
