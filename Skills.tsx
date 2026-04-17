import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { SKILLS } from '../constants';

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-[0.3em] text-primary-cyan mb-4"
          >
            My Stack
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Built for <span className="text-gradient">Performance</span>
          </motion.h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SKILLS.map((category, index) => {
            const Icon = (Icons as any)[category.icon];
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="group p-8 rounded-3xl glass glow-border overflow-hidden"
              >
                <div className="mb-6 inline-flex p-4 rounded-2xl bg-white/5 text-primary-cyan group-hover:scale-110 group-hover:bg-primary-cyan/10 transition-all duration-300">
                  {Icon && <Icon size={32} />}
                </div>
                <h4 className="text-xl font-bold mb-6 group-hover:text-primary-cyan transition-colors">
                  {category.title}
                </h4>
                <ul className="space-y-3">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-white/50 group-hover:text-white/80 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-cyan opacity-40" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
