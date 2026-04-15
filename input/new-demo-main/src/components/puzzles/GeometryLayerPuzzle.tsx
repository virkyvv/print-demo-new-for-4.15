/**
 * Geometry Layer Puzzle - 构成八号
 * 玩法：旋转几何碎片，调整层级关系，重构抽象艺术的秩序
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCw, Layers, Move } from 'lucide-react';

interface GeometryLayerPuzzleProps {
  onComplete: () => void;
}

const fragments = [
  { id: 1, shape: 'circle', color: '#3B82F6', targetRotation: 0, targetLayer: 3 },
  { id: 2, shape: 'triangle', color: '#EF4444', targetRotation: 90, targetLayer: 1 },
  { id: 3, shape: 'square', color: '#10B981', targetRotation: 180, targetLayer: 2 },
  { id: 4, shape: 'circle', color: '#F59E0B', targetRotation: 270, targetLayer: 4 },
  { id: 5, shape: 'triangle', color: '#8B5CF6', targetRotation: 45, targetLayer: 5 },
];

export default function GeometryLayerPuzzle({ onComplete }: GeometryLayerPuzzleProps) {
  const [fragmentStates, setFragmentStates] = useState(
    fragments.map(f => ({
      id: f.id,
      rotation: Math.floor(Math.random() * 4) * 90,
      layer: Math.floor(Math.random() * 5) + 1,
    }))
  );
  const [selectedFragment, setSelectedFragment] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  const handleFragmentSelect = (id: number) => {
    setSelectedFragment(selectedFragment === id ? null : id);
  };

  const handleRotation = (id: number, direction: 'cw' | 'ccw') => {
    const newStates = fragmentStates.map(state => {
      if (state.id === id) {
        const delta = direction === 'cw' ? 90 : -90;
        return { ...state, rotation: (state.rotation + delta + 360) % 360 };
      }
      return state;
    });
    setFragmentStates(newStates);
    checkProgress(newStates);
  };

  const handleLayerChange = (id: number, newLayer: number) => {
    const newStates = fragmentStates.map(state => {
      if (state.id === id) {
        return { ...state, layer: newLayer };
      }
      return state;
    });
    setFragmentStates(newStates);
    checkProgress(newStates);
  };

  const checkProgress = (states: typeof fragmentStates) => {
    let totalMatch = 0;
    states.forEach(state => {
      const target = fragments.find(f => f.id === state.id);
      if (target) {
        const rotationMatch = state.rotation === target.targetRotation ? 50 : 0;
        const layerMatch = state.layer === target.targetLayer ? 50 : 0;
        totalMatch += (rotationMatch + layerMatch) / 100;
      }
    });
    const newProgress = (totalMatch / fragments.length) * 100;
    setProgress(newProgress);

    if (newProgress >= 100) {
      setTimeout(onComplete, 1000);
    }
  };

  const renderShape = (shape: string, color: string) => {
    switch (shape) {
      case 'circle':
        return <div className="w-12 h-12 rounded-full" style={{ backgroundColor: color }} />;
      case 'triangle':
        return (
          <div 
            className="w-0 h-0 border-l-[24px] border-r-[24px] border-b-[42px] border-l-transparent border-r-transparent"
            style={{ borderBottomColor: color }}
          />
        );
      case 'square':
        return <div className="w-12 h-12" style={{ backgroundColor: color }} />;
      default:
        return null;
    }
  };

  const sortedFragments = [...fragmentStates].sort((a, b) => a.layer - b.layer);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {/* 标题 */}
      <div className="mb-4 text-center">
        <h3 className="text-lg font-serif text-ink mb-2">重构几何秩序</h3>
        <p className="text-xs text-ink/50 italic">旋转碎片并调整层级，恢复抽象艺术的平衡</p>
      </div>

      {/* 几何预览区 */}
      <div className="relative w-64 h-64 border border-ink/20 bg-white/10 mb-4 overflow-hidden">
        {sortedFragments.map((state) => {
          const fragment = fragments.find(f => f.id === state.id);
          if (!fragment) return null;

          return (
            <motion.div
              key={state.id}
              onClick={() => handleFragmentSelect(state.id)}
              className={`
                absolute cursor-pointer transition-all
                ${selectedFragment === state.id ? 'ring-2 ring-ink/40' : ''}
              `}
              style={{
                left: `${(state.id - 1) * 18 + 10}%`,
                top: `${(state.id - 1) * 15 + 10}%`,
                transform: `rotate(${state.rotation}deg)`,
                zIndex: state.layer * 10,
              }}
              whileHover={{ scale: 1.1 }}
            >
              {renderShape(fragment.shape, fragment.color)}
            </motion.div>
          );
        })}
      </div>

      {/* 控制面板 */}
      {selectedFragment && (
        <div className="w-full max-w-xs space-y-3">
          {/* 旋转控制 */}
          <div>
            <div className="flex items-center gap-2 text-[10px] text-ink/40 mb-2">
              <RotateCw size={10} />
              <span>旋转控制</span>
            </div>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => handleRotation(selectedFragment, 'ccw')}
                className="flex-1 px-3 py-2 border border-ink/20 text-xs hover:border-ink/40"
              >
                ↶ 逆时针
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => handleRotation(selectedFragment, 'cw')}
                className="flex-1 px-3 py-2 border border-ink/20 text-xs hover:border-ink/40"
              >
                ↷ 顺时针
              </motion.button>
            </div>
          </div>

          {/* 层级控制 */}
          <div>
            <div className="flex items-center gap-2 text-[10px] text-ink/40 mb-2">
              <Layers size={10} />
              <span>层级调整 (当前: {fragmentStates.find(s => s.id === selectedFragment)?.layer})</span>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(layer => (
                <motion.button
                  key={layer}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => handleLayerChange(selectedFragment, layer)}
                  className={`
                    flex-1 px-2 py-1 border text-[10px]
                    ${fragmentStates.find(s => s.id === selectedFragment)?.layer === layer
                      ? 'border-ink/40 bg-ink/10 text-ink'
                      : 'border-ink/20 text-ink/40 hover:border-ink/30'}
                  `}
                >
                  {layer}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 总进度 */}
      <div className="w-full max-w-xs mt-4">
        <div className="flex justify-between text-[10px] text-ink/40 mb-2">
          <span className="flex items-center gap-1">
            <Move size={10} />
            匹配度
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-1 bg-ink/10 rounded overflow-hidden">
          <motion.div 
            className="h-full bg-ink rounded"
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
