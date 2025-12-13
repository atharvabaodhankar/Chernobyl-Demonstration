const UraniumFuelScene = ({ currentScene }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between animate-fade-in gap-8 lg:gap-12">
      <div className="w-full lg:w-1/2 text-center lg:text-left">
        <SceneIcon className="w-16 h-16 sm:w-20 sm:h-20 mb-4 sm:mb-6 text-orange-400 mx-auto lg:mx-0" />
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-thin mb-3 sm:mb-4">{currentScene.title}</h2>
        <p className="text-lg sm:text-xl text-gray-400 mb-4 sm:mb-6">{currentScene.subtitle}</p>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{currentScene.description}</p>
      </div>
      <div className="w-full lg:w-1/2 flex justify-center">
        <div className="relative scale-75 sm:scale-90 lg:scale-100">
          {/* Fuel rod assembly */}
          <div className="flex gap-2 sm:gap-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="relative">
                <div 
                  className="w-8 sm:w-12 h-40 sm:h-64 bg-gradient-to-b from-yellow-600 to-orange-700 rounded-full border-2 sm:border-4 border-orange-900 animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
                {/* Fission sparks */}
                {i % 2 === 0 && (
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 bg-yellow-300 rounded-full animate-ping" />
                  </div>
                )}
              </div>
            ))}
          </div>
          {/* Energy waves */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 sm:w-96 sm:h-96 border-2 sm:border-4 border-orange-500 rounded-full animate-ping opacity-50" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UraniumFuelScene;