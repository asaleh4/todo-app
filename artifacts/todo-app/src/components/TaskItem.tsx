import { useState, useRef } from "react";
import { Trash2 } from "lucide-react";
import { type Task } from "@/lib/store";

interface TaskItemProps {
  task: Task;
  projectId: string;
  accentColor: string;
  onToggle: (projectId: string, taskId: string) => void;
  onDelete: (projectId: string, taskId: string) => void;
  onEdit: (projectId: string, taskId: string, text: string) => void;
}

export default function TaskItem({
  task,
  projectId,
  accentColor,
  onToggle,
  onDelete,
  onEdit,
}: TaskItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.text);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function startEdit() {
    if (task.completed) return;
    setEditing(true);
    setEditValue(task.text);
    setTimeout(() => {
      textareaRef.current?.focus();
      textareaRef.current?.select();
    }, 0);
  }

  function commitEdit() {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== task.text) {
      onEdit(projectId, task.id, trimmed);
    } else if (!trimmed) {
      setEditValue(task.text);
    }
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      commitEdit();
    }
    if (e.key === "Escape") {
      setEditValue(task.text);
      setEditing(false);
    }
  }

  return (
    <div
      className={`group flex items-start gap-2.5 px-4 py-2 rounded-lg mx-1 transition-colors ${
        task.completed
          ? "bg-muted/40"
          : "hover:bg-muted/50"
      }`}
      data-testid={`task-item-${task.id}`}
    >
      <button
        onClick={() => onToggle(projectId, task.id)}
        data-testid={`checkbox-task-${task.id}`}
        className="flex-shrink-0 mt-0.5 w-[17px] h-[17px] rounded-[5px] border-2 border-border transition-all relative focus:outline-none"
        style={
          task.completed
            ? { backgroundColor: accentColor, borderColor: accentColor }
            : {}
        }
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
      >
        {task.completed && (
          <svg
            className="absolute inset-0 w-full h-full p-0.5"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path
              d="M2 6l3 3 5-5"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {editing ? (
        <textarea
          ref={textareaRef}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
          rows={2}
          className="flex-1 text-[13.5px] leading-snug bg-muted rounded px-1.5 py-0.5 resize-none outline-none border border-primary text-foreground font-sans"
          data-testid={`input-edit-task-${task.id}`}
        />
      ) : (
        <span
          className={`flex-1 text-[13.5px] leading-snug break-words cursor-text select-text transition-colors ${
            task.completed
              ? "line-through text-muted-foreground"
              : "text-foreground"
          }`}
          onDoubleClick={startEdit}
          data-testid={`text-task-${task.id}`}
        >
          {task.text}
        </span>
      )}

      <button
        onClick={() => onDelete(projectId, task.id)}
        data-testid={`btn-delete-task-${task.id}`}
        className="flex-shrink-0 mt-0.5 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all"
        aria-label="Delete task"
      >
        <Trash2 size={13} />
      </button>
    </div>
  );
}
