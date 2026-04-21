import { motion } from "motion/react";
import { MapPin, Calendar, Clock, ArrowUpRight, Search, LayoutGrid } from "lucide-react";

const locations = [
  { name: "Urban Unity Garden", status: "Active", frequency: "Weekly", next: "Oct 24", type: "Community" },
  { name: "Westside Hub", status: "Resting", frequency: "Bi-Weekly", next: "Oct 30", type: "Center" },
  { name: "Lincoln High", status: "Active", frequency: "Daily", next: "Ongoing", type: "School" },
  { name: "Buffalo Medical Campus", status: "Incubating", frequency: "Weekly", next: "Nov 02", type: "Innovation" },
  { name: "Mission District SF", status: "Coming Soon", frequency: "Pending", next: "TBD", type: "Beta" },
];

export default function PartnershipView() {
  return (
    <div className="space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 border-b border-brand-ink pb-12">
        <div className="max-w-xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-brand-ink"></span>
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-brand-sage">Network Hub / v1</h3>
          </div>
          <h1 className="text-6xl font-serif italic mb-6">Implementation Nodes</h1>
          <p className="text-sm font-sans opacity-60 leading-relaxed">
            Consolidating our physical implementation nodes across multiple ecosystems. Tracking scalability through shared infrastructure.
          </p>
        </div>
        
        <div className="flex w-full md:w-auto gap-1 border-b border-brand-ink/20 pb-2">
          <Search size={14} className="text-brand-ink/30" />
          <input type="text" placeholder="Filter nodes..." className="bg-transparent border-none text-xs outline-none w-full md:w-48 placeholder:italic italic" />
        </div>
      </div>

      <div className="bg-transparent overflow-x-auto technical-scroll">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-brand-ink">
              <th className="px-4 py-6 text-[10px] uppercase font-bold tracking-[0.2em] text-brand-ink/40">Location</th>
              <th className="px-4 py-6 text-[10px] uppercase font-bold tracking-[0.2em] text-brand-ink/40">Classification</th>
              <th className="px-4 py-6 text-[10px] uppercase font-bold tracking-[0.2em] text-brand-ink/40">Cycle</th>
              <th className="px-4 py-6 text-[10px] uppercase font-bold tracking-[0.2em] text-brand-ink/40">Phase</th>
              <th className="px-4 py-6 text-[10px] uppercase font-bold tracking-[0.2em] text-brand-ink/40 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="">
            {locations.map((loc, i) => (
              <motion.tr 
                key={i} 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className="group border-b border-brand-ink/10 hover:bg-white transition-colors"
              >
                <td className="px-4 py-8">
                  <span className="font-serif text-2xl italic">{loc.name}</span>
                </td>
                <td className="px-4 py-8">
                  <span className="text-[10px] uppercase font-bold tracking-widest border border-brand-ink/10 px-2 py-1">{loc.type}</span>
                </td>
                <td className="px-4 py-8">
                  <p className="text-xs opacity-60">{loc.frequency}</p>
                </td>
                <td className="px-4 py-8">
                   <div className="flex items-center gap-2">
                    <span className={`w-1 h-1 rounded-full ${
                      loc.status === 'Active' ? 'bg-green-500' : 
                      loc.status === 'Incubating' ? 'bg-blue-500' :
                      loc.status === 'Coming Soon' ? 'bg-orange-500' : 'bg-gray-400'
                    }`} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{loc.status}</span>
                  </div>
                </td>
                <td className="px-4 py-8 text-right">
                  <button className="text-brand-sage hover:text-brand-ink transition-colors flex items-center gap-1 ml-auto text-[10px] font-bold uppercase tracking-widest">
                    View Data
                    <ArrowUpRight size={14} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12">
        <div className="bg-brand-sage text-white p-12 space-y-6 relative overflow-hidden group">
          <div className="relative z-10 space-y-6">
             <h3 className="text-4xl font-serif italic">Global Integration</h3>
             <p className="opacity-70 text-sm leading-relaxed max-w-sm">
               Submit your node for immediate program inclusion and strategic funding alignment.
             </p>
             <button className="bg-white text-brand-sage px-12 py-4 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-ink hover:text-white transition-all">
               Apply for Node Deployment
             </button>
          </div>
          <LayoutGrid size={300} className="absolute -right-20 -bottom-20 opacity-5 group-hover:rotate-6 transition-transform duration-1000" />
        </div>

        <div className="border border-brand-ink p-12 flex flex-col justify-between">
          <div className="space-y-4">
            <p className="text-[10px] uppercase font-bold tracking-widest opacity-40">Expansion Status</p>
            <h4 className="text-5xl font-serif italic tracking-tighter">SF Beta / Q2</h4>
          </div>
          <p className="text-xs font-sans opacity-60 max-w-xs mt-8">
            Strategic scaling into the Bay Area ecosystem is currently in phase 01 discovery.
          </p>
        </div>
      </div>
    </div>
  );
}

function ChevronRight(props: any) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}
