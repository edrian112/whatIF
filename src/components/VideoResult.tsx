import { motion } from 'motion/react';
import { useStore } from '../store/useStore';
import { Download, Share2, RefreshCw, Home } from 'lucide-react';
import { useState } from 'react';

export default function VideoResult() {
  const { videoUrl, selectedScenario, selectedTier, reset } = useStore();
  const [isPlaying, setIsPlaying] = useState(false);

  const handleDownload = () => {
    // TODO: Implement download functionality
    alert('다운로드 기능은 준비 중입니다!');
  };

  const handleShare = () => {
    // TODO: Implement share functionality
    if (navigator.share) {
      navigator.share({
        title: 'WhatIF - 나의 다른 미래',
        text: '내가 만든 다른 미래를 확인해보세요!',
        url: window.location.href,
      });
    } else {
      alert('공유 기능은 준비 중입니다!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-5xl mx-auto py-12">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="inline-block mb-4"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full flex items-center justify-center">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              >
                ✨
              </motion.div>
            </div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            완성되었습니다!
          </h2>
          <p className="text-xl text-gray-300">
            당신의 다른 미래를 만나보세요
          </p>
        </motion.div>

        {/* Video Player */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/20 bg-black mb-8"
        >
          {videoUrl ? (
            <video
              src={videoUrl}
              controls
              autoPlay
              loop
              className="w-full aspect-video"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
          ) : (
            <div className="w-full aspect-video flex items-center justify-center bg-gray-900">
              <p className="text-gray-500">영상을 불러올 수 없습니다</p>
            </div>
          )}

          {/* Play Overlay */}
          {!isPlaying && videoUrl && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/30 flex items-center justify-center pointer-events-none"
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
                className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center"
              >
                <div className="w-0 h-0 border-l-[20px] border-l-gray-900 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-1" />
              </motion.div>
            </motion.div>
          )}
        </motion.div>

        {/* Video Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Scenario */}
            {selectedScenario && (
              <div className="text-center">
                <div className="text-3xl mb-2">{selectedScenario.emoji}</div>
                <div className="text-sm text-gray-400 mb-1">시나리오</div>
                <div className="text-white font-medium">{selectedScenario.title}</div>
              </div>
            )}

            {/* Duration */}
            {selectedTier && (
              <div className="text-center">
                <div className="text-3xl mb-2">⏱️</div>
                <div className="text-sm text-gray-400 mb-1">영상 길이</div>
                <div className="text-cyan-400 font-semibold">{selectedTier.duration}초</div>
              </div>
            )}

            {/* Quality */}
            <div className="text-center">
              <div className="text-3xl mb-2">🎬</div>
              <div className="text-sm text-gray-400 mb-1">품질</div>
              <div className="text-purple-400 font-semibold">
                {selectedTier?.id === 'premium' ? 'Full HD' : selectedTier?.id === 'free' ? '기본' : 'HD'}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {/* Download */}
          <button
            onClick={handleDownload}
            className="flex flex-col items-center gap-2 p-6 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 hover:border-cyan-500/50 transition-all group"
          >
            <Download className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="text-sm text-gray-300 group-hover:text-white transition-colors">다운로드</span>
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            className="flex flex-col items-center gap-2 p-6 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 hover:border-purple-500/50 transition-all group"
          >
            <Share2 className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform" />
            <span className="text-sm text-gray-300 group-hover:text-white transition-colors">공유하기</span>
          </button>

          {/* Create Again */}
          <button
            onClick={reset}
            className="flex flex-col items-center gap-2 p-6 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 hover:border-green-500/50 transition-all group"
          >
            <RefreshCw className="w-6 h-6 text-green-400 group-hover:scale-110 group-hover:rotate-180 transition-all duration-300" />
            <span className="text-sm text-gray-300 group-hover:text-white transition-colors">다시 만들기</span>
          </button>

          {/* Home */}
          <button
            onClick={reset}
            className="flex flex-col items-center gap-2 p-6 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 hover:border-yellow-500/50 transition-all group"
          >
            <Home className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform" />
            <span className="text-sm text-gray-300 group-hover:text-white transition-colors">처음으로</span>
          </button>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-r from-cyan-500/10 to-purple-600/10 border border-cyan-500/30 rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-3">
            마음에 드시나요?
          </h3>
          <p className="text-gray-300 mb-6">
            지금 바로 행동을 시작하고, 진짜 당신의 미래를 만들어보세요!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={reset}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-105"
            >
              다른 시나리오 만들기
            </button>
            <button
              onClick={reset}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl text-white font-semibold border border-white/20 transition-all hover:scale-105"
            >
              더 긴 영상으로 다시 만들기
            </button>
          </div>
        </motion.div>

        {/* Floating Confetti */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * window.innerWidth,
                y: -20,
                rotate: Math.random() * 360,
              }}
              animate={{
                y: window.innerHeight + 20,
                rotate: Math.random() * 720,
              }}
              transition={{
                duration: Math.random() * 3 + 3,
                delay: Math.random() * 2,
                ease: 'linear',
              }}
              className={`absolute w-3 h-3 rounded-full ${
                i % 3 === 0 ? 'bg-cyan-400' : i % 3 === 1 ? 'bg-purple-400' : 'bg-pink-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
