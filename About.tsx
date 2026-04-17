import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary-purple mb-6">
              About Me
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Driven by <span className="text-gradient">Design</span>,<br />
              Powered by <span className="text-gradient">Code</span>.
            </h3>
            <div className="space-y-6 text-white/70 text-lg leading-relaxed font-light">
              <p>
                I'm a self-taught Full Stack Developer with a deep-rooted passion for creating visually addictive and highly functional digital products. 
              </p>
              <p>
                My approach combines <span className="text-white font-medium underline decoration-primary-purple underline-offset-4">Technical Precision</span> with a <span className="text-white font-medium underline decoration-primary-blue underline-offset-4">Creative Mindset</span>. I believe every line of code should contribute to a seamless and premium user experience.
              </p>
              <p>
                Whether it's a sleek landing page or a complex full-stack application, I focus on performance, scalability, and cutting-edge design trends that keep users engaged and building trust for your brand.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square relative glass rounded-3xl overflow-hidden p-8 flex flex-col justify-center gap-8">
              <div className="absolute inset-0 bg-linear-to-br from-primary-purple/10 to-transparent pointer-none" />
              
              <div className="flex items-center gap-6">
                <div className="text-5xl font-bold text-gradient">5+</div>
                <div className="text-sm uppercase tracking-widest text-white/50">Years of<br />Craftsmanship</div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-5xl font-bold text-gradient">50+</div>
                <div className="text-sm uppercase tracking-widest text-white/50">Projects<br />Delivered</div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-5xl font-bold text-gradient">100%</div>
                <div className="text-sm uppercase tracking-widest text-white/50">Client<br />Satisfaction</div>
              </div>

              <div className="mt-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-sm italic text-white/60">
                  "The only way to do great work is to love what you do, and I love building the future."
                </p>
              </div>
            </div>
            
            {/* Decorative background glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-blue/10 rounded-full blur-[100px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
