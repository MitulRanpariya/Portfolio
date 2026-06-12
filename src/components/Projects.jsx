import { motion } from 'framer-motion';
import { HiExternalLink } from 'react-icons/hi';

const projects = [
  {
    title: 'Online Judge',
    description:
      'A scalable coding platform with a Node.js judge server and Docker-based sandboxing for C, C++, Java, and Python submission execution.',
    tech: ['Java', 'Spring Boot', 'React', 'MongoDB', 'Docker', 'Node.js'],
    accent: 'neon-blue',
    period: 'Apr 2026 – Jun 2026',
    link: 'https://github.com/MitulRanpariya/Online-Judge',
  },
  {
    title: 'Cloud Share',
    description:
      'SaaS file-sharing platform with secure uploads, Clerk Auth for authentication, and Razorpay for subscription management.',
    tech: ['React', 'Spring Boot', 'MongoDB', 'Clerk Auth', 'Razorpay'],
    accent: 'neon-purple',
    period: 'Oct 2025 – Nov 2025',
    link: 'https://github.com/MitulRanpariya/Cloudshare-App',
  },
  {
    title: 'Foodio',
    description:
      'Full-stack food ordering platform with JWT-based authentication and role-based access control (Admin/Employee/User) with email verification.',
    tech: ['Spring Boot', 'React', 'PostgreSQL', 'JWT', 'RBAC'],
    accent: 'neon-green',
    period: 'Jul 2025',
    link: 'https://github.com/MitulRanpariya/Foodio',
  },
  {
    title: '2FA Authentication System',
    description:
      'Secure backend system integrated with TOTP, Email OTP, and reCAPTCHA alongside a Java/JDBC-based secure banking solution.',
    tech: ['Java', 'Spring Security', 'TOTP', 'reCAPTCHA', 'JDBC'],
    accent: 'neon-blue',
    period: '2024',
    link: 'https://github.com/MitulRanpariya/2FA',
  },
];

const accentColors = {
  'neon-blue': {
    bg: 'bg-neon-blue/10',
    text: 'text-neon-blue',
    border: 'border-neon-blue/20',
    hoverShadow: 'hover:shadow-[0_0_40px_rgba(0,229,255,0.25)]',
    gradient: 'from-neon-blue/20 to-transparent',
  },
  'neon-purple': {
    bg: 'bg-neon-purple/10',
    text: 'text-neon-purple',
    border: 'border-neon-purple/20',
    hoverShadow: 'hover:shadow-[0_0_40px_rgba(185,69,255,0.25)]',
    gradient: 'from-neon-purple/20 to-transparent',
  },
  'neon-green': {
    bg: 'bg-neon-green/10',
    text: 'text-neon-green',
    border: 'border-neon-green/20',
    hoverShadow: 'hover:shadow-[0_0_40px_rgba(0,255,136,0.25)]',
    gradient: 'from-neon-green/20 to-transparent',
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[120px]" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-neon-green uppercase tracking-[0.3em] mb-3">
            // Projects
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white">
            Featured <span className="gradient-text-green">Work</span>
          </h3>
        </motion.div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const colors = accentColors[project.accent];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`glass-card group p-8 relative overflow-hidden ${colors.hoverShadow}`}
              >
                {/* Corner gradient accent */}
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${colors.gradient} opacity-50 rounded-bl-full`}
                />

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-white group-hover:text-neon-blue transition-colors duration-300 mb-1">
                        {project.title}
                      </h4>
                      <span className="text-xs font-mono text-dark-200">
                        {project.period}
                      </span>
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-2 rounded-lg ${colors.bg} ${colors.text} opacity-70 hover:opacity-100 transition-all hover:scale-110 cursor-pointer z-10`}
                      >
                        <HiExternalLink size={20} />
                      </a>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-dark-100 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className={`text-xs font-mono px-3 py-1 rounded-full ${colors.bg} ${colors.text} border ${colors.border}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* System Design / LLD Feature */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8 glass-card p-8 border border-neon-blue/30 hover:shadow-[0_0_40px_rgba(0,229,255,0.25)] transition-all duration-300 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-neon-blue/20 to-transparent opacity-50 rounded-bl-full" />
          
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 text-xs font-mono rounded-full bg-neon-blue/10 text-neon-blue border border-neon-blue/20 flex items-center">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-neon-blue animate-pulse mr-1.5" />
                  In Progress
                </span>
                <h4 className="text-xl font-bold text-white group-hover:text-neon-blue transition-colors duration-300">
                  Low-Level System Design (LLD)
                </h4>
              </div>
              <p className="text-dark-100 text-sm leading-relaxed max-w-3xl">
                Deeply passionate about scalable architecture and design patterns. Currently building and documenting various Low-Level Design implementations for complex systems.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {['System Design', 'Design Patterns', 'OOP', 'Architecture'].map(t => (
                  <span key={t} className="text-xs font-mono px-3 py-1 rounded-full bg-neon-blue/10 text-neon-blue border border-neon-blue/20">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            
            <a
              href="https://github.com/MitulRanpariya/LLD"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-neon-blue/10 text-neon-blue border border-neon-blue/30 rounded-xl hover:bg-neon-blue/20 transition-all font-semibold flex items-center gap-2 whitespace-nowrap group-hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:-translate-y-1"
            >
              View Repository
              <HiExternalLink size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
