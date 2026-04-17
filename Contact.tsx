import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    
    const text = `*New Portfolio Message*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Subject:* ${formData.subject || 'N/A'}%0A*Message:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/918105472683?text=${text}`;
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
    
    setTimeout(() => {
      setIsSending(false);
    }, 1000);
  };

  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary-purple mb-6">
              Get in Touch
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Let's craft your next <br />
              <span className="text-gradient">Masterpiece</span>.
            </h3>
            <p className="text-white/60 mb-12 font-light text-lg">
              I'm open to freelance opportunities and collaborations. Whether you have a specific project in mind or just want to chat about design and development, feel free to reach out.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl glass text-primary-purple group-hover:bg-primary-purple/10 transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Email</p>
                  <p className="text-lg font-medium">abhimattikopp9845@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl glass text-primary-blue group-hover:bg-primary-blue/10 transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Location</p>
                  <p className="text-lg font-medium">Bangalore, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-10 rounded-[2.5rem] border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-blue/5 blur-[80px] -z-10" />
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-hidden focus:border-primary-purple transition-all text-white placeholder:text-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-hidden focus:border-primary-purple transition-all text-white placeholder:text-white/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 ml-1">Subject</label>
                <input 
                  type="text" 
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="How can I help you?"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-hidden focus:border-primary-purple transition-all text-white placeholder:text-white/20"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 ml-1">Message</label>
                <textarea 
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Your project vision..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-hidden focus:border-primary-purple transition-all text-white placeholder:text-white/20 resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={isSending}
                className="w-full py-5 rounded-2xl bg-linear-to-r from-primary-purple to-primary-blue text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all flex items-center justify-center gap-3 group disabled:opacity-50"
              >
                {isSending ? 'Redirecting to WhatsApp...' : 'Send via WhatsApp'}
                <Send size={20} className={`${isSending ? 'animate-pulse' : 'group-hover:translate-x-1 group-hover:-translate-y-1'} transition-transform`} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
