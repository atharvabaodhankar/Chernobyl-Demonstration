const ControlRodsScene = ({ currentScene }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between animate-fade-in gap-8 lg:gap-12">
      <div className="w-full lg:w-1/2 text-center lg:text-left">
        <SceneIcon className="w-16 h-16 sm:w-20 sm:h-20 mb-4 sm:mb-6 text-purple-400 mx-auto lg:mx-0" />
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-thin mb-3 sm:mb-4">{currentScene.title}</h2>
        <p className="text-lg sm:text-xl text-gray-400 mb-4 sm:mb-6">{currentScene.subtitle}</p>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6 sm:mb-8">{currentScene.description}</p>
        <div className="space-y-3 sm:space-y-4 max-w-sm mx-auto lg:mx-0">
          <div className="flex items-center gap-3 sm:gap-4 justify-center lg:justify-start">
            <div className="w-6 h-2 sm:w-8 sm:h-2 bg-purple-500 rounded" />
            <span className="text-xs sm:text-sm text-gray-300">Boron Carbide: Absorbs neutrons</span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 justify-center lg:justify-start">
            <div className="w-6 h-2 sm:w-8 sm:h-2 bg-yellow-600 rounded" />
            <span className="text-xs sm:text-sm text-gray-300">Graphite Tip: Critical design element</span>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 flex justify-center">
        <div className="relative h-72 w-72 sm:h-96 sm:w-96 scale-90 sm:scale-100">
          {/* Reactor core outline */}
          <div className="absolute inset-0 border-2 sm:border-4 border-gray-700 rounded-lg bg-gradient-to-b from-gray-900 to-gray-800">
            {/* Control rods */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-4 sm:w-6 left-1/2 transform -translate-x-1/2"
                style={{ 
                  left: `${(i + 1) * 11}%`,
                  animation: 'rodMove 3s ease-in-out infinite',
                  animationDelay: `${i * 0.2}s`
                }}
              >
                <div className="w-4 h-24 sm:w-6 sm:h-32 bg-gradient-to-b from-purple-600 to-purple-800 rounded-t-lg border border-purple-900 sm:border-2" />
                <div className="w-4 h-6 sm:w-6 sm:h-8 bg-gradient-to-b from-yellow-600 to-yellow-800 rounded-b-lg border border-yellow-900 sm:border-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlRodsScene;