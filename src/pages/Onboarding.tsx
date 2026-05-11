import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { Rocket, Target, Clock, ArrowLeft } from 'lucide-react';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('');
  const [time, setTime] = useState('');
  const [email, setEmail] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleFinish = async () => {
    if (!email) return;
    await login(email);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md absolute top-8 left-0 right-0 mx-auto px-4">
        {/* Simplified Progress */}
        <div className="flex gap-2">
          <div className="h-2 flex-1 rounded-full bg-indigo-600"></div>
          <div className={"h-2 flex-1 rounded-full " + (step === 2 ? 'bg-indigo-600' : 'bg-slate-800')}></div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="w-full max-w-md space-y-6">
            <h1 className="text-3xl font-black text-center mb-8">ما هو هدفك من تعلم البرمجة؟ 🎯</h1>
            
            <div className="space-y-3">
              {['أريد وظيفة في التقنية 💻', 'أريد بناء مشروعي الخاص 🚀', 'أريد فهم عالم التقنية 🧠'].map((g) => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className={"w-full p-4 rounded-2xl border-2 text-right transition-all " + (goal === g ? 'border-cyan-500 bg-cyan-500/10' : 'border-slate-800 bg-slate-900 hover:border-slate-700')}
                >
                  <span className="font-bold text-lg">{g}</span>
                </button>
              ))}
            </div>

            <button 
              disabled={!goal}
              onClick={() => setStep(2)}
              className="w-full mt-8 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-full flex items-center justify-center gap-2"
            >
              التالي <ArrowLeft size={20} />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="w-full max-w-md space-y-6">
            <h1 className="text-3xl font-black text-center mb-8">كم من الوقت ستلتزم يومياً؟ ⏰</h1>
            
            <div className="space-y-3">
              {['10 دقائق (خفيف) ⚡', '20 دقيقة (متوسط) 🔥', '30+ دقيقة (مكثف) 💪'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTime(t)}
                  className={"w-full p-4 rounded-2xl border-2 text-right transition-all " + (time === t ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-800 bg-slate-900 hover:border-slate-700')}
                >
                  <span className="font-bold text-lg">{t}</span>
                </button>
              ))}
            </div>

            <div className="pt-6">
              <label className="text-sm font-bold text-slate-400 mb-2 block">حفظ تقدمك (الإيميل)</label>
              <input 
                type="email" 
                placeholder="ahmed@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none text-left" 
                dir="ltr"
              />
            </div>

            <div className="flex gap-4 mt-8">
              <button onClick={() => setStep(1)} className="p-4 rounded-full border border-slate-800 hover:bg-slate-900">
                <ArrowLeft size={20} className="rotate-180" />
              </button>
              <button 
                disabled={!time || !email}
                onClick={handleFinish}
                className="flex-1 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-bold py-4 rounded-full flex items-center justify-center gap-2"
              >
                ابدأ رحلتك الآن! <Rocket size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
