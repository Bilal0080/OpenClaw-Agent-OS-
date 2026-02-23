import React from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, Cpu, Layers, Terminal, Lock } from 'lucide-react';

export const AgentLab: React.FC = () => {
  const patterns = [
    { title: 'Reflection', desc: 'The agent reviews its own work to improve quality and catch errors.', icon: Zap },
    { title: 'Tool Use', desc: 'The agent interacts with external APIs and systems to perform actions.', icon: Terminal },
    { title: 'Planning', desc: 'Breaking down complex goals into a sequence of actionable steps.', icon: Layers },
    { title: 'Multi-Agent', desc: 'Multiple specialized agents collaborating to solve a problem.', icon: Shield },
    { title: 'Memory', desc: 'Maintaining context and learning from past interactions.', icon: Cpu },
    { title: 'Dynamic Routing', desc: 'Directing tasks to the most appropriate model or skill.', icon: Terminal },
  ];

  return (
    <div className="p-10 max-w-5xl mx-auto space-y-16">
      <header className="space-y-4">
        <h1 className="text-5xl font-black tracking-tighter">Agent Architecture Lab</h1>
        <p className="text-lg text-black/60 font-medium max-w-2xl">
          Understanding the 6 universal patterns and the evolution from OpenClaw to NanoClaw.
        </p>
      </header>

      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black uppercase tracking-widest">The 6 Universal Patterns</h2>
          <div className="h-px flex-1 bg-black/5 mx-6" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {patterns.map((p) => (
            <div key={p.title} className="p-6 bg-white border border-black/5 rounded-3xl space-y-3">
              <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center">
                <p.icon size={20} />
              </div>
              <h3 className="font-bold text-lg">{p.title}</h3>
              <p className="text-sm text-black/60 font-medium leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <h2 className="text-2xl font-black uppercase tracking-widest">Claude Code & tmux</h2>
          <div className="bg-white border border-black/5 p-8 rounded-3xl space-y-4">
            <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center">
              <Terminal size={24} />
            </div>
            <h3 className="text-xl font-bold">Real Delegation</h3>
            <p className="text-sm text-black/60 font-medium leading-relaxed">
              Set up real delegation from your AI Employee to <strong>Claude Code</strong> via <strong>tmux</strong>. This allows your agent to spawn long-running terminal sessions that you can verify and interact with.
            </p>
            <div className="p-4 bg-black/5 rounded-2xl font-mono text-[10px] space-y-1">
              <div className="text-black/40"># Start a new delegation session</div>
              <div>tmux new-session -d -s agent-task 'claude-code'</div>
              <div className="text-black/40"># Verify the work</div>
              <div>tmux attach-session -t agent-task</div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-black uppercase tracking-widest">MCP & Portable Skills</h2>
          <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-3xl space-y-4">
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center">
              <Cpu size={24} />
            </div>
            <h3 className="text-xl font-bold text-emerald-900">Vertical Intelligence</h3>
            <p className="text-sm text-emerald-800 font-medium leading-relaxed">
              Model Context Protocol (MCP) creates portable vertical intelligence for any profession. Skills are no longer locked to a single framework.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {['Legal Analyst', 'Medical Scribe', 'DevOps Eng', 'Research Asst'].map(s => (
                <div key={s} className="px-3 py-2 bg-white/50 rounded-xl text-[10px] font-bold text-emerald-700 border border-emerald-200 text-center">
                  {s} Skill
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border border-black/5 p-10 rounded-[3rem] space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-widest">Architecture Mapping</h2>
            <p className="text-sm text-black/60 font-medium leading-relaxed">
              OpenClaw's architecture can be mapped to any other agent framework (LangChain, AutoGPT, CrewAI) in minutes by identifying the core components:
            </p>
            <ul className="grid grid-cols-2 gap-4">
              {[
                { label: 'Orchestrator', val: 'The Brain' },
                { label: 'Executor', val: 'The Body' },
                { label: 'Context', val: 'The Memory' },
                { label: 'Interface', val: 'The Tool' },
              ].map(item => (
                <li key={item.label} className="p-4 bg-black/5 rounded-2xl">
                  <div className="text-[10px] font-black uppercase tracking-widest text-black/40">{item.label}</div>
                  <div className="text-xs font-bold">{item.val}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-widest text-rose-600">Unsolved Problems</h2>
            <p className="text-sm text-black/60 font-medium leading-relaxed">
              While OpenClaw proved agents can work, several hard problems remain at the frontier:
            </p>
            <div className="space-y-3">
              {[
                'Long-term Coherence in multi-day tasks',
                'Recursive Self-Improvement safety bounds',
                'Cross-domain Tool Discovery without manual mapping',
                'Verifiable Execution in non-deterministic environments'
              ].map(p => (
                <div key={p} className="flex items-center gap-3 p-3 bg-rose-50 rounded-xl border border-rose-100">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  <span className="text-xs font-bold text-rose-900">{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
