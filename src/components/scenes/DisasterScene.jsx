import { AlertTriangle, Flame, Skull } from 'lucide-react';

const DisasterScene = ({ 
  currentScene, 
  disasterStep, 
  explosion, 
  power, 
  temp 
}) => {
  const SceneIcon = currentScene.icon;

  if (disasterStep === 0) {
    return (
      <div className="text-center">
        <AlertTriangle className="w-32 h-32 mx-auto mb-8 text-red-500 animate-pulse" />
        <h2 className="text-6xl font-thin mb-4 text-red-500">{currentScene.title}</h2>
        <p className="text-2xl text-gray-400 mb-8">{currentScene.subtitle}</p>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">{currentScene.description}</p>
        <div className="mt-8 text-gray-500 text-sm">01:23:40 AM</div>
      </div>
    );
  }

  const getDisasterTitle = () => {
    const titles = {
      1: "Power Surge Begins",
      2: "Emergency Shutdown", 
      3: "Reactivity Spike",
      4: "Fuel Rupture",
      5: "First Explosion",
      6: "Second Explosion",
      7: "Catastrophe"
    };
    return titles[disasterStep] || "";
  };

  const getDisasterDescription = () => {
    const descriptions = {
      1: "Water boils rapidly. Steam voids increase reactivity.",
      2: "AZ-5 button pressed. Control rods begin inserting.",
      3: "Graphite tips displace water. Power surges to 33,000 MW!",
      4: "Fuel channels rupture. Control rods jam.",
      5: "Steam explosion destroys reactor core.",
      6: "Hydrogen explosion. Graphite fire ignites.",
      7: "Radioactive material released across Europe."
    };
    return descriptions[disasterStep] || "";
  };

  return (
    <div className="space-y-8">
      {/* Disaster Timeline */}
      <div className="text-center mb-6 sm:mb-8 px-4">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-thin mb-2">{getDisasterTitle()}</h2>
        <p className="text-sm sm:text-base text-gray-400">{getDisasterDescription()}</p>
      </div>

      {/* Reactor visualization during disaster */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-12">
        {/* Reactor */}
        <div className="relative">
          <div className="w-64 h-80 sm:w-80 sm:h-96 bg-gradient-to-b from-gray-900 to-gray-800 rounded-lg border-2 sm:border-4 border-gray-700 relative overflow-hidden">
            {/* Graphite blocks getting hot */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-8 gap-1 p-3">
              {[...Array(48)].map((_, i) => (
                <div 
                  key={i} 
                  className={`rounded transition-all duration-1000 ${
                    explosion ? 'bg-black opacity-30' :
                    disasterStep >= 4 ? 'bg-red-600 animate-pulse' :
                    disasterStep >= 3 ? 'bg-orange-500' :
                    disasterStep >= 2 ? 'bg-yellow-600' :
                    'bg-gray-600'
                  }`}
                  style={{
                    boxShadow: disasterStep >= 3 ? '0 0 20px rgba(255,0,0,0.8)' : 'none',
                    animationDelay: `${i * 0.02}s`
                  }}
                />
              ))}
            </div>

            {/* Water level dropping */}
            {!explosion && (
              <div 
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-cyan-500 to-blue-400 transition-all duration-2000"
                style={{ 
                  height: `${Math.max(0, 80 - disasterStep * 15)}%`,
                  opacity: 0.4
                }}
              />
            )}

            {/* Control rods jamming */}
            {!explosion && (
              <div className="absolute inset-0 flex justify-around items-start p-4">
                {[...Array(6)].map((_, i) => (
                  <div 
                    key={i}
                    className="relative transition-all duration-1000"
                    style={{ top: disasterStep >= 2 ? `${Math.min(40, disasterStep * 8)}%` : '0%' }}
                  >
                    <div 
                      className="w-3 bg-gradient-to-b from-purple-600 to-purple-800 rounded-t-full" 
                      style={{ height: disasterStep >= 4 ? '60px' : '120px' }} 
                    />
                    <div className="w-3 h-4 bg-yellow-600 rounded-b-full" />
                  </div>
                ))}
              </div>
            )}

            {/* Explosion effects */}
            {disasterStep >= 5 && (
              <div className="absolute inset-0">
                {/* First explosion wave */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 bg-orange-500 rounded-full opacity-60 animate-ping" />
                </div>
                {/* Second explosion */}
                {disasterStep >= 6 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-80 h-80 bg-red-600 rounded-full opacity-50 animate-ping" style={{ animationDuration: '2s' }} />
                  </div>
                )}
                {/* Fire */}
                <div className="absolute inset-0">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-6 h-20 bg-gradient-to-t from-orange-600 via-red-500 to-yellow-400 rounded-full animate-pulse"
                      style={{
                        left: `${(i * 8) + 5}%`,
                        bottom: '0',
                        animationDelay: `${i * 0.15}s`,
                        opacity: 0.8
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Radioactive symbol */}
            {disasterStep >= 6 && (
              <div className="absolute top-4 right-4 animate-pulse">
                <div className="w-16 h-16 border-4 border-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-3xl">☢️</span>
                </div>
              </div>
            )}
          </div>

          {/* Destruction effects around reactor */}
          {explosion && (
            <>
              {/* Debris */}
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-8 h-8 bg-gray-700 rounded animate-ping"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: '3s'
                  }}
                />
              ))}
            </>
          )}
        </div>

        {/* Metrics */}
        <div className="space-y-4 sm:space-y-6 w-full max-w-sm lg:max-w-none">
          {/* Power */}
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-4 sm:p-6 border border-gray-700 w-full lg:w-80">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-gray-400">POWER</span>
              <span className={`text-3xl font-bold ${
                power > 10000 ? 'text-red-500 animate-pulse' : 
                power > 3200 ? 'text-orange-500' : 
                power === 0 ? 'text-gray-500' :
                'text-green-400'
              }`}>
                {power === 0 ? 'OFFLINE' : `${power.toLocaleString()} MW`}
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${
                  power > 10000 ? 'bg-red-600' : 
                  power > 3200 ? 'bg-orange-500' : 
                  power === 0 ? 'bg-gray-900' :
                  'bg-green-500'
                }`}
                style={{ width: `${Math.min((power / 33000) * 100, 100)}%` }}
              />
            </div>
            <div className="text-xs text-gray-500 mt-2">Normal: 3,200 MW</div>
          </div>

          {/* Temperature */}
          <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-4 sm:p-6 border border-gray-700 w-full lg:w-80">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-gray-400">TEMPERATURE</span>
              <span className={`text-3xl font-bold ${
                temp > 2000 ? 'text-red-500 animate-pulse' : 
                temp > 1000 ? 'text-orange-500' : 
                temp > 500 ? 'text-yellow-500' :
                'text-blue-400'
              }`}>
                {temp}°C
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${
                  temp > 2000 ? 'bg-red-600' : 
                  temp > 1000 ? 'bg-orange-500' : 
                  temp > 500 ? 'bg-yellow-500' :
                  'bg-blue-500'
                }`}
                style={{ width: `${Math.min((temp / 3000) * 100, 100)}%` }}
              />
            </div>
            <div className="text-xs text-gray-500 mt-2">Normal: 290°C</div>
          </div>

          {/* Status */}
          <div className={`rounded-lg p-6 border-2 text-center ${
            disasterStep >= 6 ? 'bg-black border-red-500' :
            disasterStep >= 5 ? 'bg-red-900 border-red-600' :
            disasterStep >= 3 ? 'bg-orange-900 border-orange-600' :
            disasterStep >= 2 ? 'bg-yellow-900 border-yellow-600' :
            'bg-gray-800 border-gray-700'
          }`}>
            {disasterStep >= 6 && <Skull className="w-12 h-12 mx-auto mb-2 text-red-500" />}
            {disasterStep === 5 && <Flame className="w-12 h-12 mx-auto mb-2 text-orange-500 animate-pulse" />}
            {disasterStep < 5 && <AlertTriangle className="w-12 h-12 mx-auto mb-2 text-yellow-500 animate-pulse" />}
            <p className="font-bold text-lg">
              {disasterStep >= 6 ? 'CATASTROPHIC' :
               disasterStep >= 5 ? 'CORE DESTROYED' :
               disasterStep >= 3 ? 'CRITICAL' :
               disasterStep >= 2 ? 'EMERGENCY' :
               'DANGER'}
            </p>
          </div>
        </div>
      </div>

      {/* Final message */}
      {disasterStep === 7 && (
        <div className="text-center mt-12 animate-fade-in">
          <div className="bg-black bg-opacity-80 border-2 border-red-600 rounded-lg p-8 max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-4 text-red-500">The Aftermath</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              31 people died within days from acute radiation syndrome. The graphite fire burned for 10 days, 
              releasing 400 times more radioactive material than the Hiroshima bomb.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              Over 350,000 people were evacuated. A 30-kilometer exclusion zone remains today. 
              Thousands of liquidators worked to contain the disaster, many suffering long-term health effects.
            </p>
            <p className="text-gray-400 text-sm mt-6">
              This tragedy led to improved nuclear safety standards worldwide and ultimately contributed to the end of the Soviet Union.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DisasterScene;