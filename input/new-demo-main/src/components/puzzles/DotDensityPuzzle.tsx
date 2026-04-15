/**
 * Dot Density Puzzle - 大碗岛的星期天下午
 * 玩法：调整各区域的色点密度，还原点彩派的艺术魔力
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Palette, Grid3X3 } from 'lucide-react';

interface DotDensityPuzzleProps {
  onComplete: () => void;
}

const regions = [
  { id: 'sky', name: '天空', color: '#87CEEB', targetDensity: 75 },
  { id: 'water', name: '水面', color: '#4A90E2', targetDensity: 85 },
  { id: 'grass', name: '草地', color: '#7CB342', targetDensity: 90 },
  { id: 'shadow', name: '阴影', color: '#4A4A4A', targetDensity: 70 },
];

export default function DotDensityPuzzle({ onComplete }: DotDensityPuzzleProps) {
  const [densities, setDensities] = useState({
    sky: 50,
    water: 50,
    grass: 50,
    shadow: 50,
  });
  const [selectedRegion, setSelectedRegion] = useState('sky');
  const [progress, setProgress] = useState(0);

  const handleDensityChange = (regionId: string, value: number) => {
    const newDensities = { ...densities, [regionId]: value };
    setDensities(newDensities);
    checkProgress(newDensities);
  };

  const checkProgress = (currentDensities: typeof densities) => {
    let totalMatch = 0;
    regions.forEach(region => {
      const diff = Math.abs(currentDensities[region.id as keyof typeof currentDensities] - region.targetDensity);
      const match = Math.max(0, 100 - diff);
      totalMatch += match;
    });
    const newProgress = totalMatch / regions.length;
    setProgress(newProgress);

    if (newProgress >= 95) { // 允许5%误差
      setTimeout(onComplete, 1000);
    }
  };

  const generateDotPattern = (density: number, color: string) => {
    const dotCount = Math.floor(density / 10);
    const dots = [];
    for (let i = 0; i < dotCount; i++) {
      dots.push(
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: '3px',
            height: '3px',
            backgroundColor: color,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      );
    }
    return dots;
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {/* 标题 */}
      <div className="mb-6 text-center">
        <h3 className="text-lg font-serif text-ink mb-2">调整色点密度</h3>
        <p className="text-xs text-ink/50 italic">为每个区域设置正确的色点密度，重现点彩派的光影魔法</p>
      </div>

      {/* 分区选择 */}
      <div className="flex gap-3 mb-6">
        {regions.map(region => (
          <motion.button
            key={region.id}
            onClick={() => setSelectedRegion(region.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`
              px-4 py-2 border text-xs font-serif transition-all
              ${selectedRegion === region.id 
                ? 'border-ink/40 bg-ink/10 text-ink' 
                : 'border-ink/20 text-ink/50 hover:border-ink/30'}
            `}
          >
            {region.name}
          </motion.button>
        ))}
      </div>

      {/* 点彩预览区 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {regions.map(region => (
          <div key={region.id} className="relative">
            <div className="text-[10px] text-ink/40 mb-1 flex items-center gap-1">
              <Grid3X3 size={10} />
              <span>{region.name}</span>
            </div>
            <div 
              className="w-32 h-24 border border-ink/20 bg-white relative overflow-hidden"
              style={{ backgroundColor: `${region.color}20` }}
            >
              {generateDotPattern(densities[region.id as keyof typeof densities], region.color)}
            </div>
            <div className="text-[10px] text-ink/30 mt-1 text-center">
              密度: {densities[region.id as keyof typeof densities]}%
            </div>
          </div>
        ))}
      </div>

      {/* 密度滑块 */}
      <div className="w-full max-w-xs">
        <div className="flex items-center gap-2 mb-2">
          <Palette size={14} className="text-ink/40" />
          <span className="text-xs text-ink/60">
            当前区域: {regions.find(r => r.id === selectedRegion)?.name}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={densities[selectedRegion as keyof typeof densities]}
          onChange={(e) => handleDensityChange(selectedRegion, Number(e.target.value))}
          className="w-full h-2 bg-ink/10 rounded-lg appearance-none cursor-pointer"
        />
      </div>

      {/* 总进度 */}
      <div className="w-full max-w-xs mt-6">
        <div className="flex justify-between text-[10px] text-ink/40 mb-2">
          <span>整体匹配度</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 bg-ink/10 rounded overflow-hidden">
          <motion.div 
            className="h-full bg-ink rounded"
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 提示 */}
      <div className="mt-4 text-[10px] text-ink/30 italic text-center max-w-xs">
        提示：观察修拉如何通过密集的色点创造光影效果
      </div>
    </div>
  );
}
