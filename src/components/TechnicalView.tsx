import { motion } from "motion/react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Database, Activity, TrendingUp, AlertCircle, Building, GraduationCap, Building2, Microchip } from "lucide-react";

const nutritionData = [
  { name: 'Week 1', participation: 45, sodaIntake: 2.5 },
  { name: 'Week 2', participation: 52, sodaIntake: 2.1 },
  { name: 'Week 3', participation: 68, sodaIntake: 1.8 },
  { name: 'Week 4', participation: 85, sodaIntake: 1.4 },
  { name: 'Week 5', participation: 92, sodaIntake: 1.1 },
  { name: 'Week 6', participation: 110, sodaIntake: 0.9 },
];

export default function TechnicalView() {
  return (
    <div className="space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-brand-ink pb-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-brand-ink"></span>
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-brand-sage">Dataset / Pulse 04</h3>
          </div>
          <h1 className="text-6xl font-serif italic">Infrastructure & Analytics</h1>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-widest opacity-40 mb-1 font-bold">Node Status</p>
          <p className="text-2xl font-serif tracking-tighter uppercase text-brand-sage">Live Stream</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {[
          { label: "Community Intake", value: "2,481", trend: "+12%" },
          { label: "Soda Reduction", value: "-64%", trend: "Impact High" },
          { label: "Partner Nodes", value: "24", trend: "05 Active" },
          { label: "Grant Score", value: "98/100", trend: "Optimized" },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="space-y-2 border-l border-brand-ink/10 pl-6"
          >
            <p className="text-[10px] uppercase font-bold tracking-tighter opacity-40">{stat.label}</p>
            <p className="text-4xl font-serif">{stat.value}</p>
            <p className="text-[10px] uppercase tracking-widest text-brand-sage font-bold">{stat.trend}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <TrendingUp size={16} className="text-brand-sage" />
            <h3 className="text-[11px] uppercase font-bold tracking-widest">Habit Progression</h3>
          </div>
          <div className="h-[350px] w-full border-t border-brand-ink/5 pt-8">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={nutritionData}>
                <CartesianGrid strokeDasharray="0" vertical={false} stroke="#1A1A1A" strokeOpacity={0.05} />
                <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#1A1A1A', opacity: 0.4 }} />
                <YAxis fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#1A1A1A', opacity: 0.4 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#F9F7F2',
                    borderRadius: '0', 
                    border: '1px solid #1A1A1A', 
                    boxShadow: 'none',
                    fontFamily: 'Playfair Display, serif'
                  }} 
                />
                <Line type="monotone" dataKey="participation" stroke="#4A5D4E" strokeWidth={2} dot={{ r: 0 }} activeDot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <Database size={16} className="text-brand-sage" />
            <h3 className="text-[11px] uppercase font-bold tracking-widest">Metric Analysis</h3>
          </div>
          <div className="h-[350px] w-full border-t border-brand-ink/5 pt-8">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={nutritionData}>
                <CartesianGrid strokeDasharray="0" vertical={false} stroke="#1A1A1A" strokeOpacity={0.05} />
                <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#1A1A1A', opacity: 0.4 }} />
                <YAxis fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#1A1A1A', opacity: 0.4 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#F9F7F2',
                    borderRadius: '0', 
                    border: '1px solid #1A1A1A', 
                    boxShadow: 'none',
                    fontFamily: 'Playfair Display, serif'
                  }} 
                />
                <Bar dataKey="sodaIntake" fill="#4A5D4E" fillOpacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="pt-16 border-t border-brand-ink/10">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-8 h-[1px] bg-brand-ink"></span>
          <h3 className="text-[10px] uppercase font-bold tracking-widest text-brand-sage">Partnership Scale</h3>
          <h2 className="font-serif text-3xl italic ml-4">Technical Deployment Path</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Nonprofits', desc: 'Initial data systems architecture and deployment for early partners.', icon: Building },
            { step: '02', title: 'Public Schools', desc: 'Scaling the data models to handle student populations and cafeteria systems.', icon: Activity },
            { step: '03', title: 'Universities', desc: 'Integrating directly with higher education entities for advanced research metrics.', icon: GraduationCap },
            { step: '04', title: 'Buffalo Med Campus', desc: 'Hired to incubate and launch their official innovation center using our models.', icon: Microchip },
          ].map((node, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.1 }}
               className="border border-brand-ink/10 bg-white p-6 hover:border-brand-sage transition-all relative overflow-hidden group"
             >
               <node.icon size={24} className="text-brand-ink/20 group-hover:text-brand-sage transition-colors mb-6" />
               <div className="absolute top-4 right-4 text-[10px] font-bold opacity-30">Phase {node.step}</div>
               <h4 className="font-serif text-xl italic mb-2">{node.title}</h4>
               <p className="text-xs font-sans opacity-60 leading-relaxed">{node.desc}</p>
             </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
