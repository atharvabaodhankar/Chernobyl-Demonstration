const WaterCoolantScene = ({ currentScene }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between animate-fade-in gap-8 lg:gap-12">
      <div className="w-full lg:w-1/2 text-center lg:text-left">
        <SceneIcon className="w-16 h-16 sm:w-20 sm:h-20 mb-4 sm:mb-6 text-cyan-400 mx-auto lg:mx-0" />
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-thin mb-3 sm:mb-4">{currentScene.title}</h2>
        <p className="text-lg sm:text-xl text-gray-400 mb-4 sm:mb-6">{currentScene.subtitle}</p>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6 sm:mb-8">{currentScene.description}</p>
        <div className="space-y-3 sm:space-y-4 max-w-sm mx-auto lg:mx-0">
          <div className="flex justify-between text-xs sm:text-sm">
            <span className="text-gray-400">Inlet Temperature</span>
            <span className="text-cyan-400 font-semibold">270°C</span>
          </div>
          <div className="flex justify-between text-xs sm:text-sm">
            <span className="text-gray-400">Outlet Temperature</span>
            <span className="text-orange-400 font-semibold">290°C</span>
          </div>
          <div className="flex justify-between text-xs sm:text-sm">
            <span className="text-gray-400">Flow Rate</span>
            <span className="text-blue-400 font-semibold">37,500 tons/hour</span>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 flex justify-center">
        <div className="relative w-60 h-72 sm:w-80 sm:h-96 scale-90 sm:scale-100">
          {/* Pressure tubes */}
          {[...Array(6)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-10 sm:w-16 h-full bg-gradient-to-b from-cyan-900 to-cyan-700 rounded-full border-2 sm:border-4 border-cyan-950"
              style={{ left: `${i * 16}%` }}
            >
              {/* Water flow animation */}
              <div className="absolute inset-0 overflow-hidden rounded-full">
                <div 
                  className="w-full h-full bg-gradient-to-b from-cyan-400 to-blue-600 opacity-60"
                  style={{
                    animation: 'flow 2s linear infinite',
                    animationDelay: `${i * 0.2}s`
                  }}
                />
              </div>
            </div>
          ))}
          {/* Steam at top */}
          <div className="absolute -top-12 sm:-top-16 left-0 right-0 flex justify-around">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="relative">
                <div 
                  className="w-8 h-8 sm:w-12 sm:h-12 bg-white opacity-30 rounded-full blur-xl animate-pulse"
                  style={{ animationDelay: `${i * 0.3}s` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterCoolantScene;