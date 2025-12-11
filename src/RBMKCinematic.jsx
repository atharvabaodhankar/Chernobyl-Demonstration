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

const RBMKCinematic = () => {
  const [scene, setScene] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [hasNarrated, setHasNarrated] = useState(new Set());

  // Custom hooks for animations, disaster logic, and speech
  const { neutronPositions, steamBubbles } = useAnimations(scene);
  const { disasterStep, power, temp, explosion } = useDisaster(scene);
  const { 
    isSupported, 
    isSpeaking, 
    voices, 
    selectedVoice, 
    setSelectedVoice, 
    speak, 
    stop 
  } = useSpeech();

  // Voice narration for scene changes
  useEffect(() => {
    if (voiceEnabled && !hasNarrated.has(scene)) {
      const narrationKey = `scene-${scene}`;
      const narration = narrationTexts[scene];
      
      if (narration) {
        // Delay narration slightly to let scene transition complete
        const timer = setTimeout(() => {
          speak(narration.text, { rate: 0.85, pitch: 1.1 });
          setHasNarrated(prev => new Set([...prev, scene]));
        }, 800);
        
        return () => clearTimeout(timer);
      }
    }
  }, [scene, voiceEnabled, hasNarrated, speak]);

  // Voice narration for disaster steps
  useEffect(() => {
    if (voiceEnabled && scene === 7 && disasterStep > 0) {
      const narrationKey = `disaster-${disasterStep}`;
      
      if (!hasNarrated.has(narrationKey)) {
        const narration = disasterNarration[disasterStep];
        
        if (narration) {
          const timer = setTimeout(() => {
            speak(narration, { rate: 0.9, pitch: 1.0 });
            setHasNarrated(prev => new Set([...prev, narrationKey]));
          }, 500);
          
          return () => clearTimeout(timer);
        }
      }
    }
  }, [scene, disasterStep, voiceEnabled, hasNarrated, speak]);

  // Auto-play functionality with voice consideration
  useEffect(() => {
    if (autoPlay && scene < 7) {
      // Extend timing if voice is enabled to allow narration to complete
      const delay = voiceEnabled ? 8000 : 5000;
      const timer = setTimeout(() => setScene(scene + 1), delay);
      return () => clearTimeout(timer);
    }
  }, [scene, autoPlay, voiceEnabled]);

  // Handle scene changes - stop current narration and reset narration tracking for new scenes
  const handleSceneChange = (newScene) => {
    stop(); // Stop current narration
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

  const currentScene = scenes[scene];

  const renderScene = () => {
    switch (scene) {
      case 0:
        return <TitleScene currentScene={currentScene} />;
      case 1:
        return <UraniumFuelScene currentScene={currentScene} />;
      case 2:
        return <GraphiteModeratorScene currentScene={currentScene} neutronPositions={neutronPositions} />;
      case 3:
        return <WaterCoolantScene currentScene={currentScene} />;
      case 4:
        return <PowerGenerationScene currentScene={currentScene} steamBubbles={steamBubbles} />;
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
        
        <div className="relative z-10 w-full max-w-6xl px-8">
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