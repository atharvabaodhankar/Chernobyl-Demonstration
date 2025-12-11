import React, { useState, useEffect } from 'react';
import { ChevronRight, Zap, Wind, Shield, Atom, AlertTriangle, Flame, Skull } from 'lucide-react';

const RBMKCinematic = () => {
  const [scene, setScene] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [neutronPositions, setNeutronPositions] = useState([]);
  const [steamBubbles, setSteamBubbles] = useState([]);
  const [disasterStep, setDisasterStep] = useState(0);
  const [power, setPower] = useState(3200);
  const [temp, setTemp] = useState(290);
  const [explosion, setExplosion] = useState(false);

  useEffect(() => {
    if (autoPlay && scene < 7) {
      const timer = setTimeout(() => setScene(scene + 1), 5000);
      return () => clearTimeout(timer);
    }
  }, [scene, autoPlay]);

  // Disaster animation
  useEffect(() => {
    if (scene === 7 && disasterStep < 8) {
      const timer = setTimeout(() => {
        setDisasterStep(disasterStep + 1);
        // Update metrics based on disaster progression
        if (disasterStep === 0) { setPower(200); setTemp(295); }
        if (disasterStep === 1) { setPower(530); setTemp(340); }
        if (disasterStep === 2) { setPower(3300); setTemp(380); }
        if (disasterStep === 3) { setPower(33000); setTemp(1200); }
        if (disasterStep === 4) { setPower(33000); setTemp(2000); }
        if (disasterStep === 5) { setExplosion(true); setPower(0); setTemp(2800); }
        if (disasterStep === 6) { setTemp(3000); }
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [scene, disasterStep]);

  useEffect(() => {
    // Animate neutrons
    const interval = setInterval(() => {
      if (scene >= 2) {
        setNeutronPositions(prev => {
          const newPositions = prev.length < 8 ? 
            [...prev, { x: Math.random() * 100, y: -5, id: Date.now() + Math.random() }] : prev;
          return newPositions.map(n => ({
            ...n,
            y: n.y + 2,
          })).filter(n => n.y < 105);
        });
      }
    }, 300);
    return () => clearInterval(interval);
  }, [scene]);

  useEffect(() => {
    // Animate steam
    const interval = setInterval(() => {
      if (scene >= 4) {
        setSteamBubbles(prev => {
          const newBubbles = prev.length < 12 ? 
            [...prev, { x: Math.random() * 100, y: 100, id: Date.now() + Math.random() }] : prev;
          return newBubbles.map(b => ({
            ...b,
            y: b.y - 1.5,
          })).filter(b => b.y > -5);
        });
      }
    }, 200);
    return () => clearInterval(interval);
  }, [scene]);

  const scenes = [
    {
      title: "Welcome to the RBMK",
      subtitle: "Reaktor Bolshoy Moshchnosti Kanalnyy",
      description: "A Soviet-designed nuclear reactor that powered cities and changed history. Let's explore how it works.",
      icon: Atom
    },
    {
      title: "The Heart: Uranium Fuel",
      subtitle: "Where it all begins",
      description: "Deep inside, uranium-235 atoms split apart in nuclear fission, releasing enormous energy and fast neutrons.",
      icon: Zap
    },
    {
      title: "The Moderator: Graphite",
      subtitle: "Slowing down for success",
      description: "1,700 tons of graphite blocks slow down fast neutrons. Slower neutrons are much better at causing more fission.",
      icon: Shield
    },
    {
      title: "The Coolant: Water",
      subtitle: "Capturing the heat",
      description: "Water flows through 1,600 pressure tubes, absorbing heat from the fuel and turning into steam.",
      icon: Wind
    },
    {
      title: "Power Generation",
      subtitle: "From core to grid",
      description: "Superheated steam drives massive turbines, generating 3,200 MW of electricity—enough to power a million homes.",
      icon: Zap
    },
    {
      title: "Control Rods",
      subtitle: "The conductor's baton",
      description: "211 boron carbide rods absorb neutrons to control the reaction. Insert them to slow down, withdraw to speed up.",
      icon: Shield
    },
    {
      title: "The Complete System",
      subtitle: "A delicate balance",
      description: "Fuel creates neutrons. Graphite slows them. Water cools the reaction. Control rods maintain equilibrium.",
      icon: Atom
    },
    {
      title: "April 26, 1986",
      subtitle: "When everything went wrong",
      description: "Now witness what happened when this delicate balance was broken...",
      icon: AlertTriangle
    }
  ];

  const currentScene = scenes[scene];
  const SceneIcon = currentScene.icon;

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Main Content */}
      <div className="relative h-screen flex items-center justify-center">
        {/* Background gradient that changes with scene */}
        <div 
          className="absolute inset-0 transition-all duration-2000"
          style={{
            background: scene === 0 ? 'radial-gradient(circle at 50% 50%, #1e293b, #000000)' :
                       scene === 1 ? 'radial-gradient(circle at 50% 50%, #7c2d12, #000000)' :
                       scene === 2 ? 'radial-gradient(circle at 50% 50%, #1e3a8a, #000000)' :
                       scene === 3 || scene === 4 ? 'radial-gradient(circle at 50% 50%, #065f46, #000000)' :
                       scene === 5 ? 'radial-gradient(circle at 50% 50%, #4c1d95, #000000)' :
                       'radial-gradient(circle at 50% 50%, #1e293b, #000000)'
          }}
        />

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden opacity-30">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>

        {/* Main visualization */}
        <div className="relative z-10 w-full max-w-6xl px-8">
          {/* Scene 0: Title */}
          {scene === 0 && (
            <div className="text-center animate-fade-in">
              <SceneIcon className="w-32 h-32 mx-auto mb-8 text-blue-400 animate-pulse" />
              <h1 className="text-7xl font-thin mb-4 tracking-wider">{currentScene.title}</h1>
              <p className="text-2xl text-gray-400 mb-8">{currentScene.subtitle}</p>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">{currentScene.description}</p>
            </div>
          )}

          {/* Scene 1: Uranium Fuel */}
          {scene === 1 && (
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
          )}  
        {/* Scene 2: Graphite Moderator */}
          {scene === 2 && (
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
          )}

          {/* Scene 3: Water Coolant */}
          {scene === 3 && (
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
          )}

          {/* Scene 4: Power Generation */}
          {scene === 4 && (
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
          )}

          {/* Scene 5: Control Rods */}
          {scene === 5 && (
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
          )}          {
/* Scene 7: Chernobyl Disaster */}
          {scene === 7 && (
            <div className="animate-fade-in">
              {disasterStep === 0 && (
                <div className="text-center">
                  <AlertTriangle className="w-32 h-32 mx-auto mb-8 text-red-500 animate-pulse" />
                  <h2 className="text-6xl font-thin mb-4 text-red-500">{currentScene.title}</h2>
                  <p className="text-2xl text-gray-400 mb-8">{currentScene.subtitle}</p>
                  <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">{currentScene.description}</p>
                  <div className="mt-8 text-gray-500 text-sm">01:23:40 AM</div>
                </div>
              )}

              {disasterStep >= 1 && (
                <div className="space-y-8">
                  {/* Disaster Timeline */}
                  <div className="text-center mb-8">
                    <h2 className="text-4xl font-thin mb-2">
                      {disasterStep === 1 && "Power Surge Begins"}
                      {disasterStep === 2 && "Emergency Shutdown"}
                      {disasterStep === 3 && "Reactivity Spike"}
                      {disasterStep === 4 && "Fuel Rupture"}
                      {disasterStep === 5 && "First Explosion"}
                      {disasterStep === 6 && "Second Explosion"}
                      {disasterStep === 7 && "Catastrophe"}
                    </h2>
                    <p className="text-gray-400">
                      {disasterStep === 1 && "Water boils rapidly. Steam voids increase reactivity."}
                      {disasterStep === 2 && "AZ-5 button pressed. Control rods begin inserting."}
                      {disasterStep === 3 && "Graphite tips displace water. Power surges to 33,000 MW!"}
                      {disasterStep === 4 && "Fuel channels rupture. Control rods jam."}
                      {disasterStep === 5 && "Steam explosion destroys reactor core."}
                      {disasterStep === 6 && "Hydrogen explosion. Graphite fire ignites."}
                      {disasterStep === 7 && "Radioactive material released across Europe."}
                    </p>
                  </div>

                  {/* Reactor visualization during disaster */}
                  <div className="flex items-center justify-center gap-12">
                    {/* Reactor */}
                    <div className="relative">
                      <div className="w-80 h-96 bg-gradient-to-b from-gray-900 to-gray-800 rounded-lg border-4 border-gray-700 relative overflow-hidden">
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
                    <div className="space-y-6">
                      {/* Power */}
                      <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-6 border border-gray-700 w-80">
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
                      <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-lg p-6 border border-gray-700 w-80">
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
              )}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="absolute bottom-12 left-0 right-0 z-20">
          <div className="max-w-4xl mx-auto flex items-center justify-between px-8">
            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className="px-6 py-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full backdrop-blur-sm transition-all border border-white border-opacity-20"
            >
              {autoPlay ? 'Pause' : 'Play'}
            </button>

            {/* Progress dots */}
            <div className="flex gap-3">
              {scenes.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setScene(i)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    i === scene ? 'bg-white w-8' : 'bg-white bg-opacity-30 hover:bg-opacity-50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setScene(Math.min(scene + 1, scenes.length - 1))}
              disabled={scene === scenes.length - 1}
              className="px-6 py-3 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full backdrop-blur-sm transition-all border border-white border-opacity-20 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
            >
              Next
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes flow {
          0% { transform: translateY(0); }
          100% { transform: translateY(100%); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes rodMove {
          0%, 100% { top: 10%; }
          50% { top: 40%; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default RBMKCinematic;