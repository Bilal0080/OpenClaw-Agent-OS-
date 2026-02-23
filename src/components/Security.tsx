import React from 'react';
import { Shield, Lock, Eye, Zap, Server, Globe } from 'lucide-react';

export const Security: React.FC = () => {
  return (
    <div className="p-10 max-w-4xl mx-auto space-y-12">
      <header>
        <h1 className="text-4xl font-black tracking-tighter mb-2">Security & Isolation</h1>
        <p className="text-black/60 font-medium">How NanoClaw protects your data while giving agents autonomy.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border border-black/5 p-8 rounded-3xl space-y-6">
          <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center">
            <Shield size={24} />
          </div>
          <h2 className="text-2xl font-bold">Body + Brain</h2>
          <p className="text-sm text-black/60 font-medium leading-relaxed">
            The fundamental architecture of secure agents. The <strong>Brain</strong> (the LLM) is decoupled from the <strong>Body</strong> (the execution environment).
          </p>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Eye size={14} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest">Brain</h4>
                <p className="text-[10px] text-black/40 font-medium">Handles reasoning, planning, and decision making. Never has direct shell access.</p>
              </div>
            </li>
            <li className="flex gap-3">
              <div className="w-6 h-6 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <Zap size={14} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest">Body</h4>
                <p className="text-[10px] text-black/40 font-medium">The transient container where code is executed. Destroyed after every task.</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-zinc-900 text-white p-8 rounded-3xl space-y-6">
          <div className="w-12 h-12 bg-white/10 text-white rounded-2xl flex items-center justify-center">
            <Lock size={24} />
          </div>
          <h2 className="text-2xl font-bold">Container Isolation</h2>
          <p className="text-sm text-white/60 font-medium leading-relaxed">
            Every task runs in a fresh, isolated container. This prevents persistent threats and data leakage between sessions.
          </p>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <Server size={14} className="text-emerald-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Resource Quotas</span>
              </div>
              <p className="text-[10px] opacity-50">Strict limits on CPU, Memory, and Disk usage to prevent DoS attacks.</p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <Globe size={14} className="text-emerald-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Network Sandboxing</span>
              </div>
              <p className="text-[10px] opacity-50">Agents can only access approved domains and APIs. No internal network scanning.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black text-white p-10 rounded-[3rem] flex items-center justify-between">
        <div className="max-w-md">
          <h2 className="text-2xl font-bold mb-2">MCP & Agent Skills</h2>
          <p className="text-sm opacity-60 font-medium">
            Model Context Protocol (MCP) allows for portable vertical intelligence. Skills can be moved between any agent framework securely.
          </p>
        </div>
        <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center">
          <Zap size={40} className="text-emerald-400" />
        </div>
      </div>
    </div>
  );
};
