"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Plus, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/types/project";
import ProjectForm from "@/components/admin/ProjectForm";
import ProjectList from "@/components/admin/ProjectList";
import Button from "@/components/ui/Button";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);

  const fetchProjects = useCallback(async () => {
    const res = await fetch("/api/projects");
    if (res.ok) {
      const data = await res.json();
      setProjects(data);
    }
  }, []);

  useEffect(() => {
    async function init() {
      const authRes = await fetch("/api/auth/me");
      if (!authRes.ok) {
        router.push("/admin/login");
        return;
      }
      await fetchProjects();
      setLoading(false);
    }
    init();
  }, [router, fetchProjects]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditing(null);
    fetchProjects();
  };

  const handleEdit = (project: Project) => {
    setEditing(project);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f1f1f1]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f1f1f1]">
      <header className="border-b border-black/10 bg-[#f1f1f1]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff6a00] to-[#e85d00]">
              <LayoutDashboard className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-neutral-900">Admin Dashboard</h1>
              <p className="text-xs text-neutral-500">Manage portfolio projects</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden text-sm text-neutral-600 hover:text-[#ff6a00] sm:block"
            >
              View Site
            </Link>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-neutral-900">
              Projects ({projects.length})
            </h2>
            <p className="text-sm text-neutral-600">
              Add, edit, or remove portfolio projects
            </p>
          </div>
          {!showForm && (
            <Button
              variant="primary"
              onClick={() => {
                setEditing(null);
                setShowForm(true);
              }}
            >
              <Plus className="h-4 w-4" />
              Add Project
            </Button>
          )}
        </div>

        {showForm && (
          <div className="mb-8 rounded-2xl border border-black/10 bg-black/[0.03] p-6">
            <h3 className="mb-6 text-lg font-semibold text-neutral-900">
              {editing ? "Edit Project" : "New Project"}
            </h3>
            <ProjectForm
              initial={editing}
              onSuccess={handleFormSuccess}
              onCancel={() => {
                setShowForm(false);
                setEditing(null);
              }}
            />
          </div>
        )}

        <ProjectList
          projects={projects}
          onEdit={handleEdit}
          onRefresh={fetchProjects}
        />
      </main>
    </div>
  );
}
