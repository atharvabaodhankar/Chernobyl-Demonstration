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
    <div className="absolute bottom-4 sm:bottom-8 lg:bottom-12 left-0 right-0 z-20">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Mobile: Stack vertically, Desktop: Horizontal layout */}
        <div className="flex items-center justify-between w-full sm:w-auto gap-4">
          <button
            onClick={() => setAutoPlay(!autoPlay)}
            className={`px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-full backdrop-blur-sm transition-all border border-white border-opacity-20 flex items-center gap-2 ${
              autoPlay 
                ? 'bg-green-900 bg-opacity-20 hover:bg-opacity-30' 
                : 'bg-white bg-opacity-10 hover:bg-opacity-20'
            }`}
          >
            {autoPlay ? 'Pause' : 'Play'}
            {isSpeaking && <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />}
          </button>

          <button
            onClick={() => setScene(Math.min(scene + 1, scenes.length - 1))}
            disabled={scene === scenes.length - 1}
            className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full backdrop-blur-sm transition-all border border-white border-opacity-20 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2 sm:hidden"
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Progress dots */}
        <div className="flex gap-2 sm:gap-3 flex-wrap justify-center">
          {scenes.map((_, i) => (
            <button
              key={i}
              onClick={() => setScene(i)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${
                i === scene ? 'bg-white w-6 sm:w-8' : 'bg-white bg-opacity-30 hover:bg-opacity-50'
              }`}
              aria-label={`Go to scene ${i + 1}`}
            />
          ))}
        </div>

        {/* Desktop Next Button */}
        <button
          onClick={() => setScene(Math.min(scene + 1, scenes.length - 1))}
          disabled={scene === scenes.length - 1}
          className="hidden sm:flex px-6 py-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full backdrop-blur-sm transition-all border border-white border-opacity-20 disabled:opacity-30 disabled:cursor-not-allowed items-center gap-2"
        >
          Next
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Navigation;