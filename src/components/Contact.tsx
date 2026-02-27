import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Twitter, ArrowRight } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-zinc-900 text-zinc-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-serif font-medium leading-tight mb-8"
            >
              Let's build something <span className="italic text-zinc-500">extraordinary</span> together.
            </motion.h2>
            
            <div className="space-y-6 mb-12">
              <a href="mailto:hello@aura.design" className="flex items-center gap-4 text-2xl hover:text-zinc-400 transition-colors group">
                <div className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center group-hover:border-zinc-400 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                hello@aura.design
              </a>
            </div>

            <div className="flex gap-6">
              {[
                { icon: <Github className="w-5 h-5" />, href: '#' },
                { icon: <Linkedin className="w-5 h-5" />, href: '#' },
                { icon: <Twitter className="w-5 h-5" />, href: '#' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -4 }}
                  className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-zinc-800/50 p-8 md:p-12 rounded-[2rem] border border-zinc-700/50"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-zinc-500">Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-zinc-700 py-2 focus:border-zinc-50 outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-zinc-500">Email</label>
                  <input type="email" className="w-full bg-transparent border-b border-zinc-700 py-2 focus:border-zinc-50 outline-none transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-zinc-500">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-zinc-700 py-2 focus:border-zinc-50 outline-none transition-colors resize-none" placeholder="Tell me about your project..." />
              </div>
              <button className="w-full py-4 bg-zinc-50 text-zinc-900 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors group">
                Send Message
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
        
        <div className="mt-24 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-xs font-mono uppercase tracking-widest">
          <p>© 2026 AURA DESIGN STUDIO</p>
          <p>BUILT WITH PASSION & CODE</p>
        </div>
      </div>
    </section>
  );
};
