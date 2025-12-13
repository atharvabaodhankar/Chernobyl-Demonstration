import { useState, useEffect } from 'react';

// Components
import Background from './components/Background';
import Navigation from './components/Navigation';
import AnimationStyles from './components/AnimationStyles';
import VoiceControls from './components/VoiceControls';
import Subtitles from './components/Subtitles';

// Scene Components
import TitleScene from './components/scenes/TitleScene';
import UraniumFuelScene from './components/scenes/UraniumFuelScene';
import GraphiteModeratorScene from './components/scenes/GraphiteModeratorScene';
import WaterCoolantScene from './components/scenes/WaterCoolantScene';
import PowerGenerationScene from './components/scenes/PowerGenerationScene';
import ControlRodsScene from './components/scenes/ControlRodsScene';
import DisasterScene from './components/scenes/DisasterScene';

// Data and Hooks
import { scenes } from './data/scenes';
import { narrationTexts, disasterNarration } from './data/narration';
import { useAnimations } from './hooks/useAnimations';
import { useDisaster } from './hooks/useDisaster';
import { useSpeech } from './hooks/useSpeech';
import { useResponsive } from './hooks/useResponsive';
import { useSwipeGesture } from './hooks/useSwipeGesture';

const RBMKCinematic = () => {
  const [scene, setScene] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [hasNarrated, setHasNarrated] = useState(new Set());
  const [speechComplete, setSpeechComplete] = useState(true);

  // Custom hooks for animations, disaster logic, speech, and responsive design
  const { isMobile, screenSize } = useResponsive();
  const { neutronPositions, steamBubbles } = useAnimations(scene);
  const { disasterStep, power, temp, explosion } = useDisaster(scene);
  const { 
    isSupported, 
    isSpeaking, 
    voices, 
    selectedVoice, 
    setSelectedVoice, 
    speak, 
    stop,
    speechDuration 
  } = useSpeech();

  // Voice narration for scene changes
  useEffect(() => {
    if (voiceEnabled && !hasNarrated.has(scene)) {
      const narrationKey = `scene-${scene}`;
      const narration = narrationTexts[scene];
      
      if (narration) {
        setSpeechComplete(false);
        // Delay narration slightly to let scene transition complete
        const timer = setTimeout(async () => {
          await speak(narration.text, { rate: 0.85, pitch: 1.1 });
          setHasNarrated(prev => new Set([...prev, scene]));
          setSpeechComplete(true);
        }, 800);
        
        return () => clearTimeout(timer);
      } else {
        setSpeechComplete(true);
      }
    } else {
      setSpeechComplete(true);
    }
  }, [scene, voiceEnabled, hasNarrated, speak]);

  // Voice narration for disaster steps
  useEffect(() => {
    if (voiceEnabled && scene === 7 && disasterStep > 0) {
      const narrationKey = `disaster-${disasterStep}`;
      
      if (!hasNarrated.has(narrationKey)) {
        const narration = disasterNarration[disasterStep];
        
        if (narration) {
          setSpeechComplete(false);
          const timer = setTimeout(async () => {
            await speak(narration, { rate: 0.9, pitch: 1.0 });
            setHasNarrated(prev => new Set([...prev, narrationKey]));
            setSpeechComplete(true);
          }, 500);
          
          return () => clearTimeout(timer);
        }
      }
    }
  }, [scene, disasterStep, voiceEnabled, hasNarrated, speak]);

  // Auto-play functionality with proper speech completion waiting
  useEffect(() => {
    if (autoPlay && scene < 7) {
      if (voiceEnabled) {
        // Wait for speech to complete, then add a buffer time
        if (speechComplete) {
          const timer = setTimeout(() => setScene(scene + 1), 3000); // 3 second buffer after speech
          return () => clearTimeout(timer);
        }
      } else {
        // No voice, use standard timing
        const timer = setTimeout(() => setScene(scene + 1), 5000);
        return () => clearTimeout(timer);
      }
    }
  }, [scene, autoPlay, voiceEnabled, speechComplete]);

  // Handle scene changes - stop current narration and reset speech state
  const handleSceneChange = (newScene) => {
    stop(); // Stop current narration
    setSpeechComplete(true); // Reset speech state
    setScene(newScene);
    // Don't reset hasNarrated to allow users to replay scenes without re-narration
  };

  // Handle voice toggle
  const handleVoiceToggle = (enabled) => {
    if (!enabled) {
      stop(); // Stop current narration when disabling voice
    }
    setVoiceEnabled(enabled);
  };

  // Swipe gestures for mobile navigation
  const handleSwipeLeft = () => {
    if (scene < scenes.length - 1) {
      handleSceneChange(scene + 1);
    }
  };

  const handleSwipeRight = () => {
    if (scene > 0) {
      handleSceneChange(scene - 1);
    }
  };

  const swipeHandlers = useSwipeGesture(handleSwipeLeft, handleSwipeRight);

  const currentScene = scenes[scene];

  const renderScene = () => {
    switch (scene) {
      case 0:
        return <TitleScene currentScene={currentScene} />;
      case 1:
        return <UraniumFuelScene currentScene={currentScene} />;
      case 2:
        return <GraphiteModeratorScene currentScene={currentScene} neutronPositions={isMobile ? neutronPositions.slice(0, 4) : neutronPositions} />;
      case 3:
        return <WaterCoolantScene currentScene={currentScene} />;
      case 4:
        return <PowerGenerationScene currentScene={currentScene} steamBubbles={isMobile ? steamBubbles.slice(0, 6) : steamBubbles} />;
      case 5:
        return <ControlRodsScene currentScene={currentScene} />;
      case 6:
        return <TitleScene currentScene={currentScene} />; // Placeholder for complete system scene
      case 7:
        return (
          <DisasterScene 
            currentScene={currentScene}
            disasterStep={disasterStep}
            explosion={explosion}
            power={power}
            temp={temp}
          />
        );
      default:
        return <TitleScene currentScene={currentScene} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="relative h-screen flex items-center justify-center">
        <Background scene={scene} disasterStep={disasterStep} />
        
        <VoiceControls
          isSupported={isSupported}
          isSpeaking={isSpeaking}
          voiceEnabled={voiceEnabled}
          setVoiceEnabled={handleVoiceToggle}
          voices={voices}
          selectedVoice={selectedVoice}
          setSelectedVoice={setSelectedVoice}
          onStop={stop}
        />
        
        <div 
          className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
          {...(isMobile ? swipeHandlers : {})}
        >
          {renderScene()}
        </div>

        <Navigation 
          autoPlay={autoPlay}
          setAutoPlay={setAutoPlay}
          scenes={scenes}
          scene={scene}
          setScene={handleSceneChange}
          isSpeaking={isSpeaking}
        />

        <Subtitles
          scene={scene}
          disasterStep={disasterStep}
          isSpeaking={isSpeaking}
          voiceEnabled={voiceEnabled}
          narrationTexts={narrationTexts}
          disasterNarration={disasterNarration}
        />
      </div>

      <AnimationStyles />
    </div>
  );
};

export default RBMKCinematic;