import { useState, useEffect } from 'react';

export const useAnimations = (scene) => {
  const [neutronPositions, setNeutronPositions] = useState([]);
  const [steamBubbles, setSteamBubbles] = useState([]);

  useEffect(() => {
    // Animate neutrons
    const interval = setInterval(() => {
      if (scene >= 2) {
        setNeutronPositions(prev => {
          const newPositions = prev.length < 8 ? 
            [...prev, { x: Math.random() * 100, y: -5, id: Date.now() + Math.random() }] : prev;
          return newPositions.map(n => ({
            ...n,
            y: n.y + 2,
          })).filter(n => n.y < 105);
        });
      }
    }, 300);
    return () => clearInterval(interval);
  }, [scene]);

  useEffect(() => {
    // Animate steam
    const interval = setInterval(() => {
      if (scene >= 4) {
        setSteamBubbles(prev => {
          const newBubbles = prev.length < 12 ? 
            [...prev, { x: Math.random() * 100, y: 100, id: Date.now() + Math.random() }] : prev;
          return newBubbles.map(b => ({
            ...b,
            y: b.y - 1.5,
          })).filter(b => b.y > -5);
        });
      }
    }, 200);
    return () => clearInterval(interval);
  }, [scene]);

  return { neutronPositions, steamBubbles };
};