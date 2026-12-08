import React from 'react';
import { CheckSquare, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-indigo-600 text-white p-2 rounded-xl shadow-sm">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight text-slate-900">
              TaskFlow <span className="text-indigo-600">Pro</span>
            </span>
            <p className="text-xs text-slate-500 hidden sm:block">
              Akıllı Görev & İş Akışı Yönetimi
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full border border-indigo-100">
          <Sparkles className="w-3.5 h-3.5" />
          <span>LocalStorage Senkronize</span>
        </div>
      </div>
    </header>
  );
};
