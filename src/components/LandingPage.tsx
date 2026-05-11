import { ReactNode } from "react";
import { motion } from "motion/react";
import { Shield, Zap, Activity, Globe, CheckCircle2, Stethoscope, ChevronLeft, MessageCircle, BarChart3, Fingerprint, Lock } from "lucide-react";
import { cn } from "../lib/utils";

interface LandingPageProps {
  onStart: () => void;
}

export function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen font-sans bg-white selection:bg-indigo-100 selection:text-indigo-900" dir="rtl">
      {/* 1. Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform">
                <Stethoscope size={24} strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 leading-none mb-1">محلل العين الذكي</h1>
                <p className="text-[10px] text-indigo-600 font-bold uppercase tracking-widest">Vision AI</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
              <a href="#products" className="hover:text-slate-900 transition-colors">المنتجات</a>
              <a href="#solutions" className="hover:text-slate-900 transition-colors">الحلول</a>
              <a href="#developers" className="hover:text-slate-900 transition-colors">المطورين</a>
              <a href="#pricing" className="hover:text-slate-900 transition-colors">الأسعار</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors">
              تسجيل الدخول
            </button>
            <button 
              onClick={onStart}
              className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all hover:scale-105 shadow-md"
            >
              ابدأ الفحص الآن
              <ChevronLeft size={16} />
            </button>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        {/* Stripe-like Slanted Background Decoration */}
        <div className="absolute top-0 right-0 -z-10 w-full h-full overflow-hidden">
          <div className="absolute -top-[10%] -right-[10%] w-[120%] h-[120%] bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-50 transform -skew-y-6 transform-origin-top-left" />
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute top-0 -left-[10%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" 
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            className="absolute bottom-0 -right-[10%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" 
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-700 shadow-sm mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              تم إطلاق الإصدار الذكي 2.0
              <a href="#" className="flex items-center gap-1 text-indigo-600 hover:underline">
                اقرأ المزيد <ChevronLeft size={12} />
              </a>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6"
            >
              تشخيص طب العيون،<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-indigo-600 to-blue-500">مدعوم بالذكاء الاصطناعي.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg lg:text-xl text-slate-600 leading-relaxed mb-10 max-w-2xl font-medium"
            >
              بنية تحتية طبية فائقة الدقة لتحليل صور العين. اكتشف الأمراض المبكرة مثل المياه البيضاء والالتهابات في ثوانٍ، لتتخذ قرارات صحية أسرع وأكثر أماناً.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <button 
                onClick={onStart}
                className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:-translate-y-0.5 active:scale-95"
              >
                جرب التحليل الآن مجاناً
                <ChevronLeft size={20} />
              </button>
              <button className="w-full sm:w-auto bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 transition-all active:scale-95">
                تواصل مع المبيعات
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Logos / Partners Section */}
      <section className="border-y border-slate-200/50 bg-slate-50/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
          <p className="text-sm font-bold text-slate-500 whitespace-nowrap">موثوق من قبل أمهر أطباء العيون والعيادات العالمية</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 font-black text-xl md:text-2xl text-slate-400 tracking-tighter">
            <span>OptiVision</span>
            <span>EyeCare+</span>
            <span>RetinaNet</span>
            <span>ClearSight</span>
            <span className="hidden lg:block">VisionMed</span>
          </div>
        </div>
      </section>

      {/* 4. Products / Solutions Section */}
      <section id="products" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <h2 className="text-slate-600 font-bold uppercase tracking-widest text-sm mb-4">قدرات فائقة</h2>
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">منصة رؤية حاسوبية موحدة.</h3>
            <p className="text-lg text-slate-600 font-medium">نقدم مجموعة متكاملة من الأدوات لتحليل صور العين بدقة وتوفير تقارير صحية شاملة.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Activity size={32} />}
              title="الكشف المبكر"
              desc="تحليل الشبكية وقزحية العين لاكتشاف الاحمرار والإجهاد والالتهابات قبل تطورها."
              tags={["الاحمرار", "الإجهاد", "الالتهابات"]}
            />
            <FeatureCard 
              icon={<Shield size={32} />}
              title="رصد المياه البيضاء"
              desc="تصنيف وفحص التعتيم في عدسة العين باستخدام نماذج تم تدريبها طبياً بدقة 99٪."
              tags={["مياه بيضاء", "تعتيم", "تصنيف"]}
              delay={0.1}
            />
             <FeatureCard 
              icon={<Fingerprint size={32} />}
              title="الخصوصية والأمان"
              desc="يتم معالجة الصور بشكل آمن دون الاحتفاظ ببيانات المريض أو تخزينها لضمان الخصوصية التامة."
              tags={["تشفير", "لامركزية", "أمان"]}
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* 5. Stats Section (Dark Theme like Stripe) */}
      <section className="bg-[#0A2540] py-32 text-white relative overflow-hidden">
        {/* Background Mesh/Lines */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)", backgroundSize: "60px 60px" }}></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight text-white">الاستقرار والسرعة <br/><span className="text-indigo-400">أساس عملنا.</span></h2>
              <p className="text-slate-400 text-lg mb-8 max-w-lg leading-relaxed font-medium">
                نستخدم خوادم سحابية وبنية تحتية لامركزية لضمان عمل واجهة برمجة التطبيقات بنسبة تواجد لا تقارن، لتتمكن العيادات من الاعتماد علينا في الأوقات الحرجة.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-x-8 gap-y-12">
              <div>
                <div className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">99.99%</div>
                <div className="text-slate-400 font-medium">نسبة الاستقرار (Uptime) المضمونة.</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">0.5s</div>
                <div className="text-slate-400 font-medium">متوسط سرعة تحليل الصورة الواحدة.</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">10M+</div>
                <div className="text-slate-400 font-medium">صورة تم معالجتها وتحليلها بنجاح.</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">24/7</div>
                <div className="text-slate-400 font-medium">دعم فني جاهز لخدمتك فوراً.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Us / Split Section */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
               <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-blue-500/20 blur-3xl transform -rotate-12 rounded-[100px]" />
               <div className="relative bg-white/60 backdrop-blur-xl border border-white p-8 rounded-[40px] shadow-2xl">
                 <div className="space-y-6">
                   <div className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-sm border border-slate-100">
                     <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0"><CheckCircle2 /></div>
                     <div>
                       <div className="font-bold text-slate-800">تحليل فوري للمياه البيضاء</div>
                       <div className="text-sm text-slate-500">تم التعرف على المشكلة بنسبة ثقة 98%</div>
                     </div>
                   </div>
                   <div className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-sm border border-slate-100">
                     <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0"><BarChart3 /></div>
                     <div>
                       <div className="font-bold text-slate-800">بيانات إحصائية مفصلة</div>
                       <div className="text-sm text-slate-500">توفير تقرير بصري يوضح أماكن التضرر</div>
                     </div>
                   </div>
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-sm border border-slate-100">
                     <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0"><Lock /></div>
                     <div>
                       <div className="font-bold text-slate-800">تشفير كامل للبيانات</div>
                       <div className="text-sm text-slate-500">لا يتم حفظ أي صور على الخوادم الخاصة بنا</div>
                     </div>
                   </div>
                 </div>
               </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-slate-600 font-bold uppercase tracking-widest text-sm mb-4">بنية تحتية متطورة</h2>
              <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">صُمم ليتماشى مع متطلباتك الطبية.</h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-8 font-medium">
                تعتمد المنصة على أحدث طرازات الذكاء الاصطناعي (Gemini 2.0)، مجهزة للعمل مع كافة الأنظمة، وتقديم نتائج دقيقة دون أي تعقيدات تقنية.
              </p>
              <ul className="space-y-4">
                {['واجهة مستخدم بسيطة ومباشرة', 'دمج API للعيادات والأنظمة الصحية', 'تحديثات تلقائية مجانية'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-bold">
                    <CheckCircle2 size={24} className="text-indigo-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="py-32 relative overflow-hidden border-t border-slate-200">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-8">
            جاهز لتغيير طريقة التشخيص؟
          </h2>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium">
            انضم إلى المئات من الأطباء والعيادات الذين يعتمدون على الذكاء الاصطناعي لتحسين جودة الرعاية الصحية.
          </p>
          <button 
            onClick={onStart}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-full text-lg font-bold transition-all hover:scale-105 hover:shadow-2xl shadow-indigo-600/30 flex items-center justify-center gap-2 mx-auto"
          >
            ابدأ الفحص الآن
            <ChevronLeft size={20} />
          </button>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="bg-white py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                 <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                  <Stethoscope size={18} />
                 </div>
                 <span className="font-black text-slate-900 text-lg">محلل العين</span>
              </div>
              <p className="text-slate-500 font-medium mb-6">منصة تشخيص طبية مدعومة بالذكاء الاصطناعي للمساعدة في اكتشاف الأمراض.</p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4">المنتجات</h4>
              <ul className="space-y-3 font-medium text-slate-600">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">الفحص المباشر</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">API للعيادات</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">تطبيق الهاتف</a></li>
              </ul>
            </div>
            
             <div>
              <h4 className="font-bold text-slate-900 mb-4">الشركة</h4>
              <ul className="space-y-3 font-medium text-slate-600">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">عن الشركة</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">الوظائف</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">المدونة</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4">الدعم</h4>
              <ul className="space-y-3 font-medium text-slate-600">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">تواصل معنا</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">الأسئلة الشائعة</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">مركز المساعدة</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
             <div className="text-slate-500 font-medium text-sm">
                © 2026 محلل العين الذكي. جميع الحقوق محفوظة.
             </div>
             <div className="flex items-center gap-6 text-sm font-medium text-slate-500">
               <a href="#" className="hover:text-slate-900">شروط الاستخدام</a>
               <a href="#" className="hover:text-slate-900">سياسة الخصوصية</a>
             </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/201234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_40px_rgba(37,211,102,0.4)] hover:scale-110 hover:-translate-y-2 transition-all duration-300 z-50 flex items-center justify-center group"
        aria-label="Contact us on WhatsApp"
      >
         <MessageCircle size={32} />
         <span className="absolute right-full mr-4 bg-white text-slate-800 text-sm font-bold py-2 px-4 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap hidden sm:block">
           تواصل معنا للمساعدة
         </span>
      </a>
    </div>
  );
}

function FeatureCard({ icon, title, desc, tags, delay = 0 }: { icon: ReactNode, title: string, desc: string, tags: string[], delay?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className="p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 transition-shadow group flex flex-col h-full"
    >
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="text-2xl font-black text-slate-900 mb-4">{title}</h4>
      <p className="text-slate-600 font-medium leading-relaxed mb-8 flex-grow">{desc}</p>
      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((tag, i) => (
          <span key={i} className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-bold rounded-full border border-slate-100">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
