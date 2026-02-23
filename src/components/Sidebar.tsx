import React from 'react';
import { Users, Link2, BookOpen, Settings, ShieldCheck } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type View = 'workforce' | 'integrations' | 'lab' | 'security';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const items = [
    { id: 'workforce', label: 'Workforce', icon: Users },
    { id: 'integrations', label: 'Integrations', icon: Link2 },
    { id: 'lab', label: 'Agent Lab', icon: BookOpen },
    { id: 'security', label: 'Security', icon: ShieldCheck },
  ];

  return (
    <div className="w-64 border-r border-black/5 flex flex-col p-6 bg-white shrink-0">
      <div className="mb-10 px-2">
        <div className="text-xl font-black tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
            <Settings size={18} />
          </div>
          OpenClaw
        </div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-black/40 mt-1">
          Agent Management System
        </div>
      </div>

      <nav className="space-y-1">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              currentView === item.id
                ? "bg-black text-white shadow-lg shadow-black/10"
                : "text-black/40 hover:bg-black/5 hover:text-black"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto p-4 bg-black/5 rounded-2xl">
        <div className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-2">System Status</div>
        <div className="flex items-center gap-2 text-xs font-bold">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          NanoClaw v1.2 Active
        </div>
      </div>
    </div>
  );
};
