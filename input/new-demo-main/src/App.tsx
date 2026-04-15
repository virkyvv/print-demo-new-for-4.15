/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { View, CapturedItem } from './types';
import Home from './components/Home';
import Camera from './components/Camera';
import Museum from './components/Museum';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [capturedItems, setCapturedItems] = useState<CapturedItem[]>([]);

  // Force 960x640 landscape container
  return (
    <div className="flex items-center justify-center min-h-screen bg-black p-4">
      <div 
        className="relative overflow-hidden bg-neutral-900 shadow-2xl rounded-lg border border-neutral-800"
        style={{ width: '960px', height: '640px' }}
      >
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full"
            >
              <Home onNavigate={setCurrentView} />
            </motion.div>
          )}
          {currentView === 'camera' && (
            <motion.div
              key="camera"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full h-full"
            >
              <Camera 
                onBack={() => setCurrentView('home')} 
                onCapture={(item) => setCapturedItems([...capturedItems, item])}
              />
            </motion.div>
          )}
          {currentView === 'museum' && (
            <motion.div
              key="museum"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="w-full h-full"
            >
              <Museum 
                onBack={() => setCurrentView('home')} 
                capturedItems={capturedItems}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
