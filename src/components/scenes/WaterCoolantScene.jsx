const WaterCoolantScene = ({ currentScene }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="flex items-center justify-between animate-fade-in">
      <div className="w-1/2">
        <SceneIcon className="w-20 h-20 mb-6 text-cyan-400" />
        <h2 className="text-6xl font-thin mb-4">{currentScene.title}</h2>
        <p className="text-xl text-gray-400 mb-6">{currentScene.subtitle}</p>
        <p className="text-lg text-gray-300 leading-relaxed">{currentScene.description}</p>
        <div className="mt-8 space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Inlet Temperature</span>
            <span className="text-cyan-400 font-semibold">270°C</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Outlet Temperature</span>
            <span className="text-orange-400 font-semibold">290°C</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Flow Rate</span>
            <span className="text-blue-400 font-semibold">37,500 tons/hour</span>
          </div>
        </div>
      </div>
      <div className="w-1/2 flex justify-center">
        <div className="relative w-80 h-96">
          {/* Pressure tubes */}
          {[...Array(6)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-16 h-full bg-gradient-to-b from-cyan-900 to-cyan-700 rounded-full border-4 border-cyan-950"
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
          <div className="absolute -top-16 left-0 right-0 flex justify-around">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="relative">
                <div 
                  className="w-12 h-12 bg-white opacity-30 rounded-full blur-xl animate-pulse"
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