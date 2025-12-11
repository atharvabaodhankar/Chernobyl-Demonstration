const ControlRodsScene = ({ currentScene }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="flex items-center justify-between animate-fade-in">
      <div className="w-1/2">
        <SceneIcon className="w-20 h-20 mb-6 text-purple-400" />
        <h2 className="text-6xl font-thin mb-4">{currentScene.title}</h2>
        <p className="text-xl text-gray-400 mb-6">{currentScene.subtitle}</p>
        <p className="text-lg text-gray-300 leading-relaxed">{currentScene.description}</p>
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-8 h-2 bg-purple-500 rounded" />
            <span className="text-sm text-gray-300">Boron Carbide: Absorbs neutrons</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-2 bg-yellow-600 rounded" />
            <span className="text-sm text-gray-300">Graphite Tip: Critical design element</span>
          </div>
        </div>
      </div>
      <div className="w-1/2 flex justify-center">
        <div className="relative h-96 w-96">
          {/* Reactor core outline */}
          <div className="absolute inset-0 border-4 border-gray-700 rounded-lg bg-gradient-to-b from-gray-900 to-gray-800">
            {/* Control rods */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-6 left-1/2 transform -translate-x-1/2"
                style={{ 
                  left: `${(i + 1) * 11}%`,
                  animation: 'rodMove 3s ease-in-out infinite',
                  animationDelay: `${i * 0.2}s`
                }}
              >
                <div className="w-6 h-32 bg-gradient-to-b from-purple-600 to-purple-800 rounded-t-lg border-2 border-purple-900" />
                <div className="w-6 h-8 bg-gradient-to-b from-yellow-600 to-yellow-800 rounded-b-lg border-2 border-yellow-900" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlRodsScene;