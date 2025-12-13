import { Zap } from 'lucide-react';

const PowerGenerationScene = ({ currentScene, steamBubbles }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between animate-fade-in gap-8 lg:gap-12">
      <div className="w-full lg:w-1/2 flex justify-center order-2 lg:order-1">
        <div className="relative scale-75 sm:scale-90 lg:scale-100">
          {/* Turbine */}
          <div className="relative w-48 h-48 sm:w-64 sm:h-64">
            <div className="absolute inset-0 flex items-center justify-center">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-24 h-6 sm:w-32 sm:h-8 bg-gradient-to-r from-gray-600 to-gray-800 rounded-full"
                  style={{
                    transform: `rotate(${i * 45}deg)`,
                    animation: 'spin 2s linear infinite'
                  }}
                />
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full border-2 sm:border-4 border-gray-600" />
            </div>
          </div>
          {/* Steam flowing in */}
          {steamBubbles.map(b => (
            <div
              key={b.id}
              className="absolute w-6 h-6 sm:w-8 sm:h-8 bg-white opacity-40 rounded-full blur-sm"
              style={{
                left: `${b.x}%`,
                bottom: `${b.y}%`,
                transition: 'all 0.2s linear'
              }}
            />
          ))}
          {/* Electricity output */}
          <div className="absolute -right-16 sm:-right-20 top-1/2 transform -translate-y-1/2">
            <Zap className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-400 animate-pulse" />
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 text-center lg:text-left lg:pl-12 order-1 lg:order-2">
        <SceneIcon className="w-16 h-16 sm:w-20 sm:h-20 mb-4 sm:mb-6 text-yellow-400 mx-auto lg:mx-0" />
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-thin mb-3 sm:mb-4">{currentScene.title}</h2>
        <p className="text-lg sm:text-xl text-gray-400 mb-4 sm:mb-6">{currentScene.subtitle}</p>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6 sm:mb-8">{currentScene.description}</p>
        <div className="inline-block bg-gradient-to-r from-yellow-600 to-orange-600 px-6 py-3 sm:px-8 sm:py-4 rounded-full">
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold">3,200 MW</p>
        </div>
      </div>
    </div>
  );
};

export default PowerGenerationScene;