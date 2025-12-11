import { ChevronRight } from 'lucide-react';

const Navigation = ({ 
  autoPlay, 
  setAutoPlay, 
  scenes, 
  scene, 
  setScene,
  isSpeaking 
}) => {
  return (
    <div className="absolute bottom-12 left-0 right-0 z-20">
      <div className="max-w-4xl mx-auto flex items-center justify-between px-8">
        <button
          onClick={() => setAutoPlay(!autoPlay)}
          className={`px-6 py-3 rounded-full backdrop-blur-sm transition-all border border-white border-opacity-20 flex items-center gap-2 ${
            autoPlay 
              ? 'bg-green-900 bg-opacity-20 hover:bg-opacity-30' 
              : 'bg-white bg-opacity-10 hover:bg-opacity-20'
          }`}
        >
          {autoPlay ? 'Pause' : 'Play'}
          {isSpeaking && <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />}
        </button>

        {/* Progress dots */}
        <div className="flex gap-3">
          {scenes.map((_, i) => (
            <button
              key={i}
              onClick={() => setScene(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                i === scene ? 'bg-white w-8' : 'bg-white bg-opacity-30 hover:bg-opacity-50'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => setScene(Math.min(scene + 1, scenes.length - 1))}
          disabled={scene === scenes.length - 1}
          className="px-6 py-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full backdrop-blur-sm transition-all border border-white border-opacity-20 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Next
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Navigation;