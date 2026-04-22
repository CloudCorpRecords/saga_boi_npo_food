import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Heart, 
  Cpu, 
  Globe2, 
  HelpCircle,
  Instagram,
  Twitter,
  Linkedin,
  Building2
} from 'lucide-react';
import { cn } from './lib/utils';

// Views
import StorytellingView from './components/StorytellingView';
import TechnicalView from './components/TechnicalView';
import AIAdvisorView from './components/AIAdvisorView';
import PartnershipView from './components/PartnershipView';
import SmallBusinessView from './components/SmallBusinessView';

const tabsEN = [
  { id: 'health', label: 'Outreach & Community', icon: Heart, description: 'Storytelling & Scalability' },
  { id: 'tech', label: 'Technical Infrastructure', icon: Cpu, description: 'Data Points & Analytics' },
  { id: 'network', label: 'Partnership Hub', icon: Globe2, description: 'Global Implementation' },
  { id: 'business', label: 'Small Business AI', icon: Building2, description: 'Ecuador Expansion' },
  { id: 'advisor', label: 'Grant Advisor', icon: HelpCircle, description: 'AI-Powered Support' },
];

const tabsES = [
  { id: 'health', label: 'Impacto Comunitario', icon: Heart, description: 'Escalabilidad Téchnica' },
  { id: 'tech', label: 'Infraestructura', icon: Cpu, description: 'Datos y Analítica' },
  { id: 'network', label: 'Alianzas Globales', icon: Globe2, description: 'Implementación' },
  { id: 'business', label: 'IA para Negocios', icon: Building2, description: 'Expansión Ecuador' },
  { id: 'advisor', label: 'Asesor Virtual', icon: HelpCircle, description: 'Soporte AI' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('health');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<'en'|'es'>('en');

  const tabs = lang === 'en' ? tabsEN : tabsES;

  return (
    <div className="editorial-frame flex flex-col p-8 sm:p-12 lg:p-16">
      <div className="vertical-rule ml-8 sm:ml-12 lg:ml-16" />
      
      {/* Header / Navigation */}
      <header className="relative z-10 flex flex-col lg:flex-row justify-between items-start mb-16 gap-8 pl-12">
        <div className="max-w-2xl text-brand-ink">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-brand-ink"></span>
            <p className="text-[11px] uppercase tracking-[0.3em] font-bold text-brand-sage">
              {lang === 'en' ? 'Network Proposal / 2025.04' : 'Propuesta de Red / 2025.04'}
            </p>
          </div>
          
          <h1 className="text-7xl sm:text-8xl lg:text-9xl font-serif italic leading-[0.85] tracking-tight mb-8">
            {lang === 'en' ? 'Healthy\nFoods Hub' : 'Lumina\nEcuador'}
          </h1>
          
          <p className="text-lg font-serif opacity-70 max-w-sm leading-relaxed whitespace-pre-line">
            {lang === 'en' 
              ? 'Consolidating community outreach, technical analytics, and AI growth for a global health infrastructure.'
              : 'Empoderando pequeñas empresas con agentes de IA y automatización para crecimiento local y reservas.'}
          </p>
        </div>

        <div className="text-right flex flex-col items-end gap-6 w-full lg:w-auto">
          <div className="flex bg-brand-ink/5 p-1 rounded-full items-center mb-2">
            <button
              onClick={() => setLang('en')}
              className={cn("px-4 py-1.5 text-xs font-bold tracking-widest uppercase rounded-full transition-all", lang === 'en' ? "bg-white text-brand-ink shadow-sm" : "text-brand-ink/40 hover:text-brand-ink")}
            >
              EN
            </button>
            <button
              onClick={() => setLang('es')}
              className={cn("px-4 py-1.5 text-xs font-bold tracking-widest uppercase rounded-full transition-all", lang === 'es' ? "bg-brand-sage text-white shadow-sm" : "text-brand-ink/40 hover:text-brand-ink")}
            >
              ES
            </button>
          </div>
          <div className="space-y-1 mt-[-10px]">
            <p className="text-[11px] uppercase tracking-widest opacity-40 font-bold">{lang === 'en' ? 'Project Identity' : 'Identidad del Proyecto'}</p>
            <p className="text-4xl font-serif tracking-tighter uppercase leading-tight">Lumina Nexus</p>
            <p className="text-xs font-mono opacity-50">REF: #HFP-2025-SF</p>
          </div>

          <nav className="hidden lg:flex flex-col items-end gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "text-sm font-serif italic transition-all relative group",
                  activeTab === tab.id 
                    ? "text-brand-ink text-xl" 
                    : "text-brand-ink/40 hover:text-brand-ink"
                )}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="tabUnderline"
                    className="absolute -bottom-1 right-0 w-full h-[1px] bg-brand-ink"
                  />
                )}
              </button>
            ))}
          </nav>

          <button className="lg:hidden p-2 hover:bg-brand-ink/5 rounded-lg text-brand-ink" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="lg:hidden bg-white border border-brand-ink/10 p-8 space-y-6 shadow-2xl fixed inset-y-0 right-0 w-80 z-50 flex flex-col"
          >
            <button onClick={() => setIsMobileMenuOpen(false)} className="self-end p-2 transition-colors hover:bg-brand-ink/5 rounded-full">
              <X size={24} />
            </button>
            <div className="space-y-8 mt-12">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={cn(
                    "w-full text-left font-serif text-3xl italic transition-all",
                    activeTab === tab.id ? "text-brand-ink" : "text-brand-ink/30"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="mt-auto pt-8 border-t border-brand-ink/10">
               <button className="w-full bg-brand-sage text-white py-4 uppercase tracking-widest text-[11px] font-bold">
                 Sign In
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative z-10 flex-1 pl-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeTab === 'health' && <StorytellingView />}
            {activeTab === 'tech' && <TechnicalView />}
            {activeTab === 'network' && <PartnershipView />}
            {activeTab === 'business' && <SmallBusinessView language={lang} />}
            {activeTab === 'advisor' && <AIAdvisorView language={lang} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-t border-brand-ink pt-12 mt-24 pl-12">
        <div className="space-y-4">
          <p className="text-[10px] uppercase font-bold tracking-tighter opacity-40">Section Index</p>
          <div className="grid grid-cols-1 gap-2 text-sm font-serif italic text-brand-ink/60">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} className="text-left hover:text-brand-ink transition-colors">
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[10px] uppercase font-bold tracking-tighter opacity-40">System Release</p>
          <p className="text-xl font-serif">v1.44 / Global Pulse</p>
          <p className="text-xs opacity-50 underline underline-offset-4">Read Documentation</p>
        </div>

        <div className="space-y-4">
          <p className="text-[10px] uppercase font-bold tracking-tighter opacity-40">Investment Area</p>
          <p className="text-xl font-serif">San Francisco Beta</p>
          <p className="text-xs opacity-50">Q2 2025 Start</p>
        </div>

        <div className="flex items-end justify-end">
          <div className="bg-brand-sage text-white px-10 py-4 text-[11px] uppercase tracking-widest font-bold hover:scale-105 transition-transform cursor-pointer">
            Partner Now
          </div>
        </div>
      </footer>
    </div>
  );
}
