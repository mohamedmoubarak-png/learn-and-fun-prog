import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { Flame, Star, Lock, CheckCircle2, PlayCircle, BookOpen } from 'lucide-react';
import { Module, Challenge } from '../types';

export default function Dashboard() {
  const { user, refreshUserData } = useAuth();
  const navigate = useNavigate();
  const [modules, setModules] = useState<Module[]>([]);
  const [challenges, setChallenges] = useState<Record<string, Challenge[]>>({});
  const [progressMap, setProgressMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!user) {
      navigate('/onboarding');
      return;
    }
    refreshUserData();
    fetch('/api/modules').then(r => r.json()).then(setModules);
    fetch(`/api/user/${user.id}/progress`)
      .then(r => r.json())
      .then(data => {
        const pm: Record<string, boolean> = {};
        data.progress.forEach((p: any) => pm[p.challenge_id] = p.completed);
        setProgressMap(pm);
      });
  }, [user]);

  useEffect(() => {
    modules.forEach(m => {
      if (!challenges[m.id]) {
        fetch(`/api/challenges/${m.id}`).then(r => r.json()).then(data => {
          setChallenges(prev => ({ ...prev, [m.id]: data }));
        });
      }
    });
  }, [modules]);

  if (!user) return null;

  // Calculate generic progress based on XP (for UI illusion of Endowed Progress)
  const xpProgress = Math.min(100, Math.max(0, (user.xp / 500) * 100));

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans pb-20">
      {/* Header Profile */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-white/5 py-4 px-4 sticky top-0">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center font-bold text-lg shadow-[0_0_15px_rgba(6,182,212,0.5)]">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="font-bold leading-tight">{user.name}</h2>
              <p className="text-xs text-slate-400">XP: {user.xp}</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="flex items-center gap-1 text-orange-500 bg-orange-500/10 px-3 py-1.5 rounded-full font-bold text-sm border border-orange-500/20">
              <Flame size={16} fill="currentColor" /> {user.streak} يوم
            </div>
          </div>
        </div>
        
        {/* Real global XP bar */}
        <div className="max-w-2xl mx-auto mt-4 px-2">
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: xpProgress + "%" }} className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"></motion.div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-12">
        {modules.map((mod, mIdx) => (
          <section key={mod.id} className="relative">
            {/* Connecting lines */}
            {mIdx !== modules.length - 1 && (
              <div className="absolute left-1/2 top-16 bottom-[-3rem] w-1.5 -translate-x-1/2 bg-slate-800/50 rounded-full z-0"></div>
            )}
            
            <div className="mb-6 flex flex-col items-center text-center relative z-10">
              <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-l from-cyan-400 to-indigo-400">
                {mod.title}
              </h3>
              <p className="text-sm text-slate-400 mt-1">{mod.description}</p>
            </div>

            <div className="space-y-6 flex flex-col items-center relative z-10">
              {(challenges[mod.id] || []).map((chal, cIdx) => {
                const isCompleted = progressMap[chal.id];
                // Unlock if it's the very first challenge of the whole app, OR if it's previously completed, 
                // OR (Simplified for prototype) if it's the next uncompleted challenge in order.
                // For this MVP, we unlock all or make it linearly unlocked. Let's make it linearly unlocked globally.
                return (
                  <ChallengeNode 
                    key={chal.id} 
                    challenge={chal} 
                    isCompleted={isCompleted} 
                    isLocked={false} // For MVP, keep them unlocked so user can explore easily, or toggle via logic
                    index={cIdx}
                    onClick={() => {
                        if (chal.type === 'guide') navigate(`/guide/${chal.id}`);
                        else navigate(`/challenge/${chal.id}`);
                    }}
                  />
                );
              })}
            </div>
          </section>
        ))}
      </main>

    </div>
  );
}

function ChallengeNode({ challenge, isCompleted, isLocked, onClick, index }: any) {
  const alignLeft = index % 2 === 0;

  return (
    <motion.div 
      whileHover={!isLocked ? { scale: 1.05 } : {}}
      whileTap={!isLocked ? { scale: 0.95 } : {}}
      onClick={!isLocked ? onClick : undefined}
      className={"relative flex items-center justify-center cursor-pointer " + (isLocked ? 'opacity-50 cursor-not-allowed' : '')}
    >
      <div className={"w-20 h-20 rounded-full flex items-center justify-center transition-all border-4 shadow-xl " + (
        isCompleted ? 'bg-indigo-600 border-indigo-400 shadow-indigo-500/50' 
        : isLocked ? 'bg-slate-800 border-slate-700' 
        : 'bg-cyan-600 border-cyan-400 shadow-cyan-500/50 animate-pulse'
      )}>
        {isCompleted ? <CheckCircle2 size={32} className="text-white" />
          : isLocked ? <Lock size={32} className="text-slate-500" />
          : challenge.type === 'guide' ? <BookOpen size={32} className="text-white" />
          : <PlayCircle size={32} className="text-white" />
        }
      </div>

      {/* Label Tooltip */}
      <div className={"absolute top-[110%] whitespace-nowrap bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl font-bold text-sm shadow-xl flex flex-col items-center"}>
        <span className="text-slate-200">{challenge.title}</span>
        <span className="text-xs text-slate-500 flex items-center gap-1"><Star size={10}/> {challenge.xp_reward} XP</span>
      </div>
    </motion.div>
  );
}
