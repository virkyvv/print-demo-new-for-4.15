import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera as CameraIcon, Video, X, MessageCircle, Send, Mic, ArrowLeft, RefreshCw, Image as ImageIcon, ChevronLeft } from 'lucide-react';
import { CapturedItem } from '../types';

interface CameraProps {
  onBack: () => void;
  onCapture: (item: CapturedItem) => void;
}

type CameraState = 'selection' | 'photo' | 'video';

export default function Camera({ onBack, onCapture }: CameraProps) {
  const [state, setState] = useState<CameraState>('selection');
  const [isCapturing, setIsCapturing] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleCapture = () => {
    setIsCapturing(true);
    setTimeout(() => {
      setIsCapturing(false);
      setCapturedImage(`https://picsum.photos/seed/${Math.random()}/960/640`);
      setShowBubble(true);
    }, 500);
  };

  const handleBubbleClick = () => {
    setShowBubble(false);
    setShowChat(true);
  };

  const handleAddToMuseum = () => {
    if (capturedImage) {
      onCapture({
        id: Date.now().toString(),
        type: 'plant',
        name: 'Wild Peach Blossom',
        image: capturedImage,
        timestamp: Date.now(),
      });
      onBack();
    }
  };

  return (
    <div className="w-full h-full bg-black relative overflow-hidden">
      <AnimatePresence mode="wait">
        {state === 'selection' && (
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full flex items-center justify-center gap-8 p-12 bg-neutral-950"
          >
            <button 
              onClick={onBack}
              className="absolute top-8 left-8 p-2 text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <SelectionBlock 
              icon={<CameraIcon className="w-12 h-12" />}
              label="拍照"
              onClick={() => setState('photo')}
            />
            <SelectionBlock 
              icon={<Video className="w-12 h-12" />}
              label="视频通话"
              onClick={() => setState('video')}
            />
          </motion.div>
        )}

        {state === 'photo' && (
          <motion.div
            key="photo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full relative"
          >
            {/* Viewfinder */}
            <img 
              src={capturedImage || "https://picsum.photos/seed/sydney/960/640"} 
              className="w-full h-full object-cover"
              alt="Camera Feed"
              referrerPolicy="no-referrer"
            />

            {/* UI Overlays */}
            <div className="absolute inset-0 flex flex-col justify-between p-8 pointer-events-none">
              <div className="flex justify-between items-start">
                <button 
                  onClick={() => setState('selection')}
                  className="p-3 bg-black/20 backdrop-blur-md rounded-full text-white pointer-events-auto hover:bg-black/40 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button className="p-3 bg-black/20 backdrop-blur-md rounded-full text-white pointer-events-auto hover:bg-black/40 transition-colors">
                  <RefreshCw className="w-6 h-6" />
                </button>
              </div>

              <div className="flex justify-end items-end">
                <button className="p-3 bg-black/20 backdrop-blur-md rounded-full text-white pointer-events-auto hover:bg-black/40 transition-colors">
                  <ImageIcon className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Right Side Capture Button */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleCapture}
                className="w-20 h-20 rounded-full bg-[#FFD12E] border-[6px] border-white shadow-[0_0_0_2px_rgba(0,0,0,0.8)] relative flex items-center justify-center"
              >
                <div className="absolute inset-0 rounded-full border-2 border-black/10" />
              </motion.button>
            </div>

            {/* Flash Effect */}
            <AnimatePresence>
              {isCapturing && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white z-50 pointer-events-none"
                />
              )}
            </AnimatePresence>

            {/* Question Bubble */}
            <AnimatePresence>
              {showBubble && (
                <motion.button
                  initial={{ scale: 0, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0, opacity: 0 }}
                  onClick={handleBubbleClick}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-4 rounded-full flex items-center gap-3 group hover:bg-white/20 transition-all pointer-events-auto"
                >
                  <MessageCircle className="w-5 h-5 text-blue-400" />
                  <span className="text-white font-medium">这是什么？</span>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white/10 backdrop-blur-md border-r border-b border-white/20 rotate-45" />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Chat Overlay */}
            <AnimatePresence>
              {showChat && (
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  className="absolute inset-y-0 right-0 w-96 bg-neutral-950/90 backdrop-blur-xl border-l border-neutral-800 p-6 flex flex-col z-50"
                >
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-lg font-bold text-white">AI Assistant</h3>
                    <button onClick={() => setShowChat(false)} className="p-2 hover:bg-neutral-800 rounded-full">
                      <X className="w-5 h-5 text-neutral-400" />
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto space-y-4 mb-6">
                    <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-2xl rounded-tl-none">
                      <p className="text-sm text-neutral-200 leading-relaxed">
                        这是一座著名的建筑。它有着独特的贝壳状设计，坐落在海边。
                      </p>
                    </div>
                  </div>
                  <div className="mt-auto space-y-4">
                    <button 
                      onClick={handleAddToMuseum}
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-colors"
                    >
                      存入博物馆
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {state === 'video' && (
          <motion.div
            key="video"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full bg-neutral-900 flex flex-col"
          >
            <div className="flex-1 relative">
              <img src="https://picsum.photos/seed/video/960/640" className="w-full h-full object-cover opacity-50" alt="Video Feed" referrerPolicy="no-referrer" />
              <div className="scanline" />
              <button 
                onClick={() => setState('selection')}
                className="absolute top-8 left-8 p-3 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center animate-pulse">
                  <Mic className="w-8 h-8 text-white" />
                </div>
                <div className="text-white font-mono text-sm tracking-widest bg-black/40 px-4 py-2 rounded-full backdrop-blur-sm">
                  AI 正在倾听...
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SelectionBlock({ icon, label, onClick }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="w-80 h-80 bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700 rounded-[40px] flex flex-col items-center justify-center gap-6 transition-colors"
    >
      <div className="text-neutral-400">
        {icon}
      </div>
      <span className="text-2xl font-bold text-white">{label}</span>
    </motion.button>
  );
}
