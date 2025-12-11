import { Zap } from 'lucide-react';

const PowerGenerationScene = ({ currentScene, steamBubbles }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="flex items-center justify-between animate-fade-in">
      <div className="w-1/2 flex justify-center">
        <div className="relative">
          {/* Turbine */}
          <div className="relative w-64 h-64">
            <div className="absolute inset-0 flex items-center justify-center">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-32 h-8 bg-gradient-to-r from-gray-600 to-gray-800 rounded-full"
                  style={{
                    transform: `rotate(${i * 45}deg)`,
                    animation: 'spin 2s linear infinite'
                  }}
                />
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full border-4 border-gray-600" />
            </div>
          </div>
          {/* Steam flowing in */}
          {steamBubbles.map(b => (
            <div
              key={b.id}
              className="absolute w-8 h-8 bg-white opacity-40 rounded-full blur-sm"
              style={{
                left: `${b.x}%`,
                bottom: `${b.y}%`,
                transition: 'all 0.2s linear'
              }}
            />
          ))}
          {/* Electricity output */}
          <div className="absolute -right-20 top-1/2 transform -translate-y-1/2">
            <Zap className="w-16 h-16 text-yellow-400 animate-pulse" />
          </div>
        </div>
      </div>
      <div className="w-1/2 pl-12">
        <SceneIcon className="w-20 h-20 mb-6 text-yellow-400" />
        <h2 className="text-6xl font-thin mb-4">{currentScene.title}</h2>
        <p className="text-xl text-gray-400 mb-6">{currentScene.subtitle}</p>
        <p className="text-lg text-gray-300 leading-relaxed">{currentScene.description}</p>
        <div className="mt-8 inline-block bg-gradient-to-r from-yellow-600 to-orange-600 px-8 py-4 rounded-full">
          <p className="text-4xl font-bold">3,200 MW</p>
        </div>
      </div>
    </div>
  );
};

export default PowerGenerationScene;