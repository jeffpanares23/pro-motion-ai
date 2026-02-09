
export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in_progress',
  REVIEW = 'review',
  DONE = 'done'
}

export enum TaskPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  skills: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId?: string;
  startDate?: string;
  endDate?: string;
  riskScore: number; // 0-10
  riskReason?: string;
  parentId?: string;
  isRecurring?: boolean;
}

export interface StagedTask extends Partial<Task> {
  tempId: string;
  aiRationale?: string;
}

export interface TaskTemplate {
  id: string;
  name: string;
  description: string;
  tasks: Partial<Task>[];
}

export interface AppState {
  tasks: Task[];
  team: TeamMember[];
  templates: TaskTemplate[];
  lastExtraction?: string;
}
