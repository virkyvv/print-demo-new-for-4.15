/**
 * Brush Trace Puzzle - 星月夜
 * 玩法：沿梵高的笔触轨迹绘制，重现星夜的漩涡与流动
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Paintbrush, RotateCcw } from 'lucide-react';

interface BrushTracePuzzleProps {
  onComplete: () => void;
  onProgressChange: (progress: number) => void;
  paintingUrl: string;
}

export default function BrushTracePuzzle({ onComplete, onProgressChange, paintingUrl }: BrushTracePuzzleProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentRegion, setCurrentRegion] = useState(0);
  const [localProgress, setLocalProgress] = useState(0);
  const [brushColor, setBrushColor] = useState('#1E40AF'); // 深蓝色

  // 定义3个关键区域的中心点和范围
  const regions = [
    {
      name: '天空漩涡',
      color: '#1E40AF',
      centerX: 160,
      centerY: 120,
      radius: 80,
      targetProgress: 33.3
    },
    {
      name: '星星光晕',
      color: '#FDE047',
      centerX: 80,
      centerY: 80,
      radius: 40,
      targetProgress: 66.6
    },
    {
      name: '月亮轮廓',
      color: '#FBBF24',
      centerX: 240,
      centerY: 60,
      radius: 35,
      targetProgress: 100
    },
  ];

  const [regionProgress, setRegionProgress] = useState<{ [key: number]: number }>({
    0: 0,
    1: 0,
    2: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置画布背景
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制目标区域提示（虚线圆圈）
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);

    regions.forEach((region, index) => {
      ctx.beginPath();
      ctx.arc(region.centerX, region.centerY, region.radius, 0, Math.PI * 2);
      ctx.stroke();

      // 绘制区域名称
      ctx.fillStyle = index === currentRegion ? region.color : 'rgba(255, 255, 255, 0.3)';
      ctx.font = '10px serif';
      ctx.textAlign = 'center';
      ctx.fillText(region.name, region.centerX, region.centerY + region.radius + 15);
    });

    ctx.setLineDash([]);
  }, [currentRegion]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.beginPath();
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 检查绘制点是否在当前选择的目标区域内
    const currentRegionData = regions[currentRegion];
    const dx = x - currentRegionData.centerX;
    const dy = y - currentRegionData.centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const isInTargetArea = distance <= currentRegionData.radius;

    // 根据位置调整颜色和效果
    ctx.lineWidth = isInTargetArea ? 6 : 4;
    ctx.lineCap = 'round';
    ctx.strokeStyle = isInTargetArea ? brushColor : '#475569'; // 错误区域用灰色
    ctx.shadowColor = isInTargetArea ? brushColor : 'transparent';
    ctx.shadowBlur = isInTargetArea ? 8 : 0;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);

    // 更新区域进度
    setRegionProgress(prev => {
      const newProgress = { ...prev };

      if (isInTargetArea) {
        // 正确绘制：增加进度
        newProgress[currentRegion] = Math.min(
          prev[currentRegion] + 0.5,
          currentRegionData.targetProgress
        );
      } else {
        // 错误绘制：减少进度（最多回退到0）
        newProgress[currentRegion] = Math.max(prev[currentRegion] - 0.3, 0);
      }

      // 计算总进度
      const totalProgress = Object.values(newProgress).reduce((acc, val) => acc + val, 0);

      // 限制最大进度为 100
      const clampedProgress = Math.min(totalProgress, 100);
      setLocalProgress(clampedProgress);
      onProgressChange(clampedProgress);

      // 检查是否完成
      if (clampedProgress >= 100) {
        setTimeout(onComplete, 1000);
      }

      return newProgress;
    });
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setRegionProgress({ 0: 0, 1: 0, 2: 0 });
    setLocalProgress(0);
    onProgressChange(0);

    // 重绘目标区域提示
    setTimeout(() => {
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 5]);

          regions.forEach((region, index) => {
            ctx.beginPath();
            ctx.arc(region.centerX, region.centerY, region.radius, 0, Math.PI * 2);
            ctx.stroke();
          });

          ctx.setLineDash([]);
        }
      }
    }, 100);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {/* 标题 */}
      <div className="mb-4 text-center">
        <h3 className="text-lg font-serif text-ink mb-2">重现笔触轨迹</h3>
        <p className="text-xs text-ink/50 italic">在虚线圆圈内绘制，恢复星夜的原色</p>
      </div>

      {/* 区域选择 */}
      <div className="flex gap-2 mb-4">
        {regions.map((region, index) => (
          <motion.button
            key={index}
            onClick={() => {
              setCurrentRegion(index);
              setBrushColor(region.color);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`
              px-3 py-1 border text-[10px] font-serif transition-all flex items-center gap-1
              ${currentRegion === index
                ? 'border-ink/40 bg-ink/10 text-ink'
                : 'border-ink/20 text-ink/50 hover:border-ink/30'}
            `}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: region.color }}
            />
            {region.name}
            {regionProgress[index] >= region.targetProgress && (
              <span className="text-[8px] ml-1 text-green-600">✓</span>
            )}
          </motion.button>
        ))}
      </div>

      {/* 绘制画布 */}
      <div className="relative mb-4">
        <canvas
          ref={canvasRef}
          width={320}
          height={240}
          onMouseDown={startDrawing}
          onMouseUp={stopDrawing}
          onMouseMove={draw}
          onMouseLeave={stopDrawing}
          className="border border-ink/20 cursor-crosshair bg-slate-900 rounded-sm"
        />
        <div className="absolute top-2 right-2 flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={clearCanvas}
            className="p-1 bg-white/10 rounded hover:bg-white/20 transition-colors"
          >
            <RotateCcw size={14} className="text-white/60" />
          </motion.button>
        </div>
      </div>

      {/* 进度指示 */}
      <div className="w-full max-w-xs text-center">
        <div className="flex items-center justify-center text-[10px] text-ink/40 mb-2 gap-2">
          <Paintbrush size={10} />
          <span>总进度：{Math.round(localProgress)}%</span>
        </div>
        <div className="w-full h-1 bg-ink/10 rounded overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 via-yellow-400 to-amber-500 rounded"
            animate={{ width: `${localProgress}%` }}
          />
        </div>
      </div>

      {/* 提示 */}
      <div className="mt-4 text-[10px] text-ink/30 italic text-center max-w-xs">
        💡 在虚线圆圈内绘制彩色笔触会增加进度
        <br />
        ❌ 在圆圈外绘制灰色笔触会减少进度
        <br />
        🎨 观察左侧原画，色彩会随着进度逐渐恢复
      </div>
    </div>
  );
}
