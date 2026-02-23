import React from 'react';
import { Tier, TierConfig, TierStatus } from '../types';
import { Check, Zap, Crown, Star, Shield, Gem } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, AnimatePresence } from 'motion/react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TierCardProps {
  tier: TierConfig;
  isSelected: boolean;
  onSelect: (tier: TierConfig) => void;
}

export const TierCard: React.FC<TierCardProps> = ({ tier, isSelected, onSelect }) => {
  const isPlatinum = tier.id === Tier.PLATINUM;
  const isGold = tier.id === Tier.GOLD;
  const isSilver = tier.id === Tier.SILVER;

  const getTierIcon = () => {
    switch (tier.id) {
      case Tier.PLATINUM: return <Gem size={18} />;
      case Tier.GOLD: return <Crown size={18} />;
      case Tier.SILVER: return <Shield size={18} />;
      default: return <Star size={18} />;
    }
  };

  const getStatusColor = (status: TierStatus) => {
    switch (status) {
      case TierStatus.ONLINE: return 'bg-emerald-500';
      case TierStatus.BUSY: return 'bg-amber-500';
      case TierStatus.OFFLINE: return 'bg-rose-500';
      default: return 'bg-zinc-500';
    }
  };

  return (
    <motion.div
      layout
      onClick={() => onSelect(tier)}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.2 }
      }}
      animate={{
        scale: isSelected ? 1.05 : 1,
        transition: { type: "spring", stiffness: 300, damping: 20 }
      }}
      className={cn(
        "relative flex flex-col p-8 rounded-3xl border transition-colors duration-500 cursor-pointer group overflow-hidden h-full",
        // Base styles based on tier
        !isSelected && "bg-white border-black/5 hover:border-black/20 hover:shadow-xl",
        // Platinum specific (Dark theme)
        isPlatinum && !isSelected && "hover:bg-zinc-900 hover:text-white",
        // Selected styles
        isSelected && cn(
          "z-10 shadow-2xl ring-2 ring-black ring-offset-4",
          isPlatinum ? "bg-zinc-900 text-white border-transparent" : "bg-white border-black"
        )
      )}
    >
      {/* Background Decorative Elements */}
      <AnimatePresence>
        {isSelected && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.2, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className={cn(
              "absolute -right-8 -top-8 w-32 h-32 rounded-full blur-3xl",
              isPlatinum ? "bg-white" : isGold ? "bg-yellow-400" : isSilver ? "bg-slate-400" : "bg-orange-400"
            )} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSelected && (
          <motion.div 
            initial={{ y: -20, opacity: 0, x: "-50%" }}
            animate={{ y: -12, opacity: 1, x: "-50%" }}
            exit={{ y: -20, opacity: 0, x: "-50%" }}
            className={cn(
              "absolute top-0 left-1/2 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg z-20",
              isPlatinum ? "bg-white text-black" : "bg-black text-white"
            )}
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Zap size={10} fill="currentColor" />
            </motion.div>
            Active Workforce
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-6 relative z-10">
        <div className="flex items-start justify-between mb-4">
          <motion.div 
            whileHover={{ rotate: 10, scale: 1.1 }}
            className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300",
              isSelected ? (isPlatinum ? "bg-white/10 text-white" : "bg-black text-white") : "bg-black/5 text-black/40"
            )}
          >
            {getTierIcon()}
          </motion.div>

          <div className={cn(
            "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border",
            isSelected 
              ? (isPlatinum ? "bg-white/5 border-white/10 text-white" : "bg-black/5 border-black/5 text-black") 
              : "bg-black/5 border-black/5 text-black/40"
          )}>
            <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", getStatusColor(tier.status))} />
            {tier.status}
          </div>
        </div>
        
        <h3 className={cn(
          "text-[10px] font-black uppercase tracking-[0.2em] mb-1",
          isSelected ? (isPlatinum ? "text-zinc-400" : tier.accent) : "text-black/40"
        )}>
          {tier.name} Tier
        </h3>
        
        <div className={cn(
          "text-3xl font-black tracking-tighter mb-1",
          isSelected ? (isPlatinum ? "text-white" : "text-black") : "text-black"
        )}>
          {tier.title}
        </div>
        
        <div className={cn(
          "text-lg font-bold",
          isSelected ? (isPlatinum ? "text-zinc-500" : "text-black/40") : "text-black/40"
        )}>
          {tier.price}
        </div>
      </div>

      <p className={cn(
        "text-sm leading-relaxed mb-8 font-medium relative z-10",
        isSelected ? (isPlatinum ? "text-zinc-400" : "text-black/60") : "text-black/60"
      )}>
        {tier.description}
      </p>

      <div className="mt-auto space-y-4 relative z-10">
        <div className={cn(
          "h-px w-full",
          isSelected ? (isPlatinum ? "bg-white/10" : "bg-black/5") : "bg-black/5"
        )} />
        
        <div className="space-y-3">
          {tier.features.map((feature, i) => (
            <motion.div 
              key={i} 
              initial={false}
              animate={{ x: isSelected ? 4 : 0 }}
              className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider"
            >
              <div className={cn(
                "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0",
                isSelected ? (isPlatinum ? "bg-white/10 text-white" : "bg-black text-white") : "bg-black/5 text-black/20"
              )}>
                <Check size={10} strokeWidth={4} />
              </div>
              <span className={isSelected ? (isPlatinum ? "text-zinc-300" : "text-black/80") : "text-black/50"}>
                {feature}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(tier);
        }}
        className={cn(
          "mt-10 w-full py-4 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 relative z-10",
          isSelected
            ? (isPlatinum ? "bg-white text-black hover:bg-zinc-200" : "bg-black text-white hover:bg-zinc-800")
            : "bg-black/5 text-black group-hover:bg-black group-hover:text-white"
        )}
      >
        {isSelected ? "Proceed to Hub" : "Hire Now"}
      </motion.button>
    </motion.div>
  );
};
