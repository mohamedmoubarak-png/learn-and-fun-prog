import { ReactNode } from "react";
import { Stethoscope, ArrowRight } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
  onBack?: () => void;
}

export function Layout({ children, onBack }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans" dir="rtl">
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {onBack && (
              <button 
                onClick={onBack}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors hidden sm:flex text-slate-500"
                title="العودة"
              >
                <ArrowRight size={20} />
              </button>
            )}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <Stethoscope size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-800">محلل العين الذكي</h1>
                <p className="text-[10px] text-indigo-600 font-medium uppercase tracking-wider">الذكاء الاصطناعي الطبي</p>
              </div>
            </div>
          </div>
          {onBack && (
            <button 
              onClick={onBack}
              className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors sm:hidden"
            >
              العودة
            </button>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="max-w-4xl mx-auto px-4 py-8 border-t border-slate-200 mt-auto text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} محلل العين الذكي. جميع الحقوق محفوظة.</p>
        <p className="mt-1 text-xs text-slate-400 opacity-70 italic">ملاحظة: هذا التطبيق لأغراض تعليمية فقط ولا يحل محل التشخيص الطبي الاحترافي.</p>
      </footer>
    </div>
  );
}
