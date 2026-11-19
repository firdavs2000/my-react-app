import React from 'react';
import { 
  LayoutGrid, 
  Columns, 
  ListTodo, 
  Users, 
  Settings, 
  ChevronDown 
} from 'lucide-react';

// Ma'lumotlar uchun interfeyslar
interface NavItem {
  name: string;
  icon: React.ElementType; // <-- LucideIcon o'rniga React.ElementType ishlatamiz
  active: boolean;
}

interface ProjectItem {
  name: string;
  active: boolean;
}

export default function Sidebar() {
  const navItems: NavItem[] = [
    { name: 'Overview', icon: LayoutGrid, active: false },
    { name: 'Projects', icon: Columns, active: true },
    { name: 'My tasks', icon: ListTodo, active: false },
    { name: 'Team', icon: Users, active: false },
  ];

  const projects: ProjectItem[] = [
    { name: 'Website Redesign', active: true },
    { name: 'Mobile App', active: false },
    { name: 'Admin Panel', active: false },
  ];

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col justify-between p-4 select-none shrink-0">
      
      {/* YUQORI QISM */}
      <div>
        {/* 1. Logo */}
        <div className="flex items-center gap-2.5 px-2 mb-5">
          <div className="w-7 h-7 bg-indigo-600 text-white rounded-lg flex items-center justify-center font-bold text-xs shadow-sm">
            TF
          </div>
          <span className="font-bold text-lg text-gray-900 tracking-tight">TaskFlow</span>
        </div>

        {/* 2. Workspace Selector */}
        <div className="border border-gray-200 rounded-xl p-2.5 mb-6 hover:border-gray-300 transition-colors cursor-pointer bg-white">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 block">
            Workspace
          </span>
          <div className="flex items-center justify-between mt-0.5">
            <span className="text-sm font-semibold text-gray-800">Frontend Team</span>
            <ChevronDown size={15} className="text-gray-500" />
          </div>
        </div>

        {/* 3. Asosiy Navigatsiya */}
        <nav className="space-y-1 mb-7">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href="#"
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  item.active
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon size={18} strokeWidth={item.active ? 2.2 : 1.8} />
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* 4. Loyihalar Ro'yxati */}
        <div>
          <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
            Projects
          </span>
          <div className="space-y-1">
            {projects.map((project) => (
              <a
                key={project.name}
                href="#"
                className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  project.active
                    ? 'text-indigo-600 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    project.active ? 'bg-indigo-600' : 'bg-gray-400'
                  }`}
                />
                {project.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* PASTKI QISM */}
      <div className="space-y-3">
        {/* Promo / Info Card */}
        <div className="bg-gray-50/80 border border-gray-100 rounded-xl p-3.5">
          <h4 className="text-xs font-bold text-gray-800">Better work, together.</h4>
          <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
            One clear place for every idea, task and teammate.
          </p>
        </div>

        {/* Settings tugmasi */}
        <a
          href="#"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <Settings size={18} strokeWidth={1.8} />
          Settings
        </a>

        {/* User Profile */}
        <div className="pt-3 border-t border-gray-100 flex items-center gap-3 px-1">
          <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 font-bold text-xs flex items-center justify-center shrink-0">
            SK
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-gray-800 truncate">Sirojiddin Khamidov</p>
            <p className="text-[11px] text-gray-400 truncate">Workspace owner</p>
          </div>
        </div>
      </div>

    </aside>
  );
}