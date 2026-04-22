import { useState } from "react";
import { motion } from "motion/react";
import { Mic, PhoneCall, Calendar, Building2, CheckCircle2, Waves, Sparkles } from "lucide-react";
import { cn } from "../lib/utils";

const ES_TEXT = {
  title: "Agentes de IA para Negocios",
  subtitle: "Su propio agente de voz que contesta llamadas, agenda citas y crea páginas web estáticas para su negocio en Ecuador.",
  features: [
    { title: "Atención 24/7", desc: "Su agente IA contesta llamadas a cualquier hora, en español neutro." },
    { title: "Agendamiento Automático", desc: "Reserva citas en su calendario automáticamente. Ideal para dentistas y clínicas." },
    { title: "Diseño Web Integrado", desc: "Obtenga su página web estática lista para captar clientes en minutos." }
  ],
  callBox: {
    status: "IA Lista para Atender",
    action: "Programar Demostración",
    callText: "Hola, soy el asistente virtual. ¿Le gustaría reservar una cita para mañana?"
  },
  form: {
    title: "Obtenga su Landing Page",
    name: "Nombre del Negocio",
    email: "Correo Electrónico",
    type: "Tipo de Negocio (Ej. Restaurante, Dentista)",
    submit: "Registrar Empresa",
    success: "¡Solicitud recibida! Le contactaremos pronto."
  }
};

const EN_TEXT = {
  title: "Small Business AI Agents",
  subtitle: "Your personal voice agent that answers calls, books appointments, and builds static landing pages for your local business.",
  features: [
    { title: "24/7 Availability", desc: "Your AI agent answers the phone at all hours, speaking perfect English or Spanish." },
    { title: "Automated Booking", desc: "Books appointments directly to your calendar. Perfect for dentists and medical shops." },
    { title: "Integrated Web Design", desc: "Get a static landing page live in minutes to capture local SEO traffic." }
  ],
  callBox: {
    status: "AI Ready to Assist",
    action: "Schedule Demo",
    callText: "Hello! I am your virtual assistant. Would you like to book an appointment for tomorrow?"
  },
  form: {
    title: "Claim Your Landing Page",
    name: "Business Name",
    email: "Email Address",
    type: "Business Type (e.g., Restaurant, Dentist)",
    submit: "Register Business",
    success: "Request received! We will contact you shortly."
  }
};

interface Props {
  language: 'en' | 'es';
}

export default function SmallBusinessView({ language }: Props) {
  const t = language === 'es' ? ES_TEXT : EN_TEXT;
  const [submitted, setSubmitted] = useState(false);
  const [isCalling, setIsCalling] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 h-[calc(100vh-320px)] pb-12 overflow-y-auto technical-scroll pr-4">
      <div className="flex flex-col gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-brand-sage">
            <Building2 size={24} />
            <h2 className="font-serif text-3xl md:text-4xl italic leading-none">{t.title}</h2>
          </div>
          <p className="text-lg font-sans opacity-80 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {t.features.map((feat, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="border border-brand-ink/10 p-6 bg-white hover:border-brand-sage transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-brand-ink/5 flex items-center justify-center mb-4 text-brand-sage">
                <CheckCircle2 size={16} />
              </div>
              <h4 className="font-serif italic text-xl mb-2">{feat.title}</h4>
              <p className="text-sm opacity-60 leading-relaxed font-sans">{feat.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-4">
          <div className="bg-brand-ink p-8 text-white relative overflow-hidden group">
            <div className="relative z-10 space-y-6">
              <h3 className="font-serif text-2xl italic">{t.form.title}</h3>
              {submitted ? (
                <div className="bg-brand-sage/20 text-brand-sage border border-brand-sage/50 p-4 flex items-center gap-3">
                  <CheckCircle2 size={18} />
                  <span className="text-sm font-bold tracking-widest uppercase">{t.form.success}</span>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} 
                  className="space-y-4 font-sans"
                >
                  <input required type="text" placeholder={t.form.name} className="w-full bg-white/10 text-white placeholder:text-white/40 border border-white/20 p-4 text-sm focus:outline-none focus:border-brand-sage transition-colors" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input required type="email" placeholder={t.form.email} className="w-full bg-white/10 text-white placeholder:text-white/40 border border-white/20 p-4 text-sm focus:outline-none focus:border-brand-sage transition-colors" />
                    <input required type="text" placeholder={t.form.type} className="w-full bg-white/10 text-white placeholder:text-white/40 border border-white/20 p-4 text-sm focus:outline-none focus:border-brand-sage transition-colors" />
                  </div>
                  <button type="submit" className="w-full bg-brand-sage hover:bg-white hover:text-brand-ink text-white p-4 text-xs font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2">
                    {t.form.submit} <Sparkles size={14} />
                  </button>
                </form>
              )}
            </div>
            
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-sage/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="space-y-8 flex flex-col justify-start">
        <div className="border border-brand-ink/20 bg-white p-8 relative flex flex-col gap-8 flex-1 max-h-[500px]">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-sage via-brand-ink to-brand-sage opacity-50" />
          
          <div className="flex justify-between items-center">
            <h3 className="font-serif text-2xl italic flex items-center gap-3">
              <PhoneCall size={20} className={isCalling ? "text-brand-sage animate-pulse" : "text-brand-ink"} />
              ElevenLabs Node
            </h3>
            <span className={cn(
              "text-[9px] uppercase tracking-[0.2em] font-bold px-3 py-1 bg-brand-ink/5 rounded-full",
              isCalling ? "text-brand-sage" : "text-brand-ink/50"
            )}>
              {t.callBox.status}
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center gap-8 py-12 border-y border-brand-ink/10 relative">
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <Waves size={200} />
            </div>

            <button 
              onClick={() => setIsCalling(!isCalling)}
              className={cn(
                "w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl relative z-10",
                isCalling 
                  ? "bg-brand-sage text-white scale-110 shadow-brand-sage/30 animate-pulse" 
                  : "bg-brand-ink text-white hover:scale-105"
              )}
            >
              <Mic size={32} />
              {isCalling && (
                <span className="absolute inset-0 rounded-full border-2 border-brand-sage animate-ping opacity-50" />
              )}
            </button>

            <AnimatePresence>
              {isCalling && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-brand-ink/5 p-4 max-w-sm text-center border text-sm italic font-serif leading-relaxed"
                >
                  "{t.callBox.callText}"
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex justify-between items-center text-xs font-sans">
            <div className="flex items-center gap-2 opacity-60">
              <Calendar size={14} /> Integración: Calendly, Google
            </div>
            <button className="text-[10px] font-bold uppercase tracking-widest text-brand-sage hover:text-brand-ink transition-colors">
              {t.callBox.action}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
