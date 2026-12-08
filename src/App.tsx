import React from 'react';
import { Navbar } from './Components/Navbar';
import { Dashboard } from './Pages/Dashboard';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <div className="flex-1">
        <Dashboard />
      </div>
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-400">
        TaskFlow Pro &copy; {new Date().getFullYear()} — ReactJS & Tailwind CSS ile geliştirilmiştir.
      </footer>
    </div>
  );
}

export default App;
