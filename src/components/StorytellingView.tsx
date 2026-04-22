import { motion } from "motion/react";
import { Camera, BarChart3, Users, ChevronRight, LayoutGrid } from "lucide-react";

export default function StorytellingView() {
  const steps = [
    {
      id: "01",
      title: "Community Garden Roots",
      date: "Phase 1",
      description: "Started at a community garden. Where it all began, cultivating soil and trust in underserved areas.",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1000&auto=format&fit=crop",
      reach: "Action Shot Needed",
    },
    {
      id: "02",
      title: "Community Center Expansion",
      date: "Phase 2",
      description: "Moved to a community center to provide year-round education and indoor programming.",
      image: "https://images.unsplash.com/photo-1577495230748-0d8da9564243?q=80&w=1000&auto=format&fit=crop",
      reach: "Before & After Needed",
    },
    {
      id: "03",
      title: "Public School Underfunding",
      date: "Phase 3",
      description: "Went to public schools facing underfunding to integrate healthy menus into student life.",
      image: "https://images.unsplash.com/photo-1544233726-9f1d2b27be8b?q=80&w=1000&auto=format&fit=crop",
      reach: "Impact Photo Needed",
    },
    {
      id: "04",
      title: "Microgrant & Return",
      date: "Phase 4",
      description: "Received a microgrant and returned to the Community Gardens to scale the refined model.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop",
      reach: "Scale Photo Needed",
    },
    {
      id: "05",
      title: "Budget & Full Scale",
      date: "Phase 5",
      description: "Went back to the Community Centers, this time with a secured budget for full implementation.",
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1000&auto=format&fit=crop",
      reach: "Success Photo Needed",
    }
  ];

  return (
    <div className="space-y-24">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
        {steps.map((step, idx) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-brand-ink"></span>
              <h3 className="text-[10px] uppercase font-bold tracking-widest text-brand-sage">Phase {step.id}</h3>
            </div>
            
            <div className="aspect-[4/5] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src={step.image} 
                alt={step.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>

            <div className="space-y-3 pr-8">
              <h4 className="text-3xl font-serif italic leading-tight">{step.title}</h4>
              <p className="text-sm font-sans opacity-60 leading-relaxed">
                {step.description}
              </p>
              <div className="pt-4 flex items-center justify-between border-t border-brand-ink/10">
                <span className="text-[10px] uppercase font-bold tracking-tighter opacity-40">{step.reach}</span>
                <span className="text-xs font-serif italic opacity-60">{step.date}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
