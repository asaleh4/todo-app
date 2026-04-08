export interface Task {
  id: string;
  text: string;
  completed: boolean;
  completedAt?: number;
  createdAt: number;
}

export interface Project {
  id: string;
  name: string;
  color: string;
  tasks: Task[];
  createdAt: number;
}

export type AppData = {
  projects: Project[];
};

const STORAGE_KEY = "todo-app-data";

const PROJECT_COLORS = [
  "#5b5ef4",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
  "#14b8a6",
];

let colorIndex = 0;

export function getNextColor(): string {
  const color = PROJECT_COLORS[colorIndex % PROJECT_COLORS.length];
  colorIndex++;
  return color;
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppData;
      if (parsed && Array.isArray(parsed.projects)) {
        colorIndex = parsed.projects.length;
        return parsed;
      }
    }
  } catch {
  }
  const defaultData: AppData = {
    projects: [
      {
        id: generateId(),
        name: "Personal",
        color: PROJECT_COLORS[0],
        tasks: [
          { id: generateId(), text: "Buy groceries", completed: false, createdAt: Date.now() - 3000 },
          { id: generateId(), text: "Read a book", completed: false, createdAt: Date.now() - 2000 },
          { id: generateId(), text: "Go for a run", completed: true, completedAt: Date.now() - 1000, createdAt: Date.now() - 5000 },
        ],
        createdAt: Date.now() - 100000,
      },
      {
        id: generateId(),
        name: "Work",
        color: PROJECT_COLORS[1],
        tasks: [
          { id: generateId(), text: "Prepare Q2 report", completed: false, createdAt: Date.now() - 4000 },
          { id: generateId(), text: "Team standup notes", completed: false, createdAt: Date.now() - 3000 },
          { id: generateId(), text: "Review pull requests", completed: true, completedAt: Date.now() - 500, createdAt: Date.now() - 6000 },
        ],
        createdAt: Date.now() - 90000,
      },
    ],
  };
  colorIndex = 2;
  saveData(defaultData);
  return defaultData;
}

export function saveData(data: AppData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function createProject(name: string, color: string): Project {
  return {
    id: generateId(),
    name,
    color,
    tasks: [],
    createdAt: Date.now(),
  };
}

export function createTask(text: string): Task {
  return {
    id: generateId(),
    text,
    completed: false,
    createdAt: Date.now(),
  };
}
