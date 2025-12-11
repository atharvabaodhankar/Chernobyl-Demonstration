import { useState, useEffect } from 'react';

// Components
import Background from './components/Background';
import Navigation from './components/Navigation';
import AnimationStyles from './components/AnimationStyles';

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
import { useAnimations } from './hooks/useAnimations';
import { useDisaster } from './hooks/useDisaster';

const RBMKCinematic = () => {
  const [scene, setScene] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  // Custom hooks for animations and disaster logic
  const { neutronPositions, steamBubbles } = useAnimations(scene);
  const { disasterStep, power, temp, explosion } = useDisaster(scene);

  // Auto-play functionality
  useEffect(() => {
    if (autoPlay && scene < 7) {
      const timer = setTimeout(() => setScene(scene + 1), 5000);
      return () => clearTimeout(timer);
    }
  }, [scene, autoPlay]);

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
        
        <div className="relative z-10 w-full max-w-6xl px-8">
          {renderScene()}
        </div>

        <Navigation 
          autoPlay={autoPlay}
          setAutoPlay={setAutoPlay}
          scenes={scenes}
          scene={scene}
          setScene={setScene}
        />
      </div>

      <AnimationStyles />
    </div>
  );
};

export default RBMKCinematic;