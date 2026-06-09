import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiMail, HiPhone } from 'react-icons/hi';
import { SiCodeforces } from 'react-icons/si';

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/MitulRanpariya',
    icon: FaGithub,
    color: 'hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mitul-ranpariya-376536252/',
    icon: FaLinkedin,
    color: 'hover:text-neon-blue hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]',
  },
  {
    name: 'Codolio',
    href: 'https://codolio.com/profile/Mitul',
    icon: SiCodeforces,
    color: 'hover:text-neon-green hover:shadow-[0_0_20px_rgba(0,255,136,0.2)]',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 px-6">
      {/* Top divider */}
      <div className="section-divider mb-24" />

      <div className="max-w-4xl mx-auto text-center relative">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-neon-purple/5 rounded-full blur-[120px]" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative"
        >
          <h2 className="text-sm font-mono text-neon-purple uppercase tracking-[0.3em] mb-3">
            // Contact
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h3>
          <p className="text-dark-100 max-w-lg mx-auto mb-10">
            I&apos;m always open to discussing new opportunities, interesting
            projects, or anything tech. Feel free to reach out!
          </p>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href="mailto:ranpariyamitul540@gmail.com"
              className="group flex items-center gap-3 px-6 py-3 glass-card rounded-xl border border-white/5 hover:border-neon-blue/30 transition-all duration-300"
            >
              <HiMail className="text-neon-blue text-xl" />
              <span className="text-dark-100 group-hover:text-white transition-colors text-sm">
                ranpariyamitul540@gmail.com
              </span>
            </a>
            <a
              href="tel:+917990968894"
              className="group flex items-center gap-3 px-6 py-3 glass-card rounded-xl border border-white/5 hover:border-neon-green/30 transition-all duration-300"
            >
              <HiPhone className="text-neon-green text-xl" />
              <span className="text-dark-100 group-hover:text-white transition-colors text-sm">
                +91 7990968894
              </span>
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-4 mb-16">
            {socialLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className={`p-4 glass-card rounded-xl border border-white/5 text-dark-200 text-2xl transition-all duration-300 ${link.color}`}
                title={link.name}
              >
                <link.icon />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <div className="border-t border-white/5 pt-8">
          <p className="text-dark-200 text-sm font-mono">
            <span className="text-dark-300">{'<'}</span>
            <span className="text-neon-blue">Built</span>
            <span className="text-dark-300">{' />'}</span>
            {' with '}
            <span className="text-neon-purple">♥</span>
            {' by Mitul Ranpariya · '}
            {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </section>
  );
}
