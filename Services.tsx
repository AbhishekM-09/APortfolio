import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { SERVICES } from '../constants';

export default function Services() {
  return (
    <section id="services" className="py-32 relative bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-[0.3em] text-primary-pink mb-4"
          >
            My Services
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Premium Digital <span className="text-gradient">Solutions</span>
          </motion.h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = (Icons as any)[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="group p-10 rounded-[2rem] glass border-white/5 hover:border-primary-pink/30 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-primary-pink to-primary-purple scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                
                <div className="mb-8 p-6 rounded-2xl bg-white/5 text-primary-pink group-hover:scale-110 group-hover:bg-primary-pink/10 transition-all duration-500">
                  {Icon && <Icon size={40} strokeWidth={1.5} />}
                </div>
                
                <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                <p className="text-white/50 text-sm font-light leading-relaxed">
                  {service.description}
                </p>

                {/* Subtle pulse glow */}
                <div className="absolute inset-0 bg-primary-pink/5 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity -z-10" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
