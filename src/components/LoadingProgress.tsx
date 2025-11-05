import { motion } from 'motion/react';
import { useStore } from '../store/useStore';
import { Loader2, Sparkles } from 'lucide-react';
import { useEffect } from 'react';

export default function LoadingProgress() {
  const { progress, loadingMessage, selectedScenario, selectedTier } = useStore();

  // Demo: Simulate loading progress
  useEffect(() => {
    const stages = [
      { progress: 0, message: '스토리 구성 중...', delay: 0 },
      { progress: 25, message: '이미지 생성 중...', delay: 800 },
      { progress: 50, message: '비디오 합성 중...', delay: 1600 },
      { progress: 75, message: '마무리 중...', delay: 2400 },
    ];

    stages.forEach(({ progress, message, delay }) => {
      setTimeout(() => {
        useStore.getState().updateProgress(progress, message);
      }, delay);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Main Loading Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-12"
        >
          {/* Spinning Icon */}
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="inline-block mb-8"
          >
            <div className="relative">
              <Sparkles className="w-24 h-24 text-cyan-400" />
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 bg-cyan-400 blur-2xl"
              />
            </div>
          </motion.div>

          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <motion.span
              animate={{
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
            >
              AI가 당신의 미래를 만들고 있습니다
            </motion.span>
          </h2>

          {/* Loading Message */}
          <motion.p
            key={loadingMessage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-xl text-gray-300 flex items-center justify-center gap-2"
          >
            <Loader2 className="w-5 h-5 animate-spin" />
            {loadingMessage}
          </motion.p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="relative h-3 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full"
            >
              {/* Shimmer Effect */}
              <motion.div
                animate={{
                  x: ['-100%', '200%'],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            </motion.div>
          </div>

          {/* Progress Percentage */}
          <div className="text-center mt-3 text-cyan-400 font-semibold text-lg">
            {progress}%
          </div>
        </div>

        {/* Selected Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 space-y-4"
        >
          {/* Scenario */}
          {selectedScenario && (
            <div className="flex items-center justify-between">
              <span className="text-gray-400">시나리오</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selectedScenario.emoji}</span>
                <span className="text-white font-medium">{selectedScenario.title}</span>
              </div>
            </div>
          )}

          {/* Video Length */}
          {selectedTier && (
            <div className="flex items-center justify-between">
              <span className="text-gray-400">영상 길이</span>
              <span className="text-cyan-400 font-semibold">{selectedTier.duration}초</span>
            </div>
          )}

          {/* Estimated Time */}
          <div className="flex items-center justify-between">
            <span className="text-gray-400">예상 시간</span>
            <span className="text-purple-400 font-semibold">약 {selectedTier?.duration === 30 ? '5' : selectedTier?.duration === 15 ? '3' : selectedTier?.duration === 10 ? '2' : '1'}분</span>
          </div>
        </motion.div>

        {/* Fun Facts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-500 text-sm mb-2">💡 알고 계셨나요?</p>
          <motion.p
            key={progress}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-400 text-sm max-w-lg mx-auto"
          >
            {progress < 25 && "AI가 당신의 프롬프트를 분석해 감동적인 스토리를 구성하고 있어요"}
            {progress >= 25 && progress < 50 && "고품질 이미지를 생성 중이에요. 잠시만 기다려주세요!"}
            {progress >= 50 && progress < 75 && "이미지들을 연결해 멋진 비디오로 만들고 있어요"}
            {progress >= 75 && "거의 완성! 최종 마무리 작업 중입니다"}
          </motion.p>
        </motion.div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, Math.random() * -100 - 100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              className="absolute w-2 h-2 bg-cyan-400 rounded-full blur-sm"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
