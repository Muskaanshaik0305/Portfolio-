import { motion } from 'motion/react';
import { SKILLS, EXPERIENCES } from '../constants';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-serif font-medium mb-8"
            >
              Building the future of digital interaction.
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 text-zinc-600 leading-relaxed"
            >
              <p>
                I'm a multidisciplinary developer with a passion for creating interfaces that are not only functional but also emotionally resonant. With over 6 years of experience, I've worked with startups and established brands to bring complex ideas to life.
              </p>
              <p>
                My approach combines technical rigor with a designer's eye for detail. I believe the best products are built at the intersection of robust engineering and thoughtful user experience.
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-12">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 mb-8">Experience</h3>
                <div className="space-y-8">
                  {EXPERIENCES.map((exp, i) => (
                    <motion.div 
                      key={exp.company}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="group"
                    >
                      <div className="flex justify-between items-baseline mb-2">
                        <h4 className="text-lg font-medium group-hover:text-zinc-600 transition-colors">{exp.role}</h4>
                        <span className="text-sm text-zinc-400 font-mono">{exp.period}</span>
                      </div>
                      <p className="text-sm text-zinc-500 mb-1">{exp.company}</p>
                      <p className="text-sm text-zinc-400 leading-relaxed">{exp.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
