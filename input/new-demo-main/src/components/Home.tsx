import React from 'react';
import { motion } from 'motion/react';
import { Camera, Library, Globe } from 'lucide-react';
import { View } from '../types';

interface HomeProps {
  onNavigate: (view: View) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-950 tech-grid relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Globe className="w-8 h-8 text-blue-400" />
          <h1 className="text-4xl font-bold tracking-tighter text-white uppercase">World Observer</h1>
        </div>
        <p className="text-neutral-400 font-mono text-sm tracking-widest uppercase">Learn to see the world through AI</p>
      </motion.div>

      <div className="flex gap-8 z-10">
        <MenuButton 
          icon={<Camera className="w-12 h-12" />}
          label="AI Camera"
          description="Observe the real world"
          onClick={() => onNavigate('camera')}
          color="blue"
        />
        <MenuButton 
          icon={<Library className="w-12 h-12" />}
          label="Museum"
          description="Deposit your knowledge"
          onClick={() => onNavigate('museum')}
          color="amber"
        />
      </div>

      <div className="absolute bottom-8 left-8 flex items-center gap-4 text-neutral-500 font-mono text-[10px] tracking-widest uppercase">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        System Active: v1.0.4
      </div>
    </div>
  );
}

function MenuButton({ icon, label, description, onClick, color }: any) {
  const colorClasses = color === 'blue' 
    ? 'hover:border-blue-500/50 hover:bg-blue-500/5 group-hover:text-blue-400' 
    : 'hover:border-amber-500/50 hover:bg-amber-500/5 group-hover:text-amber-400';

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`group w-64 h-80 flex flex-col items-center justify-center gap-6 bg-neutral-900/50 border border-neutral-800 rounded-2xl transition-all duration-300 ${colorClasses}`}
    >
      <div className="p-6 rounded-full bg-neutral-800 group-hover:bg-neutral-700 transition-colors">
        {icon}
      </div>
      <div className="text-center">
        <h2 className="text-xl font-bold text-white mb-2">{label}</h2>
        <p className="text-neutral-500 text-xs font-mono uppercase tracking-wider">{description}</p>
      </div>
    </motion.button>
  );
}
