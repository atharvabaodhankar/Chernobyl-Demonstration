import { useState, useEffect } from 'react';

export const useDisaster = (scene) => {
  const [disasterStep, setDisasterStep] = useState(0);
  const [power, setPower] = useState(3200);
  const [temp, setTemp] = useState(290);
  const [explosion, setExplosion] = useState(false);

  // Reset disaster state when leaving scene 7
  useEffect(() => {
    if (scene !== 7) {
      setDisasterStep(0);
      setPower(3200);
      setTemp(290);
      setExplosion(false);
    }
  }, [scene]);

  // Disaster animation
  useEffect(() => {
    if (scene === 7 && disasterStep < 8) {
      const timer = setTimeout(() => {
        setDisasterStep(disasterStep + 1);
        // Update metrics based on disaster progression
        if (disasterStep === 0) { setPower(200); setTemp(295); }
        if (disasterStep === 1) { setPower(530); setTemp(340); }
        if (disasterStep === 2) { setPower(3300); setTemp(380); }
        if (disasterStep === 3) { setPower(33000); setTemp(1200); }
        if (disasterStep === 4) { setPower(33000); setTemp(2000); }
        if (disasterStep === 5) { setExplosion(true); setPower(0); setTemp(2800); }
        if (disasterStep === 6) { setTemp(3000); }
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [scene, disasterStep]);

  return { disasterStep, power, temp, explosion };
};