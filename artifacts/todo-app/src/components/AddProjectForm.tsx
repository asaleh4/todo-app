import { useState, useRef, useEffect } from "react";

interface AddProjectFormProps {
  onAdd: (name: string) => void;
  onCancel: () => void;
}

export default function AddProjectForm({ onAdd, onCancel }: AddProjectFormProps) {
  const [name, setName] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") onCancel();
  }

  return (
    <div className="bg-card border border-card-border rounded-xl shadow-[var(--shadow)] p-4 flex flex-col gap-3">
      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        New project
      </label>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          ref={inputRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Project name"
          className="bg-muted border border-transparent rounded-lg px-3 py-2 text-sm font-semibold text-foreground placeholder:text-muted-foreground placeholder:font-normal outline-none focus:border-primary focus:bg-background transition-colors"
          data-testid="input-new-project-name"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={!name.trim()}
            data-testid="btn-create-project"
            className="flex-1 bg-primary text-primary-foreground rounded-lg py-2 text-sm font-medium hover:opacity-90 disabled:opacity-40 disabled:cursor-default transition-opacity"
          >
            Create project
          </button>
          <button
            type="button"
            onClick={onCancel}
            data-testid="btn-cancel-add-project"
            className="bg-muted text-muted-foreground rounded-lg px-3 py-2 text-sm hover:bg-border hover:text-foreground transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
