import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';

import basePainting from '../../artExperience/assets/images/persistence-memory/黑白画作.png';
import maskAll from '../../artExperience/assets/images/persistence-memory/原画蒙版-全.png';
import mask1 from '../../artExperience/assets/images/persistence-memory/原画蒙版1.png';
import mask2 from '../../artExperience/assets/images/persistence-memory/原画蒙版2.png';
import mask3 from '../../artExperience/assets/images/persistence-memory/原画蒙版3.png';
import clock1 from '../../artExperience/assets/images/persistence-memory/时钟1.png';
import clock2 from '../../artExperience/assets/images/persistence-memory/时钟2.png';
import clock3 from '../../artExperience/assets/images/persistence-memory/时钟3.png';
import softClock1 from '../../artExperience/assets/images/persistence-memory/时钟1-软化.png';
import softClock2 from '../../artExperience/assets/images/persistence-memory/时钟2-软化.png';
import softClock3 from '../../artExperience/assets/images/persistence-memory/时钟3-软化.png';

interface ClockDeformPuzzleProps {
  onComplete: () => void;
}

type ClockId = 1 | 2 | 3;

const HOLD_MS = 450;
const CLOCK_IDS: ClockId[] = [1, 2, 3];

const CLOCK_CONFIG: Record<ClockId, { top: string; left: string; width: string }> = {
  1: { top: '56.4%', left: '17.4%', width: '23.4%' },
  2: { top: '52.2%', left: '50.6%', width: '10.4%' },
  3: { top: '17.6%', left: '34.8%', width: '15.1%' },
};

const CLOCK_ASSETS: Record<ClockId, string> = {
  1: clock1,
  2: clock2,
  3: clock3,
};

const SOFT_CLOCK_ASSETS: Record<ClockId, string> = {
  1: softClock1,
  2: softClock2,
  3: softClock3,
};

const MASK_ASSETS: Record<ClockId, string> = {
  1: mask1,
  2: mask2,
  3: mask3,
};

export default function ClockDeformPuzzle({ onComplete }: ClockDeformPuzzleProps) {
  const [revealedMasks, setRevealedMasks] = useState<Record<ClockId, boolean>>({ 1: false, 2: false, 3: false });
  const [activeClock, setActiveClock] = useState<ClockId | null>(null);
  const [holdPassed, setHoldPassed] = useState(false);
  const [showSoftClock, setShowSoftClock] = useState<Record<ClockId, boolean>>({ 1: false, 2: false, 3: false });
  const [showFullMask, setShowFullMask] = useState(false);

  const holdTimerRef = useRef<number | null>(null);

  const allMasksRevealed = useMemo(
    () => revealedMasks[1] && revealedMasks[2] && revealedMasks[3],
    [revealedMasks],
  );

  useEffect(() => {
    if (!allMasksRevealed) {
      return;
    }

    const fullMaskTimer = window.setTimeout(() => {
      setShowFullMask(true);
    }, 120);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 1300);

    return () => {
      window.clearTimeout(fullMaskTimer);
      window.clearTimeout(completeTimer);
    };
  }, [allMasksRevealed, onComplete]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  const handlePressStart = (clockId: ClockId) => {
    if (revealedMasks[clockId] || allMasksRevealed) {
      return;
    }

    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
    }

    setActiveClock(clockId);
    setHoldPassed(false);
    setShowSoftClock((prev) => ({ ...prev, [clockId]: true }));

    holdTimerRef.current = window.setTimeout(() => {
      setHoldPassed(true);
    }, HOLD_MS);
  };

  const handlePressEnd = (clockId: ClockId) => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    setShowSoftClock((prev) => ({ ...prev, [clockId]: false }));

    if (activeClock === clockId && holdPassed && !revealedMasks[clockId]) {
      setRevealedMasks((prev) => ({ ...prev, [clockId]: true }));
    }

    setActiveClock(null);
    setHoldPassed(false);
  };

  return (
    <div className="w-full h-full flex items-center justify-center px-6 py-5 select-none touch-none">
      <div className="relative w-full h-full max-w-[960px] max-h-[640px] aspect-[3/2]">
        <img src={basePainting} alt="记忆的永恒黑白画作" className="absolute inset-0 w-full h-full object-cover" draggable={false} />

        {CLOCK_IDS.map((clockId) => (
          <motion.img
            key={`mask-${clockId}`}
            src={MASK_ASSETS[clockId]}
            alt={`原画蒙版${clockId}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: revealedMasks[clockId] ? 1 : 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            draggable={false}
          />
        ))}

        <motion.img
          src={maskAll}
          alt="原画蒙版全"
          initial={{ opacity: 0 }}
          animate={{ opacity: showFullMask ? 1 : 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          draggable={false}
        />

        {CLOCK_IDS.map((clockId) => {
          if (revealedMasks[clockId]) {
            return null;
          }

          const config = CLOCK_CONFIG[clockId];
          const pressing = activeClock === clockId;

          return (
            <div
              key={`clock-wrapper-${clockId}`}
              className="absolute"
              style={{ top: config.top, left: config.left, width: config.width, transform: 'translate(-50%, -50%)' }}
            >
              <motion.button
                type="button"
                onPointerDown={() => handlePressStart(clockId)}
                onPointerUp={() => handlePressEnd(clockId)}
                onPointerCancel={() => handlePressEnd(clockId)}
                onPointerLeave={() => {
                  if (activeClock === clockId) {
                    handlePressEnd(clockId);
                  }
                }}
                className="relative w-full bg-transparent border-none p-0 cursor-pointer touch-none"
                animate={{
                  rotate: pressing ? [0, -1.8, 1.6, -1.2, 1, 0] : 0,
                  scale: pressing ? 1.01 : 1,
                }}
                transition={{
                  duration: 0.7,
                  repeat: pressing ? Infinity : 0,
                  ease: 'easeInOut',
                }}
              >
                <motion.img
                  src={CLOCK_ASSETS[clockId]}
                  alt={`时钟${clockId}`}
                  className="w-full h-auto pointer-events-none"
                  draggable={false}
                  animate={{
                    opacity: showSoftClock[clockId] ? 0 : pressing ? [1, 0.85, 0.72, 0.62] : 1,
                    scale: showSoftClock[clockId] ? 0.98 : 1,
                  }}
                  transition={{ duration: 0.2, repeat: pressing && !showSoftClock[clockId] ? Infinity : 0, ease: 'linear' }}
                />

                <motion.img
                  src={SOFT_CLOCK_ASSETS[clockId]}
                  alt={`时钟${clockId}-软化`}
                  className="absolute inset-0 w-full h-auto pointer-events-none"
                  draggable={false}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{
                    opacity: showSoftClock[clockId] ? 1 : 0,
                    scale: showSoftClock[clockId] ? 1 : 0.98,
                    filter: showSoftClock[clockId] ? 'drop-shadow(0 0 12px rgba(255,191,64,0.5))' : 'none',
                  }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                />
              </motion.button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
