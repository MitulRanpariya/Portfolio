import { motion } from 'framer-motion';
import { HiBriefcase } from 'react-icons/hi';

const highlights = [
  'Refactored a monolithic backend into 4 independent microservices with HTTP-based communication, significantly improving scalability.',
  'Optimized REST APIs and database schemas for a production-scale LMS platform serving thousands of users.',
  'Enhanced AI-powered course generation and dynamic content features, streamlining the content pipeline.',
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-neon-purple/5 rounded-full blur-[100px]" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-neon-purple uppercase tracking-[0.3em] mb-3">
            // Experience
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white">
            Professional <span className="gradient-text">Journey</span>
          </h3>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative max-w-3xl mx-auto"
        >
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-neon-purple via-neon-blue to-transparent" />

          {/* Role Card */}
          <div className="relative pl-20">
            {/* Timeline Dot */}
            <div className="absolute left-[22px] top-8 w-[14px] h-[14px] rounded-full bg-neon-purple border-4 border-dark-900 z-10 shadow-[0_0_12px_rgba(185,69,255,0.5)]" />

            <div className="glass-card p-8">
              <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-neon-purple/10 text-neon-purple">
                      <HiBriefcase size={20} />
                    </div>
                    <h4 className="text-xl font-bold text-white">
                      Software Engineer Intern
                    </h4>
                  </div>
                  <p className="text-neon-purple font-medium">Playpower Labs</p>
                </div>
                <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-neon-green/10 text-neon-green border border-neon-green/20 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                  Dec 2025 – Present
                </span>
              </div>

              <ul className="space-y-4">
                {highlights.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                    className="flex gap-3 text-dark-100 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neon-blue shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap gap-2">
                {['Microservices', 'REST APIs', 'Node.js', 'AI/ML Pipelines', 'LMS'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-3 py-1 rounded-full bg-dark-600 text-dark-100 border border-white/5"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
