import { motion } from 'motion/react';
import { Book, Quote, HelpCircle, Moon, Heart, Plus, ArrowRight, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SpiritView() {
  const gratitudeItems = [
    { id: '01', text: 'The silent hour before the team arrived; clarity in the hardware schematic.' },
    { id: '02', text: 'The texture of the fresh linen paper in my physical notebook.' },
    { id: '03', text: 'A difficult conversation that ended in mutual understanding and respect.' },
    { id: '04', text: 'The steady, rhythmic sound of the rainfall against the lab window.' },
  ];

  return (
    <div className="flex flex-col gap-10 pb-28 pt-4 px-6 md:px-12 max-w-2xl mx-auto flex-grow flex flex-col justify-between">
      <div className="space-y-1">
        <p className="text-[10px] tracking-[0.2em] font-semibold text-on-surface-variant uppercase opacity-60">Current Intention</p>
        <h2 className="font-display text-4xl text-on-surface font-light">Quietness and Trust</h2>
        <p className="text-body-md text-on-surface-variant font-medium italic opacity-60 mt-2">
          "In quietness and in confidence shall be your strength."
        </p>
      </div>

      {/* Scripture Journal */}
      <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm space-y-10">
        <div className="flex justify-between items-center">
           <div className="flex items-center gap-3">
              <Book size={20} className="text-on-surface-variant opacity-60" />
              <h3 className="font-display text-xl font-medium">Scripture Journal</h3>
           </div>
           <span className="text-[10px] font-bold text-on-surface-variant opacity-40 uppercase tracking-widest">Oct 24, 2023</span>
        </div>

        <div className="p-8 bg-surface-container-low/50 rounded-2xl border border-outline-variant/10 relative italic">
           <Quote className="absolute top-4 left-4 text-primary/10" size={40} />
           <p className="text-lg text-on-surface leading-loose text-center py-4">
             "Commit your work to the Lord, and your plans will be established." — Proverbs 16:3
           </p>
        </div>

        <div className="space-y-6">
           <h4 className="font-display text-lg font-semibold text-on-surface">Internal Synthesis</h4>
           <p className="text-sm text-on-surface-variant leading-relaxed font-normal opacity-80">
             Today's hardware review felt heavy, yet this passage reminds me that the architecture is not mine alone. The precision we seek in our hardware R&D must be matched by a precision of spirit—surrendering the outcome while maintaining the integrity of the process.
           </p>
           <div className="h-px w-full bg-outline-variant/10" />
           <p className="text-sm text-on-surface-variant leading-relaxed font-normal opacity-80">
             Applying 'quiet confidence' to the thermal testing phase. No need for anxious monitoring; the physics will speak, and the path forward will reveal itself through the data.
           </p>
        </div>
      </div>

      {/* Weekly Inquiry */}
      <div className="bg-secondary-container/20 rounded-3xl p-10 border border-secondary/10 flex flex-col items-center text-center gap-6">
         <div className="p-3 bg-white rounded-xl text-secondary shadow-sm"><HelpCircle size={28} /></div>
         <div className="space-y-2">
            <h3 className="font-display text-2xl font-light text-on-surface">Weekly Inquiry</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed opacity-80 max-w-[320px]">
               Where did you experience a 'flow state' that felt like more than just work, but a connection to a higher order?
            </p>
         </div>
         <button className="w-full py-4 bg-white rounded-2xl text-on-surface font-semibold text-sm shadow-sm hover:shadow-md transition-shadow active:scale-95">
            Record Insights
         </button>
      </div>

      {/* Evening Review */}
      <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm flex flex-col items-center gap-6 text-center">
         <Moon size={32} className="text-on-surface-variant opacity-60" strokeWidth={1} />
         <div className="space-y-1">
            <h3 className="font-display text-2xl font-light text-on-surface">Evening Review</h3>
            <p className="text-xs text-on-surface-variant font-medium opacity-60 uppercase tracking-widest">5-minute guided transition</p>
         </div>
         <button className="px-10 py-3 bg-[#4c544e] text-on-primary rounded-xl font-bold tracking-widest text-xs hover:opacity-90 active:scale-95 transition-all">
            Calm Evening Review
         </button>
      </div>

      {/* Gratitude Architecture */}
      <div className="bg-white/40 rounded-3xl p-8 border border-outline-variant/20 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
           <Heart size={20} className="text-on-surface-variant opacity-60" />
           <h3 className="font-display text-xl font-medium">Gratitude Architecture</h3>
        </div>

        <div className="grid gap-3">
          {gratitudeItems.map((item) => (
            <div key={item.id} className="flex gap-4 p-5 bg-surface-container-low/50 rounded-2xl border border-outline-variant/10 group hover:bg-white transition-colors">
               <span className="text-[10px] font-bold text-on-surface-variant opacity-40 uppercase tracking-widest shrink-0 mt-1">{item.id}</span>
               <p className="text-sm text-on-surface-variant font-medium leading-relaxed group-hover:text-on-surface transition-colors">{item.text}</p>
            </div>
          ))}
          <button className="p-6 rounded-2xl border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center gap-2 group hover:border-primary/30 transition-colors">
             <Plus size={24} className="text-on-surface-variant opacity-30 group-hover:text-primary transition-colors" />
             <span className="text-[10px] font-bold text-on-surface-variant opacity-30 group-hover:text-primary uppercase tracking-widest">Add Gratitude</span>
          </button>
        </div>
      </div>

      {/* Footer Image / Quote */}
      <div className="relative h-64 rounded-3xl overflow-hidden mt-4 group">
         <img 
            src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=2067&ixlib=rb-4.0.3" 
            alt="Minimal Interior"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex flex-col justify-end p-12">
             <h3 className="text-4xl font-display font-light text-white italic drop-shadow-lg">Seek the silence within.</h3>
          </div>
      </div>

      {/* Persistence Info */}
      <div className="py-12 border-t border-outline-variant/10 flex justify-between text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-40 mt-8">
         <div className="flex items-center gap-2">
            <Share2 size={12} />
            Documentation
         </div>
         <div>Knowledge Export</div>
      </div>
    </div>
  );
}
