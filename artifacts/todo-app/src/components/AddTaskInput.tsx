import { useState } from "react";
import { Plus } from "lucide-react";

interface AddTaskInputProps {
  projectId: string;
  onAdd: (projectId: string, text: string) => void;
}

export default function AddTaskInput({ projectId, onAdd }: AddTaskInputProps) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(projectId, trimmed);
    setValue("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleSubmit(e as unknown as React.FormEvent);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add a task..."
        className="flex-1 bg-muted border border-transparent rounded-lg px-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:bg-background transition-colors"
        data-testid={`input-add-task-${projectId}`}
      />
      <button
        type="submit"
        disabled={!value.trim()}
        data-testid={`btn-add-task-${projectId}`}
        className="flex-shrink-0 bg-primary text-primary-foreground rounded-lg px-3 py-1.5 text-sm font-medium hover:opacity-90 disabled:opacity-40 disabled:cursor-default transition-opacity flex items-center gap-1"
      >
        <Plus size={14} />
        Add
      </button>
    </form>
  );
}
