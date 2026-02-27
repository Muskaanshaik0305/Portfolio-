import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectCard } from './components/ProjectCard';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { PROJECTS, SKILLS } from './constants';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Projects Section */}
        <section id="work" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 mb-4 block">Selected Work</span>
                <h2 className="text-4xl md:text-5xl font-serif font-medium">Featured Projects</h2>
              </div>
              <p className="text-zinc-500 max-w-xs text-sm leading-relaxed">
                A collection of digital products and experiments focused on user experience and visual storytelling.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {PROJECTS.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>
          </div>
        </section>

        <About />

        {/* Skills Section */}
        <section id="skills" className="py-24 bg-zinc-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-4">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 mb-4 block">Capabilities</span>
                <h2 className="text-4xl font-serif font-medium mb-6">Technical Expertise</h2>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  I specialize in modern web technologies and design principles, ensuring every project is performant, accessible, and beautiful.
                </p>
              </div>
              
              <div className="lg:col-span-8 grid sm:grid-cols-2 gap-8">
                {['Frontend', 'Backend', 'Design', 'Tools'].map((category) => (
                  <div key={category}>
                    <h3 className="text-sm font-semibold mb-6 border-b border-zinc-200 pb-2">{category}</h3>
                    <div className="space-y-4">
                      {SKILLS.filter(s => s.category === category).map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-zinc-600">{skill.name}</span>
                            <span className="text-zinc-400 font-mono">{skill.level}%</span>
                          </div>
                          <div className="h-1 bg-zinc-200 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className="h-full bg-zinc-900"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
}
