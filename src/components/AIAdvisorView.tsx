import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Bot, User, Sparkles, Database, FileText } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

interface Props {
  language?: 'en' | 'es';
}

export default function AIAdvisorView({ language = 'en' }: Props) {
  const isES = language === 'es';
  
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { 
      role: 'assistant', 
      content: isES 
        ? "¡Hola! Soy su asesor virtual. Puedo ayudarle a automatizar su pequeña empresa en Ecuador con agentes de voz y páginas web. ¿Qué tipo de negocio tiene?"
        : "Hello! I'm your virtual advisor. I can help you automate your small business with voice agents and static landing pages. What kind of business do you run?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !ai) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { 
            parts: [
              { text: isES 
                ? `Eres un Asesor de Inteligencia Artificial para Pequeñas Empresas en Ecuador. Ayuda al usuario a entender cómo los agentes de voz pueden agendar citas, contestar llamadas y cómo funcionan las páginas web estáticas para SEO local. Responde de forma amable, profesional y ÚNICAMENTE EN ESPAÑOL.
                
                Contexto: Estamos empoderando negocios locales (restaurantes, dentistas, clínicas).
                Input de usuario: ${userMessage}`
                : `You are a Strategic AI Advisor. You have access to a data bank of successful grant-funded proposals and community programs. Help the user (like art nonprofits) relate their mission to nutrition data and grant success to receive funding.
                
                Context: We help nonprofits apply for grants using data intake (participation, nutritional habits). We also empower local businesses with AI capabilities.
                User input: ${userMessage}` }
            ] 
          }
        ],
      });

      setMessages(prev => [...prev, { role: 'assistant', content: response.text || "I'm sorry, I couldn't process that request." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Error connecting to advisor system." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 h-[calc(100vh-320px)]">
      <div className="lg:col-span-2 flex flex-col bg-transparent border-t border-brand-ink">
        <div className="py-6 flex items-center justify-between border-b border-brand-ink/10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-brand-sage flex items-center justify-center text-white">
              <Sparkles size={18} />
            </div>
            <div>
              <h2 className="font-serif text-2xl italic leading-none">{isES ? 'Asesor Estratégico de IA' : 'Strategic AI Advisor'}</h2>
              <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] opacity-40 mt-1">
                {isES ? 'Conexión: Estable' : 'Node Connection: Stable'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-brand-ink/40">
            <Database size={16} />
            <FileText size={16} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-8 space-y-12 technical-scroll pr-4" ref={scrollRef}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`flex flex-col gap-2 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-center gap-2 opacity-40">
                <span className="text-[10px] uppercase font-bold tracking-widest">
                  {msg.role === 'user' ? (isES ? 'Consulta' : 'Inquiry') : (isES ? 'Nodo Asesor' : 'Advisory Node')}
                </span>
              </div>
              <div className={`max-w-[85%] p-6 text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-brand-ink text-brand-cream italic font-serif text-lg' 
                  : 'bg-white border border-brand-ink/10 font-sans'
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex flex-col gap-2">
               <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">{isES ? 'Procesando' : 'Processing'}</span>
               <div className="bg-white border border-brand-ink/10 p-6 flex gap-2">
                <span className="w-1 h-1 bg-brand-sage rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-1 h-1 bg-brand-sage rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <span className="w-1 h-1 bg-brand-sage rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          )}
        </div>

        <div className="pt-8 mt-auto border-t border-brand-ink">
          <div className="flex gap-4">
            <div className="flex-1 border-b border-brand-ink/20 pb-2 flex items-center">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={isES ? "Ingrese su consulta para la IA..." : "Enter inquiry for the AI advisor..."}
                className="w-full bg-transparent outline-none font-serif italic text-xl text-brand-ink placeholder:opacity-30"
              />
            </div>
            <button 
              onClick={handleSend}
              className="bg-brand-sage hover:bg-brand-ink text-white px-8 py-3 text-[10px] uppercase tracking-[0.2em] font-bold transition-all"
            >
              {isES ? 'Consultar' : 'Consult'}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-12">
        <div className="border border-brand-ink p-10 space-y-6">
          <h3 className="font-serif text-2xl italic">{isES ? 'El Banco de Casos' : 'The Data Bank'}</h3>
          <p className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-40">{isES ? 'Plantillas Sugeridas' : 'Inquiry Templates'}</p>
          <div className="flex flex-col gap-4">
            {(isES ? [
              "¿Cómo puede una IA ayudar a mi restaurante?",
              "¿Qué es una Landing Page estática?",
              "¿La IA puede hablar español por voz?",
              "Necesito automatizar mi clínica dental"
            ] : [
              "I run an art nonprofit, how does nutrition data help us win grants?",
              "How can we use our data intake to apply for funding?",
              "Can the AI help us summarize our community impact?",
              "I need help organizing our data for an upcoming proposal"
            ]).map((q, i) => (
              <button 
                key={i} 
                onClick={() => setInput(q)}
                className="text-left py-3 border-b border-brand-ink/10 hover:border-brand-sage transition-all text-xs italic font-serif opacity-70 hover:opacity-100"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-brand-sage uppercase tracking-widest font-bold text-[10px]">
            <span className="w-1.5 h-1.5 bg-brand-sage rounded-full" />
            RAG Infrastructure v1.4
          </div>
          <p className="text-xs font-sans opacity-60 leading-relaxed italic">
            {isES 
              ? '"Empoderando negocios con agentes conversacionales que agendan citas 24/7."'
              : '"By tying local business outreach to voice AI nodes, we enable a new class of automated operations."'}
          </p>
        </div>
      </div>
    </div>
  );
}
