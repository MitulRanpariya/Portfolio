import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SiLeetcode, SiCodechef, SiCodeforces } from 'react-icons/si';
import { HiOutlineLightningBolt, HiOutlineStar, HiOutlineBadgeCheck, HiExternalLink } from 'react-icons/hi';

/* ── Animated counter component ── */
function AnimatedCounter({ target, duration = 1500, prefix = '', suffix = '' }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let current = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

/* ── Progress Bar ── */
function RatingBar({ label, value, max, color }) {
  const percentage = (value / max) * 100;
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-dark-100">{label}</span>
        <span className={`font-mono font-bold ${color}`}>{value}</span>
      </div>
      <div className="h-2 bg-dark-600 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className={`h-full rounded-full ${
            color.includes('blue')
              ? 'bg-gradient-to-r from-neon-blue/60 to-neon-blue'
              : color.includes('purple')
              ? 'bg-gradient-to-r from-neon-purple/60 to-neon-purple'
              : 'bg-gradient-to-r from-neon-green/60 to-neon-green'
          }`}
        />
      </div>
    </div>
  );
}

const platforms = [
  {
    name: 'LeetCode',
    icon: SiLeetcode,
    badge: 'Knight Badge',
    maxRating: 2118,
    ratingMax: 3000,
    highlight: 'Global Rank 586 — Biweekly Contest 148',
    color: 'text-neon-blue',
    borderColor: 'border-neon-blue/20',
    bgColor: 'bg-neon-blue/5',
    glowColor: 'hover:shadow-[0_0_30px_rgba(0,229,255,0.25)]',
    link: 'https://leetcode.com/u/Mitul11',
  },
  {
    name: 'CodeChef',
    icon: SiCodechef,
    badge: '4-Star ★★★★',
    maxRating: 1814,
    ratingMax: 3000,
    highlight: 'Global Rank 72 — STARTER140 Contest',
    color: 'text-neon-purple',
    borderColor: 'border-neon-purple/20',
    bgColor: 'bg-neon-purple/5',
    glowColor: 'hover:shadow-[0_0_30px_rgba(185,69,255,0.25)]',
    link: 'https://www.codechef.com/users/mitul_r11',
  },
  {
    name: 'CodeForces',
    icon: SiCodeforces,
    badge: 'Specialist',
    maxRating: 1518,
    ratingMax: 3000,
    highlight: 'Global Rank 1342 — Round 954 (Div. 3)',
    color: 'text-neon-green',
    borderColor: 'border-neon-green/20',
    bgColor: 'bg-neon-green/5',
    glowColor: 'hover:shadow-[0_0_30px_rgba(0,255,136,0.25)]',
    link: 'https://codeforces.com/profile/Mitul11',
  },
];

const milestones = [
  {
    icon: HiOutlineLightningBolt,
    label: 'Problems Solved',
    value: 2000,
    suffix: '+',
    color: 'text-neon-blue',
    bgColor: 'bg-neon-blue/10',
  },
  {
    icon: HiOutlineStar,
    label: 'Day Active Streak',
    value: 660,
    suffix: '',
    color: 'text-neon-green',
    bgColor: 'bg-neon-green/10',
  },
  {
    icon: HiOutlineBadgeCheck,
    label: 'IIT Madras Finalist',
    value: 170,
    prefix: 'Top ',
    suffix: '/20K+',
    color: 'text-neon-purple',
    bgColor: 'bg-neon-purple/10',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

/* ── Codeforces Theme Helper ── */
function getCodeforcesTheme(rating, rank) {
  const normalizedRank = (rank || '').toLowerCase();
  
  if (normalizedRank.includes('grandmaster') || normalizedRank.includes('legendary') || rating >= 2400) {
    return {
      color: 'text-red-500',
      borderColor: 'border-red-500/20',
      bgColor: 'bg-red-500/5',
      glowColor: 'hover:shadow-[0_0_30px_rgba(239,68,68,0.25)]',
    };
  }
  if (normalizedRank.includes('master') || rating >= 2100) {
    return {
      color: 'text-orange-500',
      borderColor: 'border-orange-500/20',
      bgColor: 'bg-orange-500/5',
      glowColor: 'hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]',
    };
  }
  if (normalizedRank.includes('candidate') || rating >= 1900) {
    return {
      color: 'text-neon-purple',
      borderColor: 'border-neon-purple/20',
      bgColor: 'bg-neon-purple/5',
      glowColor: 'hover:shadow-[0_0_30px_rgba(185,69,255,0.25)]',
    };
  }
  if (normalizedRank.includes('expert') || rating >= 1600) {
    return {
      color: 'text-[#3b82f6]',
      borderColor: 'border-[#3b82f6]/20',
      bgColor: 'bg-[#3b82f6]/5',
      glowColor: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]',
    };
  }
  if (normalizedRank.includes('specialist') || rating >= 1400) {
    return {
      color: 'text-neon-green',
      borderColor: 'border-neon-green/20',
      bgColor: 'bg-neon-green/5',
      glowColor: 'hover:shadow-[0_0_30px_rgba(0,255,136,0.25)]',
    };
  }
  if (normalizedRank.includes('pupil') || rating >= 1200) {
    return {
      color: 'text-green-500',
      borderColor: 'border-green-500/20',
      bgColor: 'bg-green-500/5',
      glowColor: 'hover:shadow-[0_0_30px_rgba(34,197,94,0.25)]',
    };
  }
  // Newbie or default
  return {
    color: 'text-gray-400',
    borderColor: 'border-gray-400/20',
    bgColor: 'bg-gray-400/5',
    glowColor: 'hover:shadow-[0_0_30px_rgba(156,163,175,0.25)]',
  };
}

export default function CPStats() {
  const [platformList, setPlatformList] = useState(platforms);
  const [milestoneList, setMilestoneList] = useState(milestones);
  const [syncStatus, setSyncStatus] = useState('syncing'); // 'syncing', 'active', 'fallback'

  useEffect(() => {
    const LEETCODE_CONTEST_URL = 'https://alfa-leetcode-api.onrender.com/Mitul11/contest';
    const LEETCODE_SOLVED_URL = 'https://alfa-leetcode-api.onrender.com/Mitul11/solved';
    const CODEFORCES_INFO_URL = 'https://codeforces.com/api/user.info?handles=Mitul11';
    const CODEFORCES_STATUS_URL = 'https://codeforces.com/api/user.status?handle=Mitul11';

    const applyData = (data) => {
      // 1. Rebuild platform list with dynamic ratings
      const updatedPlatforms = [
        {
          name: 'LeetCode',
          icon: SiLeetcode,
          badge: data.lcRating >= 2200 ? 'Guardian Badge' : 'Knight Badge',
          maxRating: data.lcRating,
          ratingMax: 3000,
          highlight: `Global Rank ${data.lcGlobalRank} — Top ${data.lcPercentage}%`,
          color: data.lcRating >= 2200 ? 'text-[#ffa119]' : 'text-neon-blue',
          borderColor: data.lcRating >= 2200 ? 'border-[#ffa119]/20' : 'border-neon-blue/20',
          bgColor: data.lcRating >= 2200 ? 'bg-[#ffa119]/5' : 'bg-neon-blue/5',
          glowColor: data.lcRating >= 2200 
            ? 'hover:shadow-[0_0_30px_rgba(255,161,25,0.25)]' 
            : 'hover:shadow-[0_0_30px_rgba(0,229,255,0.25)]',
          link: 'https://leetcode.com/u/Mitul11',
        },
        {
          name: 'CodeChef',
          icon: SiCodechef,
          badge: '4-Star ★★★★',
          maxRating: 1814,
          ratingMax: 3000,
          highlight: 'Global Rank 72 — STARTER140 Contest',
          color: 'text-neon-purple',
          borderColor: 'border-neon-purple/20',
          bgColor: 'bg-neon-purple/5',
          glowColor: 'hover:shadow-[0_0_30px_rgba(185,69,255,0.25)]',
          link: 'https://www.codechef.com/users/mitul_r11',
        },
        {
          name: 'CodeForces',
          icon: SiCodeforces,
          badge: data.cfRank.charAt(0).toUpperCase() + data.cfRank.slice(1),
          maxRating: data.cfRating,
          ratingMax: 3000,
          highlight: `Max Rating: ${data.cfMaxRating} (${data.cfRank.toUpperCase()})`,
          ...getCodeforcesTheme(data.cfRating, data.cfRank),
          link: 'https://codeforces.com/profile/Mitul11',
        },
      ];

      setPlatformList(updatedPlatforms);

      // 2. Rebuild milestones with dynamic solved problems sum (including CodeChef fallback 400)
      const totalSolved = data.lcSolved + data.cfSolved + 400;

      const updatedMilestones = [
        {
          icon: HiOutlineLightningBolt,
          label: 'Problems Solved',
          value: totalSolved,
          suffix: '+',
          color: 'text-neon-blue',
          bgColor: 'bg-neon-blue/10',
        },
        {
          icon: HiOutlineStar,
          label: 'Day Active Streak',
          value: 660,
          suffix: '',
          color: 'text-neon-green',
          bgColor: 'bg-neon-green/10',
        },
        {
          icon: HiOutlineBadgeCheck,
          label: 'IIT Madras Finalist',
          value: 170,
          prefix: 'Top ',
          suffix: '/20K+',
          color: 'text-neon-purple',
          bgColor: 'bg-neon-purple/10',
        },
      ];

      setMilestoneList(updatedMilestones);
    };

    async function fetchStats() {
      // 1. Check cache first
      try {
        const cached = localStorage.getItem('cp_stats_cache');
        if (cached) {
          const { timestamp, data } = JSON.parse(cached);
          // Check TTL: 6 hours
          if (Date.now() - timestamp < 6 * 60 * 60 * 1000) {
            applyData(data);
            setSyncStatus('active');
            return;
          }
        }
      } catch (e) {
        console.warn('Cache read error:', e);
      }

      let fetchedData = {
        cfRating: 1518,
        cfMaxRating: 1518,
        cfRank: 'specialist',
        cfSolved: 617,
        lcRating: 2118,
        lcRank: 'Knight',
        lcGlobalRank: 586,
        lcPercentage: 1.2,
        lcSolved: 1494,
      };

      let cfSuccess = false;
      let lcSuccess = false;

      // Fetch Codeforces
      try {
        const cfInfoRes = await fetch(CODEFORCES_INFO_URL);
        const cfInfoJson = await cfInfoRes.json();
        if (cfInfoJson.status === 'OK' && cfInfoJson.result?.[0]) {
          const user = cfInfoJson.result[0];
          fetchedData.cfRating = user.rating ?? 1518;
          fetchedData.cfMaxRating = user.maxRating ?? 1518;
          fetchedData.cfRank = user.rank ?? 'specialist';
          cfSuccess = true;
        }
      } catch (e) {
        console.error('CF info fetch error:', e);
      }

      try {
        const cfStatusRes = await fetch(CODEFORCES_STATUS_URL);
        const cfStatusJson = await cfStatusRes.json();
        if (cfStatusJson.status === 'OK' && Array.isArray(cfStatusJson.result)) {
          const solved = new Set();
          cfStatusJson.result.forEach((sub) => {
            if (sub.verdict === 'OK') {
              solved.add(`${sub.problem.contestId}-${sub.problem.index}`);
            }
          });
          if (solved.size > 0) fetchedData.cfSolved = solved.size;
        }
      } catch (e) {
        console.error('CF status fetch error:', e);
      }

      // Fetch LeetCode
      try {
        const lcContestRes = await fetch(LEETCODE_CONTEST_URL);
        const lcContestJson = await lcContestRes.json();
        if (lcContestJson && lcContestJson.contestRating !== undefined) {
          fetchedData.lcRating = Math.round(lcContestJson.contestRating);
          fetchedData.lcGlobalRank = lcContestJson.contestGlobalRanking ?? 586;
          fetchedData.lcPercentage = lcContestJson.contestTopPercentage ?? 1.2;
          lcSuccess = true;
        }
      } catch (e) {
        console.error('LC contest fetch error:', e);
      }

      try {
        const lcSolvedRes = await fetch(LEETCODE_SOLVED_URL);
        const lcSolvedJson = await lcSolvedRes.json();
        if (lcSolvedJson && lcSolvedJson.solvedProblem !== undefined) {
          fetchedData.lcSolved = lcSolvedJson.solvedProblem;
        }
      } catch (e) {
        console.error('LC solved fetch error:', e);
      }

      // If at least one fetch succeeded, apply and cache
      if (cfSuccess || lcSuccess) {
        applyData(fetchedData);
        setSyncStatus('active');
        try {
          localStorage.setItem(
            'cp_stats_cache',
            JSON.stringify({
              timestamp: Date.now(),
              data: fetchedData,
            })
          );
        } catch (e) {
          console.warn('Cache write error:', e);
        }
      } else {
        setSyncStatus('fallback');
      }
    }

    fetchStats();
  }, []);

  return (
    <section id="cp-stats" className="relative py-24 px-6">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-neon-green/5 rounded-full blur-[140px]" />

      <div className="max-w-6xl mx-auto relative">
        {/* Live Sync Badge */}
        <div className="absolute -top-12 sm:top-2 right-0 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-black/60 backdrop-blur-md text-[10px] font-mono select-none">
          {syncStatus === 'syncing' && (
            <>
              <div className="w-3 h-3 rounded-full border border-neon-blue/20 border-t-neon-blue animate-spin" />
              <span className="text-dark-200">Syncing live stats...</span>
            </>
          )}
          {syncStatus === 'active' && (
            <>
              <span className="w-2.5 h-2.5 rounded-full bg-neon-green animate-pulse" />
              <span className="text-neon-green">Live Sync Active</span>
            </>
          )}
          {syncStatus === 'fallback' && (
            <>
              <span className="w-2 h-2 rounded-full bg-yellow-500" />
              <span className="text-yellow-500">Cached Mode</span>
            </>
          )}
        </div>

        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-neon-green uppercase tracking-[0.3em] mb-3">
            // Competitive Programming
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white">
            Stats &amp; <span className="gradient-text-green">Achievements</span>
          </h3>
        </motion.div>

        {/* Milestone Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {milestoneList.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-6 text-center"
            >
              <div
                className={`inline-flex p-3 rounded-xl ${m.bgColor} ${m.color} mb-3`}
              >
                <m.icon size={28} />
              </div>
              <div className={`text-3xl font-black font-mono ${m.color} mb-1`}>
                <AnimatedCounter
                  target={m.value}
                  prefix={m.prefix || ''}
                  suffix={m.suffix}
                />
              </div>
              <p className="text-dark-100 text-sm">{m.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Platform Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {platformList.map((p, i) => (
            <motion.a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className={`glass-card p-6 border ${p.borderColor} ${p.glowColor} transition-all duration-300 group block hover:-translate-y-2 cursor-pointer`}
            >
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${p.bgColor} ${p.color}`}>
                    <p.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold group-hover:text-neon-blue transition-colors duration-300">{p.name}</h4>
                    <span
                      className={`text-xs font-mono ${p.color} px-2 py-0.5 rounded-full ${p.bgColor}`}
                    >
                      {p.badge}
                    </span>
                  </div>
                </div>
                <div className={`text-dark-300 group-hover:${p.color} transition-colors duration-300 opacity-50 group-hover:opacity-100`}>
                  <HiExternalLink size={20} />
                </div>
              </div>

              <RatingBar
                label="Rating"
                value={p.maxRating}
                max={p.ratingMax}
                color={p.color}
              />

              <div className="mt-4 pt-4 border-t border-white/5">
                <p className="text-sm text-dark-100 flex items-center gap-2">
                  <HiOutlineBadgeCheck className={`${p.color} shrink-0`} />
                  {p.highlight}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Shaastra Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8 glass-card p-6 border border-neon-purple/20 text-center"
        >
          <p className="text-white font-semibold">
            🏆 Finalist at{' '}
            <span className="text-neon-purple">
              IIT Madras Shaastra Programming Contest
            </span>
          </p>
          <p className="text-dark-100 text-sm mt-1">
            Top 170 out of 20,000+ participants nationwide
          </p>
        </motion.div>
      </div>
    </section>
  );
}
