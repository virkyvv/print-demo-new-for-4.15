import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { CapturedItem } from '../types';
import ArtMuseumExperience from './ArtMuseumExperience';
import cardFront from '../cardAssets/card-front.png';
import cardBack from '../cardAssets/card-back.png';

interface MuseumProps {
  onBack: () => void;
  capturedItems: CapturedItem[];
}

const BOOKS = [
  { id: 'art', title: '艺术馆', subtitle: 'Art Museum', color: 'bg-red-900', cover: 'https://picsum.photos/seed/art/400/600' },
  { id: 'plants', title: '植物馆', subtitle: 'Plant Museum', color: 'bg-green-900', cover: 'https://picsum.photos/seed/plants/400/600' },
  { id: 'animals', title: '动物馆', subtitle: 'Animal Museum', color: 'bg-blue-900', cover: 'https://picsum.photos/seed/animals/400/600' },
  { id: 'artifacts', title: '文物馆', subtitle: 'Artifact Museum', color: 'bg-amber-900', cover: 'https://picsum.photos/seed/artifact/400/600' },
  { id: 'architecture', title: '建筑馆', subtitle: 'Architecture Museum', color: 'bg-stone-900', cover: 'https://picsum.photos/seed/arch/400/600' },
];

const STAMP_CARDS = [
  { id: 'card-1', title: 'Panda 01', front: cardFront, back: cardBack },
  { id: 'card-2', title: 'Panda 02', front: cardFront, back: cardBack },
  { id: 'card-3', title: 'Panda 03', front: cardFront, back: cardBack },
  { id: 'card-4', title: 'Panda 04', front: cardFront, back: cardBack },
];

