const GraphiteModeratorScene = ({ currentScene, neutronPositions }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="flex items-center justify-between animate-fade-in">
      <div className="w-1/2 flex justify-center">
        <div className="relative">
          {/* Graphite block structure */}
          <div className="grid grid-cols-5 gap-2">
            {[...Array(25)].map((_, i) => (
              <div 
                key={i}
                className="w-16 h-16 bg-gradient-to-br from-gray-700 to-gray-900 border-2 border-gray-600 rounded transform transition-all duration-500 hover:scale-110"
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
              className="absolute w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"
              style={{
                left: `${n.x}%`,
                top: `${n.y}%`,
                transition: 'all 0.3s linear'
              }}
            />
          ))}
        </div>
      </div>
      <div className="w-1/2 pl-12">
        <SceneIcon className="w-20 h-20 mb-6 text-blue-400" />
        <h2 className="text-6xl font-thin mb-4">{currentScene.title}</h2>
        <p className="text-xl text-gray-400 mb-6">{currentScene.subtitle}</p>
        <p className="text-lg text-gray-300 leading-relaxed">{currentScene.description}</p>
        <div className="mt-8 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50" />
            <span className="text-sm text-gray-400">Fast neutron: 20,000 km/s</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-blue-400 rounded-full" />
            <span className="text-sm text-gray-400">Slow neutron: 2,200 m/s</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraphiteModeratorScene;