import React, { useState, useEffect } from 'react';
import { Mail, Calendar, HardDrive, CheckCircle2, AlertCircle, ExternalLink, Globe, Send } from 'lucide-react';
import { motion } from 'motion/react';

export const Integrations: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const checkStatus = async () => {
    try {
      const res = await fetch('/api/user/status');
      const data = await res.json();
      setIsConnected(data.connected);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkStatus();
    
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        setIsConnected(true);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleConnect = async () => {
    try {
      const response = await fetch('/api/auth/google/url');
      const { url } = await response.json();
      window.open(url, 'google_oauth', 'width=600,height=700');
    } catch (error) {
      console.error('OAuth error:', error);
    }
  };

  const services = [
    { name: 'Gmail', icon: Mail, description: 'Draft emails, manage threads, and automate replies.' },
    { name: 'Calendar', icon: Calendar, description: 'Schedule meetings, check availability, and manage events.' },
    { name: 'Drive', icon: HardDrive, description: 'Organize files, search documents, and manage permissions.' },
    { name: 'WhatsApp', icon: Globe, description: 'Deploy your agent to WhatsApp using Twilio or Meta API.' },
    { name: 'Telegram', icon: Send, description: 'Connect to Telegram Bot API for instant messaging access.' },
  ];

  if (isLoading) return <div className="p-10 text-center font-bold uppercase tracking-widest opacity-20">Loading...</div>;

  return (
    <div className="p-10 max-w-4xl mx-auto space-y-10">
      <header>
        <h1 className="text-4xl font-black tracking-tighter mb-2">Workspace Integrations</h1>
        <p className="text-black/60 font-medium">Connect your AI Employee to real-world productivity tools.</p>
      </header>

      <div className="bg-white border border-black/5 rounded-3xl p-8 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center text-white">
            <CheckCircle2 size={32} className={isConnected ? "text-emerald-400" : "text-white/20"} />
          </div>
          <div>
            <h2 className="text-xl font-bold">Google Workspace</h2>
            <p className="text-sm text-black/40 font-medium">
              {isConnected ? 'Connected and authorized' : 'Connect to enable Gmail, Calendar, and Drive access'}
            </p>
          </div>
        </div>
        <button
          onClick={handleConnect}
          className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
            isConnected 
              ? "bg-emerald-500/10 text-emerald-600 cursor-default" 
              : "bg-black text-white hover:scale-105 active:scale-95"
          }`}
        >
          {isConnected ? 'Connected' : 'Connect Account'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service) => (
          <motion.div
            key={service.name}
            whileHover={{ y: -4 }}
            className="bg-white border border-black/5 rounded-2xl p-6 space-y-4"
          >
            <div className="w-10 h-10 bg-black/5 rounded-xl flex items-center justify-center text-black">
              <service.icon size={20} />
            </div>
            <h3 className="font-bold">{service.name}</h3>
            <p className="text-xs text-black/60 leading-relaxed font-medium">{service.description}</p>
          </motion.div>
        ))}
      </div>

      <section className="bg-zinc-900 text-white p-10 rounded-[3rem] space-y-6">
        <h2 className="text-2xl font-bold">Free Messaging Setup</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-emerald-400 font-bold uppercase tracking-widest text-xs">Telegram (Easiest)</h3>
            <ol className="text-sm space-y-2 opacity-80 list-decimal pl-4">
              <li>Message <strong>@BotFather</strong> on Telegram.</li>
              <li>Use <code>/newbot</code> to create your agent.</li>
              <li>Copy the <strong>API Token</strong>.</li>
              <li>Set <code>TELEGRAM_BOT_TOKEN</code> in your environment.</li>
            </ol>
          </div>
          <div className="space-y-4">
            <h3 className="text-emerald-400 font-bold uppercase tracking-widest text-xs">WhatsApp (via Twilio)</h3>
            <ol className="text-sm space-y-2 opacity-80 list-decimal pl-4">
              <li>Create a free <strong>Twilio</strong> account.</li>
              <li>Activate the <strong>WhatsApp Sandbox</strong>.</li>
              <li>Configure your webhook to point to your app's <code>/api/whatsapp</code>.</li>
              <li>Start delegating tasks via chat.</li>
            </ol>
          </div>
        </div>
      </section>

      {!isConnected && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex gap-4 items-start">
          <AlertCircle className="text-amber-600 shrink-0" size={20} />
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-amber-900 uppercase tracking-widest">Setup Required</h4>
            <p className="text-xs text-amber-800 font-medium leading-relaxed">
              To use these integrations, you must configure your Google Cloud Project with the following callback URL:
            </p>
            <code className="block bg-white/50 p-2 rounded border border-amber-200 text-[10px] font-mono break-all">
              {window.location.origin}/auth/callback
            </code>
          </div>
        </div>
      )}
    </div>
  );
};
