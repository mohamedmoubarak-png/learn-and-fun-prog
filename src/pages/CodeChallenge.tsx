import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { useAuth } from '../hooks/useAuth';
import confetti from 'canvas-confetti';
import { ArrowRight, Check, X, Star, TriangleAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Challenge } from '../types';

export default function CodeChallenge() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, refreshUserData } = useAuth();
  
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'checking' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    fetch('/api/modules')
      .then(r => r.json())
      .then(modules => {
        // Find challenge across all modules
        for (const m of modules) {
          fetch(`/api/challenges/${m.id}`).then(r => r.json()).then(challs => {
            const found = challs.find((c: any) => c.id === id);
            if (found) {
              setChallenge(found);
              setCode(found.starter_code);
            }
          });
        }
      });
  }, [id]);

  const handleValidate = async () => {
    if (!user || !challenge) return;
    setStatus('checking');
    
    const res = await fetch('/api/challenge/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id, challengeId: challenge.id, code })
    });
    
    const data = await res.json();
    if (data.success) {
      setStatus('success');
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#06B6D4', '#7C3AED', '#ffffff']
      });
      await refreshUserData();
    } else {
      setStatus('error');
      setErrorMsg(data.message);
      // Gentle shake animation happens via framer motion below
    }
  };

  if (!challenge) return null;

  return (
    <div className="h-screen flex flex-col md:flex-row bg-slate-950 text-white font-sans overflow-hidden">
      
      {/* Left side: Instructions */}
      <div className="w-full md:w-1/3 flex flex-col bg-slate-900 border-l border-slate-800 z-10">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <button onClick={() => navigate('/dashboard')} className="p-2 rounded-full hover:bg-slate-800 text-slate-400 transition-colors">
            <ArrowRight size={20} />
          </button>
          <div className="font-bold opacity-50 flex items-center gap-1">
             <Star size={14} className="text-yellow-500" /> {challenge.xp_reward} XP
          </div>
        </div>
        
        <div className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-l from-indigo-400 to-cyan-400">
            {challenge.title}
          </h1>
          
          <div className="space-y-4">
            {challenge.description.map((sentence, i) => (
              <div key={i} className="flex gap-3 text-lg font-medium text-slate-300 items-start">
                <span className="shrink-0 w-6 h-6 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center text-xs font-bold mt-1">{i+1}</span>
                <p>{sentence}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Status Area */}
        <div className="p-6 bg-slate-950 border-t border-slate-800">
          <AnimatePresence mode="wait">
            {status === 'error' && (
              <motion.div initial={{ x: -10 }} animate={{ x: [-10, 10, -10, 10, 0] }} transition={{ duration: 0.4 }} className="mb-4 text-rose-400 font-bold flex gap-2">
                <TriangleAlert size={20} /> {errorMsg}
              </motion.div>
            )}
            
            {status === 'success' && (
               <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-4 text-emerald-400 font-bold flex gap-2">
                <Check size={20} /> أحسنت! كود صحيح.
              </motion.div>
            )}
          </AnimatePresence>

          {status !== 'success' ? (
            <button 
              onClick={handleValidate}
              disabled={status === 'checking'}
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all flex justify-center items-center gap-2"
            >
              {status === 'checking' ? 'جاري التحقق...' : 'تشغيل الكود 🚀'}
            </button>
          ) : (
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all flex justify-center items-center gap-2"
            >
              استمر في رحلتك
            </button>
          )}
        </div>
      </div>

      {/* Right side: Editor */}
      <div className="flex-1 bg-[#1e1e1e] relative">
         <Editor
            height="100%"
            theme="vs-dark"
            language={challenge.id.startsWith('c3') ? "javascript" : "html"}
            value={code}
            onChange={(val) => setCode(val || '')}
            options={{
              fontSize: 16,
              minimap: { enabled: false },
              padding: { top: 24, bottom: 24 },
              scrollBeyondLastLine: false,
              wordWrap: "on"
            }}
          />
      </div>
    </div>
  );
}
