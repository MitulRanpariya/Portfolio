import { motion } from 'framer-motion';
import { HiAcademicCap, HiCode, HiShieldCheck } from 'react-icons/hi';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
};

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-neon-blue uppercase tracking-[0.3em] mb-3">
            // About Me
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white">
            Get to know <span className="gradient-text">me</span>
          </h3>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Bio */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            custom={0}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-neon-blue/10 text-neon-blue">
                <HiCode size={24} />
              </div>
              <h4 className="text-xl font-semibold text-white">Who I Am</h4>
            </div>
            <p className="text-dark-100 leading-relaxed mb-4">
              Passionate CSE student focused on backend architecture, cybersecurity
              awareness, and cloud integrations. I love building systems that are
              not just functional but resilient and scalable.
            </p>
            <p className="text-dark-100 leading-relaxed">
              When I&apos;m not coding production systems, you&apos;ll find me
              grinding competitive programming problems — with{' '}
              <span className="text-neon-green font-semibold">2000+</span> problems
              solved and a{' '}
              <span className="text-neon-blue font-semibold">660-day active streak</span>.
            </p>
          </motion.div>

          {/* Education */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            custom={1}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-neon-purple/10 text-neon-purple">
                <HiAcademicCap size={24} />
              </div>
              <h4 className="text-xl font-semibold text-white">Education</h4>
            </div>

            {/* University */}
            <div className="mb-6 pb-6 border-b border-white/5">
              <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                <h5 className="text-white font-semibold">
                  B.Tech in Computer Science &amp; Engineering
                </h5>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-neon-blue/10 text-neon-blue border border-neon-blue/20">
                  2022 – 2026
                </span>
              </div>
              <p className="text-dark-100 mb-3">Ahmedabad University</p>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg bg-neon-green/10 text-neon-green border border-neon-green/20">
                  CGPA: 8.25/10
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg bg-neon-purple/10 text-neon-purple border border-neon-purple/20">
                  ACPC Rank: 687
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg bg-neon-blue/10 text-neon-blue border border-neon-blue/20">
                  TFWS Awardee
                </span>
              </div>
            </div>

            {/* High School */}
            <div>
              <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                <h5 className="text-white font-semibold">
                  12th Science (HSC)
                </h5>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-neon-blue/10 text-neon-blue border border-neon-blue/20">
                  Mar 2022
                </span>
              </div>
              <p className="text-dark-100 mb-3">
                Shree Dharmajivan Swami Sec. &amp; H. Sec. School
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg bg-neon-green/10 text-neon-green border border-neon-green/20">
                  <HiShieldCheck /> 91.33%
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
