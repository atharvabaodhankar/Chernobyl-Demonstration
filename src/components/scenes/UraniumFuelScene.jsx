const UraniumFuelScene = ({ currentScene }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="flex items-center justify-between animate-fade-in">
      <div className="w-1/2">
        <SceneIcon className="w-20 h-20 mb-6 text-orange-400" />
        <h2 className="text-6xl font-thin mb-4">{currentScene.title}</h2>
        <p className="text-xl text-gray-400 mb-6">{currentScene.subtitle}</p>
        <p className="text-lg text-gray-300 leading-relaxed">{currentScene.description}</p>
      </div>
      <div className="w-1/2 flex justify-center">
        <div className="relative">
          {/* Fuel rod assembly */}
          <div className="flex gap-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="relative">
                <div 
                  className="w-12 h-64 bg-gradient-to-b from-yellow-600 to-orange-700 rounded-full border-4 border-orange-900 animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
                {/* Fission sparks */}
                {i % 2 === 0 && (
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-4 h-4 bg-yellow-300 rounded-full animate-ping" />
                  </div>
                )}
              </div>
            ))}
          </div>
          {/* Energy waves */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-96 h-96 border-4 border-orange-500 rounded-full animate-ping opacity-50" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UraniumFuelScene;