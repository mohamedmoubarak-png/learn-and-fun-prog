import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ArrowRight, Check, X, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Challenge } from '../types';

export default function BackendGuide() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, refreshUserData } = useAuth();
  
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/modules')
      .then(r => r.json())
      .then(modules => {
        for (const m of modules) {
          fetch('/api/challenges/' + m.id).then(r => r.json()).then(challs => {
            const found = challs.find((c: any) => c.id === id);
            if (found) setChallenge(found);
          });
        }
      });
  }, [id]);

  if (!challenge || !challenge.guide_content) return null;

  const steps = challenge.guide_content.steps;

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(curr => curr + 1);
    } else {
      // Finish
      if (!user) return;
      const res = await fetch('/api/guide/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, challengeId: challenge.id })
      });
      const data = await res.json();
      if (data.success) {
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        await refreshUserData();
        setTimeout(() => navigate('/dashboard'), 2000);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans p-4 relative">
      <div className="max-w-3xl mx-auto pt-8">
        <button onClick={() => navigate('/dashboard')} className="mb-6 p-2 rounded-full hover:bg-slate-800 text-slate-400 transition-colors inline-block">
          <ArrowRight size={20} />
        </button>

        <h1 className={"text-4xl font-black mb-8 " + (challenge.id.includes('supa') ? 'text-emerald-400' : 'text-orange-400')}>
          {challenge.title}
        </h1>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 min-h-[400px] flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 space-y-6"
            >
              <div className="flex gap-4 items-center">
                <span className="w-10 h-10 shrink-0 bg-slate-800 rounded-xl flex items-center justify-center font-bold text-xl">{currentStep + 1}</span>
                <h2 className="text-2xl font-bold">{steps[currentStep].title}</h2>
              </div>
              <p className="text-lg text-slate-300 leading-relaxed">
                {steps[currentStep].content}
              </p>

              {/* Code snippet block inside guide */}
              {steps[currentStep].code && (
                <div className="p-4 bg-[#1e1e1e] rounded-xl font-mono text-sm text-amber-200 border border-slate-800 overflow-x-auto" dir="ltr">
                  {steps[currentStep].code.split('\\n').map((line:string, i:number) => <div key={i}>{line}</div>)}
                </div>
              )}

              {/* Image with Fake Lightbox trigger */}
              {steps[currentStep].image && (
                <div 
                  onClick={() => setLightboxImg(steps[currentStep].image)}
                  className="mt-6 aspect-video bg-slate-800 rounded-xl border border-slate-700 overflow-hidden cursor-zoom-in relative group flex items-center justify-center"
                >
                  {/* Fake Image Placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-800 to-slate-700 flex flex-col items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity">
                    <span className="text-slate-400 font-bold mb-2">اضغط للتكبير 🔍</span>
                    <span className="text-xs text-slate-500 font-mono text-center px-4">{steps[currentStep].image}</span>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 pt-6 border-t border-slate-800 flex justify-between items-center">
            <div className="flex gap-2">
              {steps.map((_: any, i: number) => (
                <div key={i} className={"w-2 h-2 rounded-full " + (i === currentStep ? 'bg-cyan-400 scale-150' : 'bg-slate-800')}></div>
              ))}
            </div>
            <button 
              onClick={handleNext}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-8 rounded-xl transition-all"
            >
              {currentStep === steps.length - 1 ? 'أنهِ الدرس 🔥' : 'الخطوة التالية'}
            </button>
          </div>
        </div>
      </div>

      {lightboxImg && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 p-4 flex items-center justify-center cursor-zoom-out"
          onClick={() => setLightboxImg(null)}
        >
          <div className="max-w-5xl w-full aspect-video bg-slate-800 border border-slate-700 rounded-2xl flex items-center justify-center shadow-2xl relative">
             <button className="absolute top-4 right-4 bg-slate-900/50 p-2 rounded-full text-white"><X size={24}/></button>
             <span className="font-mono text-slate-400">{lightboxImg}</span>
          </div>
        </div>
      )}
    </div>
  );
}
