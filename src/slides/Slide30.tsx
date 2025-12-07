import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, AnimatedBarChart, RadialProgress } from '@/components/ui';
import { Globe, Building, Rocket, TrendingUp, Users, DollarSign } from 'lucide-react';

const industryUsage = [
  { label: 'Web Apps', value: 78, color: '#8b5cf6' },
  { label: 'Mobile Apps', value: 62, color: '#10b981' },
  { label: 'Data Science', value: 85, color: '#3776AB' },
  { label: 'DevOps/Cloud', value: 70, color: '#00ADD8' },
  { label: 'Systems/Embedded', value: 45, color: '#f97316' },
  { label: 'Game Dev', value: 35, color: '#ef4444' },
];

const languageByDomain = [
  {
    domain: 'Frontend Web',
    icon: <Globe className="w-5 h-5" />,
    color: '#8b5cf6',
    primary: 'JavaScript/TypeScript',
    alternatives: ['WASM (Rust)', 'Dart (Flutter Web)'],
    trend: 'TypeScript dominance growing',
  },
  {
    domain: 'Backend APIs',
    icon: <Building className="w-5 h-5" />,
    color: '#10b981',
    primary: 'Node.js, Python, Go, Java',
    alternatives: ['Rust, Elixir, C#'],
    trend: 'Go gaining for microservices',
  },
  {
    domain: 'AI/ML',
    icon: <Rocket className="w-5 h-5" />,
    color: '#3776AB',
    primary: 'Python',
    alternatives: ['Julia, R, Mojo'],
    trend: 'Python unchallenged, Mojo emerging',
  },
  {
    domain: 'Mobile',
    icon: <Users className="w-5 h-5" />,
    color: '#06b6d4',
    primary: 'Swift, Kotlin',
    alternatives: ['Flutter/Dart, React Native'],
    trend: 'Cross-platform gaining ground',
  },
];

const futureLanguages = [
  { name: 'Mojo', desc: 'Python superset, AI-focused', heat: 85 },
  { name: 'Zig', desc: 'C replacement, simpler than Rust', heat: 70 },
  { name: 'Carbon', desc: "Google's C++ successor", heat: 65 },
  { name: 'Gleam', desc: 'BEAM VM, type-safe Elixir', heat: 55 },
];

export default function Slide30({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Section 3 Summary - Choosing the right tool for the job"
      >
        Language Wars: The Verdict
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Industry usage */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyber-violet-400" />
            Language Usage by Domain (%)
          </h4>
          <AnimatedBarChart data={industryUsage} maxValue={100} height={180} />
        </GlassCard>

        {/* Language by domain */}
        <GlassCard className="p-4 lg:col-span-2">
          <h4 className="text-sm font-semibold mb-4">Recommended by Domain</h4>
          
          <div className="grid grid-cols-2 gap-3">
            {languageByDomain.map((item, i) => (
              <motion.div
                key={item.domain}
                className="p-3 rounded-lg bg-white/[0.02] border border-white/5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-2 mb-2" style={{ color: item.color }}>
                  {item.icon}
                  <span className="font-semibold text-sm">{item.domain}</span>
                </div>
                <div className="text-xs">
                  <p className="text-white/80 mb-1">
                    <strong className="text-matrix-green-400">Primary:</strong> {item.primary}
                  </p>
                  <p className="text-white/50">
                    <strong>Alt:</strong> {item.alternatives.join(', ')}
                  </p>
                  <p className="text-white/40 mt-1 text-[10px] italic">
                    📈 {item.trend}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Future languages to watch */}
        <GlassCard className="p-4 lg:col-span-2">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Rocket className="w-4 h-4 text-amber-400" />
            Languages to Watch (2025-2027)
          </h4>
          
          <div className="grid grid-cols-4 gap-3">
            {futureLanguages.map((lang, i) => (
              <motion.div
                key={lang.name}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <RadialProgress
                  value={lang.heat}
                  max={100}
                  size={60}
                  color={`hsl(${lang.heat * 1.2}, 80%, 50%)`}
                  label="🔥"
                />
                <p className="text-sm font-semibold mt-2">{lang.name}</p>
                <p className="text-[10px] text-white/50">{lang.desc}</p>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Key takeaways */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-matrix-green-400" />
            Salary Multipliers
          </h4>
          
          <div className="space-y-2 text-sm">
            {[
              { lang: 'Rust', multi: '1.25x' },
              { lang: 'Go', multi: '1.18x' },
              { lang: 'TypeScript', multi: '1.10x' },
              { lang: 'Python (ML)', multi: '1.30x' },
              { lang: 'JavaScript', multi: '1.00x (baseline)' },
            ].map((item, i) => (
              <motion.div
                key={item.lang}
                className="flex justify-between p-2 rounded bg-white/5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.05 }}
              >
                <span className="text-white/80">{item.lang}</span>
                <span className="text-matrix-green-400 font-mono">{item.multi}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Final wisdom */}
      <motion.div
        className="mt-4 p-4 rounded-xl bg-gradient-to-r from-cyber-violet-500/10 to-neon-pink-500/10 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <p className="text-center">
          <span className="text-cyber-violet-400 font-semibold">Vijay's Final Take:</span>{' '}
          <span className="text-white/80">
            The best language is the one that solves your problem efficiently. Master one deeply, learn several, and stay curious about new ones.
          </span>
        </p>
      </motion.div>
    </SlideLayout>
  );
}
