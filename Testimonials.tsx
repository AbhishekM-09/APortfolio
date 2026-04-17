import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export default function Testimonials() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-[0.3em] text-white/40 mb-4"
          >
            Testimonials
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold"
          >
            What Clients <span className="text-gradient">Say</span>
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-[2rem] glass border-white/5 relative group"
            >
              <Quote className="absolute top-8 right-8 text-white/10 group-hover:text-primary-purple/20 transition-colors" size={48} />
              
              <div className="mb-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-linear-to-br from-primary-purple to-primary-blue p-[2px]">
                  <div className="w-full h-full rounded-full bg-background flex items-center justify-center font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-white/40 text-xs uppercase tracking-widest">{testimonial.role}</p>
                </div>
              </div>

              <p className="text-white/70 italic leading-relaxed font-light">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
