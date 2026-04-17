import { Github, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { Icon: Github, href: "https://github.com/AbhishekM-09?tab=repositories" },
    { Icon: Linkedin, href: "https://www.linkedin.com/in/abhishek-mattikopp-826ba530a" },
    { Icon: Instagram, href: "https://www.instagram.com/ab_s_h_e_k/?hl=en" },
  ];

  return (
    <footer className="py-20 border-t border-white/5 relative bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-display font-bold text-gradient mb-4">AM.</h3>
            <p className="text-white/40 max-w-xs text-sm font-light">
              Crafting premium digital experiences through innovative design and high-performance code.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex gap-6">
              {socialLinks.map(({ Icon, href }, i) => (
                <a 
                  key={i}
                  href={href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-primary-purple hover:text-primary-purple transition-all"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
            <p className="text-white/20 text-xs tracking-widest uppercase">
              © {currentYear} Abhishek Mattikopp. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
