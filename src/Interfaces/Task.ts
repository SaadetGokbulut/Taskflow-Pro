export type PriorityLevel = 'Düşük' | 'Orta' | 'Yüksek';
export type TaskCategory = 'Geliştirme' | 'Tasarım' | 'Toplantı' | 'Kişisel';

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: PriorityLevel;
  dueDate: string;
  completed: boolean;
  createdAt: string;
}

export type FilterStatus = 'all' | 'active' | 'completed';
