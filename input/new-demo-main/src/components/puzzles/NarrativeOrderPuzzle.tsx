import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';

import piece1 from '../../artExperience/assets/images/guernica-slices/画-1.png';
import piece2 from '../../artExperience/assets/images/guernica-slices/画-2.png';
import piece3 from '../../artExperience/assets/images/guernica-slices/画-3.png';
import piece4 from '../../artExperience/assets/images/guernica-slices/画-4.png';
import piece5 from '../../artExperience/assets/images/guernica-slices/画-5.png';
import piece6 from '../../artExperience/assets/images/guernica-slices/画-6.png';
import piece7 from '../../artExperience/assets/images/guernica-slices/画-7.png';
import piece8 from '../../artExperience/assets/images/guernica-slices/画-8.png';
import solved1 from '../../artExperience/assets/images/guernica-slices/原画-1.png';
import solved2 from '../../artExperience/assets/images/guernica-slices/原画-2.png';
import solved3 from '../../artExperience/assets/images/guernica-slices/原画-3.png';
import solved4 from '../../artExperience/assets/images/guernica-slices/原画-4.png';
import solved5 from '../../artExperience/assets/images/guernica-slices/原画-5.png';
import solved6 from '../../artExperience/assets/images/guernica-slices/原画-6.png';
import solved7 from '../../artExperience/assets/images/guernica-slices/原画-7.png';
import solved8 from '../../artExperience/assets/images/guernica-slices/原画-8.png';
import guernicaPreview from '../../artExperience/assets/images/guernica-slices/示意图.png';

interface NarrativeOrderPuzzleProps {
  onComplete: () => void;
}

const TILE_COUNT = 8;
const TILE_GAP = 16;
const TILE_ASPECT_RATIO = 216 / 640;

const pieceImages: Record<number, string> = {
  1: piece1,
  2: piece2,
  3: piece3,
  4: piece4,
  5: piece5,
  6: piece6,
  7: piece7,
  8: piece8,
};

const solvedImages: Record<number, string> = {
  1: solved1,
  2: solved2,
  3: solved3,
  4: solved4,
  5: solved5,
  6: solved6,
  7: solved7,
  8: solved8,
};

const shuffleArray = (source: number[]) => {
  const arr = [...source];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  // Avoid trivial solved start state.
  if (arr.every((value, index) => value === index + 1)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }

  return arr;
};

const buildSegments = (locks: boolean[]) => {
  const segments: Array<{ locked: boolean; indices: number[] }> = [];
  let start = -1;

  for (let i = 0; i < locks.length; i += 1) {
    if (locks[i] && start === -1) {
      start = i;
    }

    if ((!locks[i] || i === locks.length - 1) && start !== -1) {
      const end = locks[i] ? i : i - 1;

      if (start > 0) {
        const previous = start - 1;
        const previousSegment = segments[segments.length - 1];
        if (!previousSegment || previousSegment.indices[previousSegment.indices.length - 1] !== previous) {
          segments.push({ locked: false, indices: [previous] });
        }
      }

      segments.push({
        locked: true,
        indices: Array.from({ length: end - start + 1 }, (_, idx) => start + idx),
      });

      start = -1;
    }

    if (!locks[i] && (i === 0 || locks[i - 1])) {
      segments.push({ locked: false, indices: [i] });
    } else if (!locks[i] && i > 0 && !locks[i - 1]) {
      const last = segments[segments.length - 1];
      if (last && !last.locked) {
        last.indices.push(i);
      }
    }
  }

  return segments;
};

