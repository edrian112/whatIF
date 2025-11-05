import { motion } from 'motion/react';
import { useStore } from '../store/useStore';
import { PRICING_TIERS } from '../constants';
import { ArrowLeft, Check, Crown, Zap } from 'lucide-react';

export default function VideoLengthSelector() {
  const { setTier, setScreen, startGeneration } = useStore();

  const handleTierSelect = (tier: typeof PRICING_TIERS[0]) => {
    setTier(tier);
    startGeneration();

    // Demo: Simulate video generation (replace with actual API call later)
    setTimeout(() => {
      useStore.getState().setVideoUrl('/demo.mp4');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto py-12">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setScreen('prompt')}
          className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>프롬프트 수정</span>
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            영상 길이를 선택하세요
          </h2>
          <p className="text-xl text-gray-400">
            더 긴 영상으로 자세한 스토리를 경험하세요
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_TIERS.map((tier, index) => {
            const isFree = tier.id === 'free';
            const isPremium = tier.id === 'premium';
            const isPopular = tier.id === 'standard';

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <div className="bg-gradient-to-r from-cyan-500 to-purple-600 px-4 py-1 rounded-full text-white text-sm font-semibold flex items-center gap-1">
                      <Zap className="w-4 h-4" />
                      인기
                    </div>
                  </div>
                )}

                <motion.button
                  onClick={() => handleTierSelect(tier)}
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`
                    group relative w-full h-full bg-white/5 backdrop-blur-sm rounded-2xl p-8
                    border-2 transition-all duration-300 text-left
                    ${isPopular
                      ? 'border-cyan-500 shadow-lg shadow-cyan-500/20'
                      : 'border-white/10 hover:border-purple-500/50'
                    }
                    ${isPremium && 'bg-gradient-to-br from-purple-500/10 to-pink-500/10'}
                  `}
                >
                  {/* Crown Icon for Premium */}
                  {isPremium && (
                    <div className="absolute top-4 right-4">
                      <Crown className="w-6 h-6 text-yellow-400" />
                    </div>
                  )}

                  {/* Tier Name */}
                  <div className="mb-4">
                    <h3 className={`text-2xl font-bold mb-2 ${isPremium ? 'text-yellow-400' : 'text-white'}`}>
                      {tier.name}
                    </h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-cyan-400">
                        {tier.price === 0 ? '무료' : `${tier.price.toLocaleString()}원`}
                      </span>
                      {tier.price > 0 && (
                        <span className="text-sm text-gray-500">/회</span>
                      )}
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="mb-6 py-3 px-4 bg-white/5 rounded-lg">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white mb-1">
                        {tier.duration}초
                      </div>
                      <div className="text-xs text-gray-400">영상 길이</div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {tier.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Select Button */}
                  <div className={`
                    py-3 px-6 rounded-xl font-semibold text-center transition-all
                    ${isFree
                      ? 'bg-gray-700 text-white group-hover:bg-gray-600'
                      : isPremium
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white group-hover:shadow-lg group-hover:shadow-yellow-500/50'
                        : 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white group-hover:shadow-lg group-hover:shadow-cyan-500/50'
                    }
                  `}>
                    {isFree ? '무료 체험' : '선택하기'}
                  </div>

                  {/* Glow Effect */}
                  {(isPopular || isPremium) && (
                    <motion.div
                      className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                        isPremium ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20' : 'bg-gradient-to-br from-cyan-500/20 to-purple-600/20'
                      }`}
                      animate={{
                        scale: [1, 1.02, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                  )}
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 space-y-4"
        >
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-6 max-w-3xl mx-auto">
            <h4 className="text-purple-400 font-semibold mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              생성 시간 안내
            </h4>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>• <span className="text-white font-medium">5초 영상</span>: 약 1분 소요</li>
              <li>• <span className="text-white font-medium">10-15초 영상</span>: 약 2-3분 소요</li>
              <li>• <span className="text-white font-medium">30초 영상</span>: 약 5분 소요 (최우선 생성)</li>
              <li className="text-purple-300">• AI가 스토리를 분석하고 고품질 영상을 생성하는데 시간이 필요합니다</li>
            </ul>
          </div>

          <div className="text-center text-gray-500 text-sm">
            <p>결제 기능은 준비 중입니다. 현재는 무료로 모든 길이를 체험하실 수 있습니다.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
