import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-6">
              Available for new projects
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-medium leading-[0.9] tracking-tight mb-8">
              Crafting <span className="italic text-zinc-400">digital</span> experiences that matter.
            </h1>
            <p className="text-lg text-zinc-600 max-w-md mb-10 leading-relaxed">
              I'm a senior product engineer and designer focused on building high-end interfaces and robust full-stack applications.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-zinc-900 text-zinc-50 rounded-full font-medium flex items-center gap-2 hover:bg-zinc-800 transition-all group">
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border border-zinc-200 rounded-full font-medium hover:bg-zinc-100 transition-all">
                About Me
              </button>
            </div>
          </motion.div>
        </div>

        <div className="relative hidden lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative z-10"
          >
            <img 
              src="https://picsum.photos/seed/portrait/800/1000" 
              alt="Portrait" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>
          
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-zinc-200 rounded-full blur-3xl opacity-50 -z-10" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-zinc-300 rounded-full blur-3xl opacity-30 -z-10" />
        </div>
      </div>
      
      {/* Background Grid */}
      <div className="absolute inset-0 -z-20 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
    </section>
  );
};
