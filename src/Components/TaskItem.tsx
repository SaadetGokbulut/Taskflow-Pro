import React from 'react';
import { Task } from '../Interfaces/Task';
import { Calendar, Edit3, Trash2, Check } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const priorityStyles: Record<Task['priority'], string> = {
  Düşük: 'bg-slate-100 text-slate-700 border-slate-200',
  Orta: 'bg-amber-50 text-amber-700 border-amber-200',
  Yüksek: 'bg-rose-50 text-rose-700 border-rose-200',
};

const categoryStyles: Record<Task['category'], string> = {
  Geliştirme: 'bg-indigo-50 text-indigo-700',
  Tasarım: 'bg-purple-50 text-purple-700',
  Toplantı: 'bg-sky-50 text-sky-700',
  Kişisel: 'bg-emerald-50 text-emerald-700',
};

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  return (
    <div
      className={`group bg-white p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-start justify-between gap-4 ${
        task.completed
          ? 'border-slate-200/70 bg-slate-50/60 opacity-75'
          : 'border-slate-200 hover:border-indigo-300 shadow-sm'
      }`}
    >
      <div className="flex items-start gap-3.5 flex-1 min-w-0">
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          aria-label="Görevi tamamlandı olarak işaretle"
          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition cursor-pointer ${
            task.completed
              ? 'bg-emerald-600 border-emerald-600 text-white'
              : 'border-slate-300 hover:border-indigo-500 bg-white'
          }`}
        >
          {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </button>

        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`text-sm sm:text-base font-semibold truncate ${
                task.completed ? 'line-through text-slate-400' : 'text-slate-900'
              }`}
            >
              {task.title}
            </h3>
            <span
              className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                categoryStyles[task.category]
              }`}
            >
              {task.category}
            </span>
            <span
              className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                priorityStyles[task.priority]
              }`}
            >
              {task.priority}
            </span>
          </div>

          {task.description && (
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {task.description}
            </p>
          )}

          <div className="flex items-center gap-3 text-xs text-slate-400 pt-1">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              Son Tarih: {task.dueDate}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onEdit(task)}
          title="Görevi Düzenle"
          className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition cursor-pointer"
        >
          <Edit3 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          title="Görevi Sil"
          className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
