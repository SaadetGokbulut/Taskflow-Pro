import React, { useEffect, useState } from 'react';
import { FilterStatus, Task } from '../Interfaces/Task';
import { StatsSummary } from '../Components/StatsSummary';
import { TaskForm } from '../Components/TaskForm';
import { TaskItem } from '../Components/TaskItem';
import { EditTaskModal } from '../Components/EditTaskModal';
import { Search, FolderOpen } from 'lucide-react';

const STORAGE_KEY = 'taskflow_pro_tasks_v2';
const LEGACY_STORAGE_KEY = 'taskflow_pro_tasks_v1';

const INTRO_TASK: Task = {
  id: 'taskflow-pro-intro',
  title: 'TaskFlow Pro Tanıtımı',
  description: 'TaskFlow Pro, günlük iş akışınızı ve görevlerinizi kolayca planlamanız için geliştirilmiş modern bir görev yönetim uygulamasıdır. Kullanıcılar yeni görevler oluşturabilir, her görev için Kategori (Geliştirme, Tasarım, Toplantı, Kişisel), Önemlilik Derecesi (Düşük, Orta, Yüksek) ve Bitiş Tarihi belirleyebilir. Form alanlarında kullanım kolaylığı sağlamak amacıyla kategori ve öncelik seçimleri açılır menü (dropdown) yapısında tasarlanmış, göz yormayan, sade ve soft renk paleti ile anlaşılır bir arayüz oluşturulmuştur. Oluşturulan görevler istenildiği zaman düzenlenebilir veya kalıcı olarak silinebilir. Ayrıca görevin yanındaki onay (tik) işaretine tıklandığında görev otomatik olarak "Tamamlanan" sekmesine aktarılır; kullanıcılar üst paneldeki özet kartları, durum filtreleri ve arama çubuğu sayesinde tüm süreçlerini anlık olarak takip edebilir.',
  category: 'Geliştirme',
  priority: 'Orta',
  dueDate: '2026-12-08',
  completed: false,
  createdAt: new Date().toISOString(),
};

const INITIAL_TASKS: Task[] = [
  INTRO_TASK,
  {
    id: '1',
    title: 'Frontend Proje Mimarisi ve Klasör Yapısını Oluştur',
    description: 'Components, Pages ve Interfaces klasörlerini standartlara uygun yapılandır.',
    category: 'Geliştirme',
    priority: 'Yüksek',
    dueDate: '2026-12-10',
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Tailwind CSS ile Responsive Arayüz Tasarımı',
    description: 'Mobil ve masaüstü ekranlar için modern kart ve form bileşenlerini tamamla.',
    category: 'Tasarım',
    priority: 'Düşük',
    dueDate: '2026-12-12',
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

function loadTasks(): Task[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (Array.isArray(saved)) return saved;

    const legacy = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY) ?? 'null');
    if (!Array.isArray(legacy)) return INITIAL_TASKS;

    const responsiveTask = INITIAL_TASKS[2];
    const migrated = (legacy as Task[]).map((task) =>
      task.id === responsiveTask.id &&
      task.title === responsiveTask.title &&
      task.description === responsiveTask.description &&
      task.priority === 'Orta'
        ? { ...task, priority: responsiveTask.priority }
        : task
    );
    const hasIntro = migrated.some((task) =>
      task.id === INTRO_TASK.id || task.title.trim() === INTRO_TASK.title
    );
    return hasIntro ? migrated : [INTRO_TASK, ...migrated];
  } catch {
    return INITIAL_TASKS;
  }
}

export const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);

  const [filter, setFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // 1. EKLEME (Create)
  const handleAddTask = (newTaskData: Omit<Task, 'id' | 'completed' | 'createdAt'>) => {
    const newTask: Task = {
      ...newTaskData,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // 2. GÜNCELLEME (Update - Tamamlandı Durumu & İçerik)
  const handleToggleComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  // 3. SİLME (Delete)
  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // 4. LİSTELEME & FİLTRELEME (Read)
  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      filter === 'all'
        ? true
        : filter === 'completed'
        ? task.completed
        : !task.completed;

    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <StatsSummary tasks={tasks} />

      <TaskForm onAddTask={handleAddTask} />

      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl w-fit">
            {(
              [
                { key: 'all', label: 'Tümü' },
                { key: 'active', label: 'Aktif' },
                { key: 'completed', label: 'Tamamlanan' },
              ] as { key: FilterStatus; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
                  filter === tab.key
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Görevlerde ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {filteredTasks.length > 0 ? (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onEdit={setEditingTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center space-y-2">
            <FolderOpen className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-medium text-slate-700">Gösterilecek görev bulunamadı</p>
            <p className="text-xs text-slate-400">
              Yeni bir görev ekleyebilir veya arama/filtre kriterlerinizi değiştirebilirsiniz.
            </p>
          </div>
        )}
      </section>

      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onUpdateTask={handleUpdateTask}
        />
      )}
    </main>
  );
};