export default function NarrativeOrderPuzzle({ onComplete }: NarrativeOrderPuzzleProps) {
  const [tiles, setTiles] = useState<number[]>(() => shuffleArray(Array.from({ length: TILE_COUNT }, (_, i) => i + 1)));
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const railRef = useRef<HTMLDivElement | null>(null);

  const lockStates = useMemo(
    () => tiles.map((tileId, index) => tileId === index + 1),
    [tiles],
  );

  const allSolved = useMemo(
    () => lockStates.every(Boolean),
    [lockStates],
  );

  const segments = useMemo(
    () => buildSegments(lockStates),
    [lockStates],
  );

  const renderTile = (index: number) => {
    const tileId = tiles[index];
    const isLocked = lockStates[index];
    const isSelected = selectedIndex === index;
    const imageSrc = isLocked ? solvedImages[index + 1] : pieceImages[tileId];

    return (
      <motion.button
        key={`tile-${tileId}-${index}`}
        layout
        onClick={() => handleTileClick(index)}
        disabled={isLocked || allSolved}
        className="relative h-full shrink-0 overflow-visible bg-transparent border-none p-0"
        style={{ cursor: isLocked ? 'default' : 'pointer', aspectRatio: TILE_ASPECT_RATIO }}
        transition={{ layout: { duration: 0.28, ease: 'easeInOut' } }}
        whileHover={isLocked ? undefined : { y: -4 }}
        whileTap={isLocked ? undefined : { scale: 0.99 }}
      >
        {isSelected && (
          <motion.div
            initial={{ opacity: 0.55, scale: 0.98 }}
            animate={{ opacity: [0.52, 0.9, 0.58], scale: [1, 1.01, 1] }}
            transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-1 rounded-md pointer-events-none"
            style={{
              boxShadow: '0 0 16px rgba(255, 208, 118, 0.8), 0 0 34px rgba(255, 186, 77, 0.52)',
              border: '1px solid rgba(255, 214, 141, 0.88)',
            }}
          />
        )}

        <img
          src={imageSrc}
          alt={`拼图${index + 1}`}
          className="relative z-10 h-full w-full object-contain"
          draggable={false}
        />
      </motion.button>
    );
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (!railRef.current) {
      return;
    }

    event.preventDefault();
    railRef.current.scrollLeft += event.deltaY + event.deltaX;
  };

  const handleTileClick = (index: number) => {
    if (lockStates[index]) {
      return;
    }

    if (selectedIndex === null) {
      setSelectedIndex(index);
      return;
    }

    if (selectedIndex === index) {
      setSelectedIndex(null);
      return;
    }

    if (lockStates[selectedIndex]) {
      setSelectedIndex(null);
      return;
    }

    setTiles((prev) => {
      const next = [...prev];
      [next[selectedIndex], next[index]] = [next[index], next[selectedIndex]];
      if (next.every((tileId, tileIndex) => tileId === tileIndex + 1)) {
        window.setTimeout(onComplete, 700);
      }
      return next;
    });

    setSelectedIndex(null);
  };

  return (
    <div className="w-full h-full flex items-center justify-center px-6 py-5 select-none">
      <div className="relative w-full h-full max-w-[960px] max-h-[640px] aspect-[3/2] overflow-hidden rounded-sm border border-white/10">
        <img src={guernicaPreview} alt="格尔尼卡示意" className="absolute inset-0 w-full h-full object-cover opacity-30" draggable={false} />
        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute left-0 right-0 top-8 text-center px-8 pointer-events-none">
          <h3 className="text-2xl font-serif text-white/92 tracking-wide">格尔尼卡</h3>
          <p className="text-xs text-white/66 italic mt-2">点击图片交换位置，还原画中描述的战争灾难</p>
        </div>

        <div
          ref={railRef}
          onWheel={handleWheel}
          className="absolute left-5 right-5 top-[120px] bottom-[28px] overflow-x-auto overflow-y-hidden [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="h-full w-max flex items-center" style={{ gap: `${TILE_GAP}px` }}>
            {segments.map((segment, segmentIndex) => {
              if (!segment.locked) {
                return segment.indices.map((index) => renderTile(index));
              }

              return (
                <motion.div
                  key={`locked-group-${segmentIndex}`}
                  initial={{ opacity: 0.35, scale: 0.98 }}
                  animate={{ opacity: [0.5, 0.9, 0.6], scale: [1, 1.004, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative h-full flex items-center rounded-md"
                  style={{ gap: `${TILE_GAP}px` }}
                >
                  <div
                    className="absolute -inset-1 rounded-md pointer-events-none"
                    style={{
                      boxShadow: '0 0 26px rgba(76, 255, 154, 0.68), 0 0 56px rgba(49, 240, 132, 0.38)',
                      border: '1px solid rgba(128, 255, 186, 0.96)',
                    }}
                  />
                  {segment.indices.map((index) => renderTile(index))}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
