import { motion } from 'motion/react';
import { useStore } from '../store/useStore';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

export default function PromptInput() {
  const { selectedScenario, prompt, setPrompt, setScreen } = useStore();
  const [charCount, setCharCount] = useState(prompt.length);
  const maxChars = 200;
  const minChars = 10;

  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length <= maxChars) {
      setPrompt(value);
      setCharCount(value.length);
    }
  };

  const handleNext = () => {
    if (charCount >= minChars) {
      setScreen('length');
    }
  };

  const isValid = charCount >= minChars;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-3xl mx-auto py-12">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setScreen('scenario')}
          className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>시나리오 다시 선택</span>
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          {/* Selected Scenario Badge */}
          {selectedScenario && (
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-6">
              <span className="text-3xl">{selectedScenario.emoji}</span>
              <span className="text-lg font-semibold text-white">
                {selectedScenario.title}
              </span>
            </div>
          )}

          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            어떤 선택을 바꾸고 싶으신가요?
          </h2>
          <p className="text-xl text-gray-400">
            자유롭게 수정하거나 새로 작성해주세요
          </p>
        </motion.div>

        {/* Prompt Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <textarea
            value={prompt}
            onChange={handlePromptChange}
            placeholder={selectedScenario?.template || "예: 매일 30분씩 운동을 시작했더라면..."}
            className="w-full h-48 bg-white/5 backdrop-blur-sm border-2 border-white/10 focus:border-cyan-500 rounded-2xl p-6 text-white text-lg resize-none outline-none transition-colors placeholder:text-gray-600"
            autoFocus
          />

          {/* Character Count */}
          <div className="absolute bottom-4 right-4 text-sm">
            <span className={charCount >= minChars ? 'text-cyan-400' : 'text-gray-500'}>
              {charCount}
            </span>
            <span className="text-gray-600"> / {maxChars}</span>
          </div>

          {/* Sparkle Icon */}
          <Sparkles className="absolute top-6 right-6 w-6 h-6 text-purple-400 opacity-50" />
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 space-y-3"
        >
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4">
            <h4 className="text-cyan-400 font-semibold mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              작성 팁
            </h4>
            <ul className="text-sm text-gray-400 space-y-1 ml-6">
              <li>• 구체적인 행동을 포함해주세요 (예: "매일 30분", "1년간")</li>
              <li>• 과거형으로 작성해주세요 (예: "~했더라면", "~했다면")</li>
              <li>• 너무 긴 내용보다는 핵심만 간단하게 작성해주세요</li>
            </ul>
          </div>

          {/* Example Prompts */}
          {selectedScenario && selectedScenario.id !== 'custom' && (
            <div className="flex flex-wrap gap-2">
              <span className="text-gray-500 text-sm">예시:</span>
              <button
                onClick={() => setPrompt(selectedScenario.template)}
                className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-gray-400 hover:text-white transition-colors"
              >
                기본 템플릿
              </button>
            </div>
          )}
        </motion.div>

        {/* Next Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <button
            onClick={handleNext}
            disabled={!isValid}
            className={`
              group relative px-12 py-6 rounded-2xl text-xl font-semibold shadow-2xl
              transition-all duration-300 flex items-center gap-3
              ${isValid
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:scale-105 hover:shadow-cyan-500/50'
                : 'bg-gray-800 text-gray-600 cursor-not-allowed'
              }
            `}
          >
            <span>다음</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {!isValid && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-500 text-sm mt-4"
          >
            최소 {minChars}자 이상 입력해주세요
          </motion.p>
        )}
      </div>
    </div>
  );
}
