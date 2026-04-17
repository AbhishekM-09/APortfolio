import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { PROJECTS } from '../constants';
import { ExternalLink } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-sm font-bold uppercase tracking-[0.3em] text-primary-purple mb-4"
            >
              Selected Work
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold"
            >
              Premium Digital <span className="text-gradient">Innovations</span>
            </motion.h3>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/50 max-w-sm font-light text-right"
          >
            A collection of high-impact websites crafted with modern tools and performance in mind.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {PROJECTS.map((project, index) => {
            const Icon = (Icons as any)[project.icon];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                {/* 3D Tilt Card Simulation */}
                <motion.div
                  whileHover={{ 
                    rotateX: 5,
                    rotateY: -5,
                    scale: 1.02,
                    boxShadow: "0 30px 60px rgba(168,85,247,0.2)"
                  }}
                  className="relative glass rounded-[2.5rem] p-10 border-white/5 overflow-hidden h-full flex flex-col transition-all duration-300 transform-gpu"
                >
                  {/* Decorative background gradient */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-purple/10 blur-3xl -z-10 group-hover:bg-primary-purple/20 transition-colors" />
                  
                  <div className="flex justify-between items-start mb-8">
                    <div className="p-5 rounded-2xl bg-white/5 text-primary-purple group-hover:scale-110 group-hover:bg-primary-purple/10 transition-all duration-500">
                      {Icon && <Icon size={40} strokeWidth={1.5} />}
                    </div>
                    <div className="flex flex-wrap justify-end gap-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-widest text-white/40">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h4 className="text-3xl font-bold mb-4 group-hover:text-primary-purple transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-white/60 font-light mb-10 leading-relaxed grow">
                    {project.description}
                  </p>

                  <div className="mt-auto">
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border-white/10 hover:border-primary-purple text-sm font-bold tracking-wide transition-all group/btn"
                    >
                      Visit Website
                      <ExternalLink size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </a>
                  </div>
                </motion.div>
                
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-primary-purple/5 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity -z-10 pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
