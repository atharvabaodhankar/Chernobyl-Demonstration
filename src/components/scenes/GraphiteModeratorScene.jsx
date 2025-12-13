const GraphiteModeratorScene = ({ currentScene, neutronPositions }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between animate-fade-in gap-8 lg:gap-12">
      <div className="w-full lg:w-1/2 flex justify-center order-2 lg:order-1">
        <div className="relative scale-75 sm:scale-90 lg:scale-100">
          {/* Graphite block structure */}
          <div className="grid grid-cols-5 gap-1 sm:gap-2">
            {[...Array(25)].map((_, i) => (
              <div 
                key={i}
                className="w-10 h-10 sm:w-16 sm:h-16 bg-gradient-to-br from-gray-700 to-gray-900 border border-gray-600 sm:border-2 rounded transform transition-all duration-500 hover:scale-110"
                style={{
                  animation: 'pulse 2s infinite',
                  animationDelay: `${i * 0.05}s`
                }}
              />
            ))}
          </div>
          {/* Neutrons slowing down */}
          {neutronPositions.map(n => (
            <div
              key={n.id}
              className="absolute w-2 h-2 sm:w-3 sm:h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"
              style={{
                left: `${n.x}%`,
                top: `${n.y}%`,
                transition: 'all 0.3s linear'
              }}
            />
          ))}
        </div>
      </div>
      <div className="w-full lg:w-1/2 text-center lg:text-left lg:pl-12 order-1 lg:order-2">
        <SceneIcon className="w-16 h-16 sm:w-20 sm:h-20 mb-4 sm:mb-6 text-blue-400 mx-auto lg:mx-0" />
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-thin mb-3 sm:mb-4">{currentScene.title}</h2>
        <p className="text-lg sm:text-xl text-gray-400 mb-4 sm:mb-6">{currentScene.subtitle}</p>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6 sm:mb-8">{currentScene.description}</p>
        <div className="space-y-2 sm:space-y-3">
          <div className="flex items-center gap-3 justify-center lg:justify-start">
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50" />
            <span className="text-xs sm:text-sm text-gray-400">Fast neutron: 20,000 km/s</span>
          </div>
          <div className="flex items-center gap-3 justify-center lg:justify-start">
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-400 rounded-full" />
            <span className="text-xs sm:text-sm text-gray-400">Slow neutron: 2,200 m/s</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraphiteModeratorScene;