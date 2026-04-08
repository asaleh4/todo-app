import { useState, useCallback } from "react";
import { Moon, Sun, Plus } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import {
  loadData,
  saveData,
  createProject,
  createTask,
  getNextColor,
  type Project,
  type AppData,
} from "@/lib/store";
import ProjectColumn from "@/components/ProjectColumn";
import AddProjectForm from "@/components/AddProjectForm";

function useAppData() {
  const [data, setData] = useState<AppData>(loadData);

  const update = useCallback((updater: (prev: AppData) => AppData) => {
    setData((prev) => {
      const next = updater(prev);
      saveData(next);
      return next;
    });
  }, []);

  return { data, update };
}

export default function Board() {
  const { theme, toggleTheme } = useTheme();
  const { data, update } = useAppData();
  const [showAddProject, setShowAddProject] = useState(false);

  const totalRemaining = data.projects.reduce(
    (sum, p) => sum + p.tasks.filter((t) => !t.completed).length,
    0
  );

  function handleAddProject(name: string) {
    const color = getNextColor();
    const project = createProject(name.trim(), color);
    update((prev) => ({ projects: [...prev.projects, project] }));
    setShowAddProject(false);
  }

  function handleDeleteProject(projectId: string) {
    update((prev) => ({
      projects: prev.projects.filter((p) => p.id !== projectId),
    }));
  }

  function handleRenameProject(projectId: string, name: string) {
    update((prev) => ({
      projects: prev.projects.map((p) =>
        p.id === projectId ? { ...p, name } : p
      ),
    }));
  }

  function handleAddTask(projectId: string, text: string) {
    const task = createTask(text.trim());
    update((prev) => ({
      projects: prev.projects.map((p) =>
        p.id === projectId ? { ...p, tasks: [...p.tasks, task] } : p
      ),
    }));
  }

  function handleToggleTask(projectId: string, taskId: string) {
    update((prev) => ({
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        return {
          ...p,
          tasks: p.tasks.map((t) => {
            if (t.id !== taskId) return t;
            const completed = !t.completed;
            return {
              ...t,
              completed,
              completedAt: completed ? Date.now() : undefined,
            };
          }),
        };
      }),
    }));
  }

  function handleDeleteTask(projectId: string, taskId: string) {
    update((prev) => ({
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? { ...p, tasks: p.tasks.filter((t) => t.id !== taskId) }
          : p
      ),
    }));
  }

  function handleEditTask(projectId: string, taskId: string, text: string) {
    update((prev) => ({
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              tasks: p.tasks.map((t) =>
                t.id === taskId ? { ...t, text } : t
              ),
            }
          : p
      ),
    }));
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <header className="flex-shrink-0 flex items-center gap-3 px-7 py-4 border-b border-border bg-card shadow-sm">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <h1 className="text-[17px] font-semibold tracking-tight text-foreground">
            Yoyo's Task Board
          </h1>
          <span
            className="text-xs bg-accent text-accent-foreground rounded-full px-2.5 py-0.5 font-medium select-none"
            data-testid="global-task-count"
          >
            {totalRemaining} {totalRemaining === 1 ? "task" : "tasks"} remaining
          </span>
        </div>
        <button
          onClick={toggleTheme}
          data-testid="toggle-theme"
          className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </header>

      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex gap-4 p-6 h-full items-start min-w-max">
          {data.projects.map((project: Project) => (
            <ProjectColumn
              key={project.id}
              project={project}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              onEditTask={handleEditTask}
              onDeleteProject={handleDeleteProject}
              onRenameProject={handleRenameProject}
            />
          ))}

          <div className="w-[300px] min-w-[300px] flex flex-col gap-2">
            {showAddProject ? (
              <AddProjectForm
                onAdd={handleAddProject}
                onCancel={() => setShowAddProject(false)}
              />
            ) : (
              <button
                data-testid="show-add-project"
                onClick={() => setShowAddProject(true)}
                className="flex items-center gap-2 w-full px-4 py-3.5 rounded-xl border-2 border-dashed border-border text-muted-foreground text-sm font-medium hover:border-primary hover:text-primary hover:bg-accent transition-colors"
              >
                <Plus size={16} />
                Add project
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
