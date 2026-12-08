import React from 'react';
import { Task } from '../Interfaces/Task';
import { ListTodo, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

interface StatsSummaryProps {
  tasks: Task[];
}

export const StatsSummary: React.FC<StatsSummaryProps> = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter((t) => t.priority === 'Yüksek' && !t.completed).length;

  const stats = [
    {
      label: 'Toplam Görev',
      value: total,
      icon: ListTodo,
      color: 'text-slate-700 bg-slate-100',
    },
    {
      label: 'Devam Eden',
      value: pending,
      icon: Clock,
      color: 'text-amber-700 bg-amber-100',
    },
    {
      label: 'Tamamlanan',
      value: completed,
      icon: CheckCircle2,
      color: 'text-emerald-700 bg-emerald-100',
    },
    {
      label: 'Kritik Öncelik',
      value: highPriority,
      icon: AlertCircle,
      color: 'text-rose-700 bg-rose-100',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between"
          >
            <div>
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{item.value}</p>
            </div>
            <div className={`p-3 rounded-xl ${item.color}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
};
