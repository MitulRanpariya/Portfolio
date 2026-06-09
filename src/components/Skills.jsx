import { motion } from 'framer-motion';

const skillGroups = [
  {
    title: 'Languages',
    color: 'neon-blue',
    skills: ['Java', 'JavaScript', 'TypeScript', 'C++', 'Python', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Backend & Databases',
    color: 'neon-purple',
    skills: [
      'Spring Boot',
      'Spring Security',
      'Hibernate',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Microservices',
      'PostgreSQL',
      'MongoDB',
      'MySQL',
    ],
  },
  {
    title: 'Tools & Platforms',
    color: 'neon-green',
    skills: ['Docker', 'Git', 'Maven', 'Linux', 'Postman', 'VS Code', 'IntelliJ IDEA', 'Cursor'],
  },
];

const colorMap = {
  'neon-blue': {
    text: 'text-neon-blue',
    bg: 'bg-neon-blue/10',
    border: 'border-neon-blue/20',
    hoverBorder: 'hover:border-neon-blue/50',
    hoverShadow: 'hover:shadow-[0_0_12px_rgba(0,229,255,0.2)]',
    headerBg: 'bg-neon-blue/10',
  },
  'neon-purple': {
    text: 'text-neon-purple',
    bg: 'bg-neon-purple/10',
    border: 'border-neon-purple/20',
    hoverBorder: 'hover:border-neon-purple/50',
    hoverShadow: 'hover:shadow-[0_0_12px_rgba(185,69,255,0.2)]',
    headerBg: 'bg-neon-purple/10',
  },
  'neon-green': {
    text: 'text-neon-green',
    bg: 'bg-neon-green/10',
    border: 'border-neon-green/20',
    hoverBorder: 'hover:border-neon-green/50',
    hoverShadow: 'hover:shadow-[0_0_12px_rgba(0,255,136,0.2)]',
    headerBg: 'bg-neon-green/10',
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-neon-blue/5 rounded-full blur-[100px]" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-neon-blue uppercase tracking-[0.3em] mb-3">
            // Skills
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white">
            Tech <span className="gradient-text">Arsenal</span>
          </h3>
        </motion.div>

        {/* Skill Groups */}
        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => {
            const c = colorMap[group.color];
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.1, duration: 0.6 }}
                className="glass-card p-6 overflow-hidden"
              >
                {/* Group Header */}
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${c.headerBg} ${c.text} font-semibold text-sm mb-6`}>
                  <span className="font-mono">{'//'}</span>
                  {group.title}
                </div>

                {/* Chips */}
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill, si) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: gi * 0.1 + si * 0.04, duration: 0.3 }}
                      className={`px-4 py-2 rounded-xl text-sm font-medium border ${c.border} ${c.bg} ${c.text} ${c.hoverBorder} ${c.hoverShadow} transition-all duration-300 cursor-default`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8 glass-card p-6"
        >
          <h4 className="text-sm font-mono text-neon-purple uppercase tracking-wider mb-4">
            // Certifications
          </h4>
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 rounded-xl text-sm font-medium border border-neon-purple/20 bg-neon-purple/10 text-neon-purple">
              Java Foundation — Infosys Springboard
            </span>
            <span className="px-4 py-2 rounded-xl text-sm font-medium border border-neon-purple/20 bg-neon-purple/10 text-neon-purple">
              Java Spring Framework 6 with Spring Boot 3 — Udemy
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