export default function Museum({ onBack, capturedItems }: MuseumProps) {
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [activeBookIndex, setActiveBookIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeStampIndex, setActiveStampIndex] = useState(0);
  const [stampDirection, setStampDirection] = useState(0);

  const handleBookClick = (id: string) => {
    setSelectedBook(id);
    setIsFlipped(false);
    setActiveStampIndex(0);
    setStampDirection(0);
  };

  const handleCloseBook = () => {
    setSelectedBook(null);
    setIsFlipped(false);
  };

  const nextBook = () => {
    setDirection(1);
    setActiveBookIndex((prev) => (prev + 1) % BOOKS.length);
  };

  const prevBook = () => {
    setDirection(-1);
    setActiveBookIndex((prev) => (prev - 1 + BOOKS.length) % BOOKS.length);
  };

  const nextStampCard = () => {
    setStampDirection(1);
    setIsFlipped(false);
    setActiveStampIndex((prev) => (prev + 1) % STAMP_CARDS.length);
  };

  const prevStampCard = () => {
    setStampDirection(-1);
    setIsFlipped(false);
    setActiveStampIndex((prev) => (prev - 1 + STAMP_CARDS.length) % STAMP_CARDS.length);
  };

  const activeBook = BOOKS[activeBookIndex];
  const activeStampCard = STAMP_CARDS[activeStampIndex];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 200 : -200,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 200 : -200,
      opacity: 0,
      scale: 0.8,
    }),
  };

  const renderArtMuseum = () => <ArtMuseumExperience onBack={handleCloseBook} />;

  const renderStampMuseum = () => (
    <div className="w-full h-full flex flex-col items-center justify-center relative bg-black dot-grid">
      <button 
        onClick={handleCloseBook} 
        className="absolute top-8 left-8 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-50"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>

      <button
        onClick={prevStampCard}
        className="absolute left-16 top-1/2 -translate-y-1/2 p-4 text-white/60 hover:text-white transition-colors z-40"
      >
        <ChevronLeft className="w-12 h-12" />
      </button>

      <button
        onClick={nextStampCard}
        className="absolute right-16 top-1/2 -translate-y-1/2 p-4 text-white/60 hover:text-white transition-colors z-40"
      >
        <ChevronRight className="w-12 h-12" />
      </button>

      <div className="perspective-1000 w-full h-full flex items-center justify-center">
        <AnimatePresence mode="popLayout" custom={stampDirection}>
          <motion.div
            key={activeStampCard.id}
            custom={stampDirection}
            initial={{ x: stampDirection >= 0 ? 180 : -180, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: stampDirection >= 0 ? -180 : 180, opacity: 0, scale: 0.9 }}
            transition={{ x: { type: 'spring', stiffness: 280, damping: 28 }, opacity: { duration: 0.2 } }}
            className="relative"
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0, rotateZ: -10 }}
              transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
              onClick={() => setIsFlipped(!isFlipped)}
              className="relative w-[380px] h-[560px] preserve-3d cursor-pointer"
            >
              <div className="absolute inset-0 backface-hidden flex items-center justify-center">
                <img
                  src={activeStampCard.front}
                  className="w-full h-full object-contain drop-shadow-[0_28px_55px_rgba(0,0,0,0.45)]"
                  alt={activeStampCard.title}
                />
              </div>

              <div className="absolute inset-0 backface-hidden rotate-y-180 flex items-center justify-center">
                <img
                  src={activeStampCard.back}
                  className="w-full h-full object-contain drop-shadow-[0_28px_55px_rgba(0,0,0,0.45)]"
                  alt={`${activeStampCard.title} back`}
                />
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-18 text-white/35 font-mono text-[10px] uppercase tracking-[0.45em] animate-pulse text-center">
        Click to Flip Card
      </div>

      <div className="absolute bottom-10 flex items-center gap-2">
        {STAMP_CARDS.map((card, index) => (
          <div
            key={card.id}
            className={`h-1.5 rounded-full transition-all ${index === activeStampIndex ? 'w-8 bg-white/70' : 'w-1.5 bg-white/25'}`}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full h-full bg-neutral-950 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!selectedBook ? (
          <motion.div 
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full flex flex-col relative z-10"
          >
            {/* Background Decor - Atmospheric Desk */}
            <div className="absolute inset-0 opacity-40 pointer-events-none">
              <img 
                src="https://picsum.photos/seed/vintage-desk/1920/1080?blur=4" 
                className="w-full h-full object-cover"
                alt="Desk Background"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60" />
            </div>

            <div className="p-8 flex items-center justify-between relative z-10">
              <button onClick={onBack} className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span className="font-mono text-xs uppercase tracking-widest">Return</span>
              </button>
              <h2 className="text-2xl font-serif italic text-amber-200/80">The Grand Museum</h2>
              <div className="w-20" />
            </div>

            <div className="flex-1 flex items-center justify-center relative px-24 z-10">
              {/* Navigation Arrows */}
              <button 
                onClick={prevBook}
                className="absolute left-12 p-4 text-amber-200/50 hover:text-amber-200 transition-colors z-20"
              >
                <ChevronLeft className="w-12 h-12" />
              </button>

              <div className="relative w-64 h-96 flex items-center justify-center">
                <AnimatePresence mode="popLayout" custom={direction}>
                  <motion.button
                    key={activeBook.id}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.2 },
                      scale: { duration: 0.3 }
                    }}
                    onClick={() => handleBookClick(activeBook.id)}
                    className="w-64 h-96 relative group preserve-3d"
                  >
                    <div className={`absolute inset-0 ${activeBook.color} rounded-r-lg shadow-[0_30px_60px_rgba(0,0,0,0.8)] border-l-[12px] border-black/40`} />
                    <div className="absolute inset-0 p-8 flex flex-col justify-between rounded-r-lg border border-white/10">
                      <div className="space-y-2 border-t border-b border-white/10 py-6">
                        <p className="text-[10px] font-mono text-white/40 uppercase tracking-[0.4em] text-center">Volume I</p>
                        <h3 className="text-3xl font-bold text-white font-serif text-center tracking-tight">{activeBook.title}</h3>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] font-mono text-amber-200/40 uppercase tracking-[0.2em] italic">{activeBook.subtitle}</p>
                      </div>
                    </div>
                    {/* Gold Foil Detail */}
                    <div className="absolute inset-4 border border-amber-500/20 rounded pointer-events-none" />
                  </motion.button>
                </AnimatePresence>
              </div>

              <button 
                onClick={nextBook}
                className="absolute right-12 p-4 text-amber-200/50 hover:text-amber-200 transition-colors z-20"
              >
                <ChevronRight className="w-12 h-12" />
              </button>
            </div>

            <div className="pb-12 text-center relative z-10">
              <motion.p 
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-amber-200/40 font-serif italic text-sm"
              >
                — 点击翻阅 —
              </motion.p>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="book-open"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="w-full h-full flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            {selectedBook === 'art' ? renderArtMuseum() : renderStampMuseum()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
