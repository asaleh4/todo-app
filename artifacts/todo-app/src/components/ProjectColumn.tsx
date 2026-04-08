import { useState, useRef } from "react";
import { MoreHorizontal, Trash2, Pencil, Check } from "lucide-react";
import { type Project, type Task } from "@/lib/store";
import TaskItem from "@/components/TaskItem";
import AddTaskInput from "@/components/AddTaskInput";

interface ProjectColumnProps {
  project: Project;
  onAddTask: (projectId: string, text: string) => void;
  onToggleTask: (projectId: string, taskId: string) => void;
  onDeleteTask: (projectId: string, taskId: string) => void;
  onEditTask: (projectId: string, taskId: string, text: string) => void;
  onDeleteProject: (projectId: string) => void;
  onRenameProject: (projectId: string, name: string) => void;
}

export default function ProjectColumn({
  project,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onEditTask,
  onDeleteProject,
  onRenameProject,
}: ProjectColumnProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [nameValue, setNameValue] = useState(project.name);
  const menuRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const activeTasks = project.tasks.filter((t) => !t.completed);
  const doneTasks = project.tasks
    .filter((t) => t.completed)
    .sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0));

  function handleMenuToggle() {
    setMenuOpen((o) => !o);
  }

  function startRename() {
    setMenuOpen(false);
    setRenaming(true);
    setNameValue(project.name);
    setTimeout(() => nameInputRef.current?.focus(), 0);
  }

  function commitRename() {
    const trimmed = nameValue.trim();
    if (trimmed && trimmed !== project.name) {
      onRenameProject(project.id, trimmed);
    }
    setRenaming(false);
  }

  function handleNameKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") commitRename();
    if (e.key === "Escape") {
      setNameValue(project.name);
      setRenaming(false);
    }
  }

  function handleDeleteProject() {
    setMenuOpen(false);
    onDeleteProject(project.id);
  }

  const activeCount = activeTasks.length;

  return (
    <div
      className="group relative flex flex-col bg-card border border-card-border rounded-xl shadow-[var(--shadow)] w-[300px] min-w-[300px] max-h-[calc(100vh-112px)]"
      data-testid={`project-column-${project.id}`}
    >
      <div className="flex-shrink-0 flex items-center gap-2 px-4 pt-4 pb-2">
        <span
          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: project.color }}
        />
        {renaming ? (
          <div className="flex-1 flex items-center gap-1 min-w-0">
            <input
              ref={nameInputRef}
              value={nameValue}
              onChange={(e) => setNameValue(e.target.value)}
              onBlur={commitRename}
              onKeyDown={handleNameKeyDown}
              className="flex-1 text-sm font-semibold bg-muted rounded px-1.5 py-0.5 outline-none border border-primary min-w-0 text-foreground"
              data-testid={`input-rename-${project.id}`}
            />
            <button
              onClick={commitRename}
              className="text-primary hover:text-primary/80 transition-colors"
              data-testid={`btn-commit-rename-${project.id}`}
            >
              <Check size={14} />
            </button>
          </div>
        ) : (
          <span className="flex-1 text-sm font-semibold text-foreground truncate">
            {project.name}
          </span>
        )}
        <span className="text-xs text-muted-foreground bg-muted rounded-full px-2 py-0.5 flex-shrink-0 select-none">
          {activeCount}
        </span>
        <div className="relative" ref={menuRef}>
          <button
            onClick={handleMenuToggle}
            data-testid={`btn-menu-${project.id}`}
            className="text-muted-foreground hover:text-foreground hover:bg-muted rounded-md p-1 transition-colors opacity-0 group-hover:opacity-100"
            style={{ opacity: menuOpen ? 1 : undefined }}
          >
            <MoreHorizontal size={16} />
          </button>
          {menuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setMenuOpen(false)}
              />
              <div className="absolute right-0 top-7 z-50 bg-popover border border-popover-border rounded-lg shadow-[var(--shadow-lg)] py-1 min-w-[160px]">
                <button
                  onClick={startRename}
                  data-testid={`btn-rename-${project.id}`}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors rounded-md mx-auto"
                >
                  <Pencil size={14} />
                  Rename project
                </button>
                <button
                  onClick={handleDeleteProject}
                  data-testid={`btn-delete-project-${project.id}`}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors rounded-md mx-auto"
                >
                  <Trash2 size={14} />
                  Delete project
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex-shrink-0 px-3 py-2 border-b border-border">
        <AddTaskInput
          projectId={project.id}
          onAdd={onAddTask}
        />
      </div>

      <div className="flex-1 overflow-y-auto py-2 scrollbar-thin">
        {activeTasks.length === 0 && doneTasks.length === 0 && (
          <div className="px-4 py-6 text-center text-muted-foreground text-xs">
            No tasks yet. Add one above.
          </div>
        )}

        {activeTasks.map((task: Task) => (
          <TaskItem
            key={task.id}
            task={task}
            projectId={project.id}
            accentColor={project.color}
            onToggle={onToggleTask}
            onDelete={onDeleteTask}
            onEdit={onEditTask}
          />
        ))}

        {doneTasks.length > 0 && (
          <>
            <div className="flex items-center gap-2 px-4 py-1 mt-1">
              <hr className="flex-1 border-border" />
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium whitespace-nowrap">
                Completed
              </span>
              <hr className="flex-1 border-border" />
            </div>
            {doneTasks.map((task: Task) => (
              <TaskItem
                key={task.id}
                task={task}
                projectId={project.id}
                accentColor={project.color}
                onToggle={onToggleTask}
                onDelete={onDeleteTask}
                onEdit={onEditTask}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
