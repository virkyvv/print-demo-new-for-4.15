/**
 * Light Sequence Puzzle - 夜巡
 * 玩法：按照正确的顺序点亮光源，揭示这幅杰作中的戏剧性明暗对比
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lightbulb, LightbulbOff } from 'lucide-react';

interface LightSequencePuzzleProps {
  onComplete: () => void;
}

const correctSequence = [1, 3, 5, 2, 7, 4, 6, 8]; // 正确的光源点亮顺序

export default function LightSequencePuzzle({ onComplete }: LightSequencePuzzleProps) {
  const [litLights, setLitLights] = useState<number[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [brightness, setBrightness] = useState(50);

  const handleLightClick = (lightId: number) => {
    if (litLights.includes(lightId)) return; // 已点亮的灯不能再点

    const expectedLight = correctSequence[currentStep];
    
    if (lightId === expectedLight) {
      // 正确的灯
      const newLitLights = [...litLights, lightId];
      setLitLights(newLitLights);
      setCurrentStep(currentStep + 1);
      
      const newProgress = ((currentStep + 1) / 8) * 100;
      setProgress(newProgress);

      if (newProgress >= 100) {
        setTimeout(onComplete, 1000);
      }
    } else {
      // 错误的灯，重置
      setLitLights([]);
      setCurrentStep(0);
      setProgress(0);
    }
  };

  const handleReset = () => {
    setLitLights([]);
    setCurrentStep(0);
    setProgress(0);
  };

  // 光源点位布局（模拟画作中的光源位置）
  const lightPositions = [
    { id: 1, x: 20, y: 30, label: '主光源' },
    { id: 2, x: 35, y: 45, label: '次光源' },
    { id: 3, x: 50, y: 25, label: '背景光' },
    { id: 4, x: 65, y: 50, label: '右侧光' },
    { id: 5, x: 30, y: 65, label: '前景光' },
    { id: 6, x: 75, y: 35, label: '边缘光' },
    { id: 7, x: 45, y: 55, label: '中心光' },
    { id: 8, x: 80, y: 60, label: '点缀光' },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {/* 标题 */}
      <div className="mb-6 text-center">
        <h3 className="text-lg font-serif text-ink mb-2">按顺序点亮光源</h3>
        <p className="text-xs text-ink/50 italic">找到正确的光源顺序，重现伦勃朗的明暗魔法</p>
      </div>

      {/* 光源网格 */}
      <div className="relative w-80 h-80 border border-ink/20 bg-neutral-900 rounded-sm mb-6">
        {lightPositions.map(light => {
          const isLit = litLights.includes(light.id);
          const isNext = !isLit && currentStep < 8 && correctSequence[currentStep] === light.id;
          
          return (
            <motion.button
              key={light.id}
              onClick={() => handleLightClick(light.id)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`
                absolute w-12 h-12 rounded-full flex items-center justify-center
                transition-all duration-300
                ${isLit 
                  ? 'bg-yellow-300 shadow-lg shadow-yellow-300/50' 
                  : 'bg-neutral-800 border border-neutral-700'}
                ${isNext && 'ring-2 ring-yellow-400/50'}
              `}
              style={{
                left: `${light.x}%`,
                top: `${light.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              disabled={isLit}
            >
              {isLit ? (
                <Lightbulb className="text-yellow-900" size={20} />
              ) : (
                <LightbulbOff className="text-neutral-500" size={20} />
              )}
            </motion.button>
          );
        })}
        
        {/* 进度显示 */}
        <div className="absolute bottom-2 left-2 right-2">
          <div className="flex justify-between text-[10px] text-white/40 mb-1">
            <span>光源点亮</span>
            <span>{litLights.length}/8</span>
          </div>
          <div className="w-full h-1 bg-neutral-800 rounded">
            <motion.div 
              className="h-full bg-yellow-400 rounded"
              animate={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* 亮度控制 */}
      <div className="w-full max-w-xs">
        <div className="flex justify-between text-[10px] text-ink/40 mb-2">
          <span>明暗对比度</span>
          <span>{brightness}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={brightness}
          onChange={(e) => setBrightness(Number(e.target.value))}
          className="w-full h-2 bg-ink/10 rounded-lg appearance-none cursor-pointer"
        />
      </div>

      {/* 重置按钮 */}
      {litLights.length > 0 && litLights.length < 8 && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={handleReset}
          className="mt-4 px-4 py-2 border border-ink/20 text-xs text-ink/60 hover:text-ink/80 hover:border-ink/40"
        >
          重新开始
        </motion.button>
      )}
    </div>
  );
}
