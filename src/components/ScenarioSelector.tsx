import { motion } from 'motion/react';
import { useStore } from '../store/useStore';
import { SCENARIOS } from '../constants';
import { ArrowLeft } from 'lucide-react';

export default function ScenarioSelector() {
  const { setScenario, setScreen } = useStore();

  const handleScenarioClick = (scenario: typeof SCENARIOS[0]) => {
    setScenario(scenario);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto py-12">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setScreen('hero')}
          className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>돌아가기</span>
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            어떤 과거를 바꾸고 싶으신가요?
          </h2>
          <p className="text-xl text-gray-400">
            시나리오를 선택해주세요
          </p>
        </motion.div>

        {/* Scenarios Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCENARIOS.map((scenario, index) => (
            <motion.button
              key={scenario.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleScenarioClick(scenario)}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/10 hover:border-cyan-500/50 transition-all duration-300 text-left overflow-hidden"
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10">
                {/* Emoji */}
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {scenario.emoji}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {scenario.title}
                </h3>

                {/* Template */}
                {scenario.template && (
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                    {scenario.template}
                  </p>
                )}

                {/* Guide */}
                <p className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors">
                  {scenario.promptGuide}
                </p>

                {/* Shine Effect */}
                <motion.div
                  className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0, 0.3, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center text-gray-500 text-sm"
        >
          <p>선택한 시나리오는 다음 단계에서 자유롭게 수정할 수 있습니다</p>
        </motion.div>
      </div>
    </div>
  );
}
