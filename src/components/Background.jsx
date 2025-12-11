const Background = ({ scene, disasterStep }) => {
  const getBackgroundGradient = () => {
    if (scene === 7) {
      return disasterStep >= 5 
        ? 'radial-gradient(circle at 50% 50%, #7f1d1d, #000000)'
        : 'radial-gradient(circle at 50% 50%, #92400e, #000000)';
    }
    
    const gradients = {
      0: 'radial-gradient(circle at 50% 50%, #1e293b, #000000)',
      1: 'radial-gradient(circle at 50% 50%, #7c2d12, #000000)',
      2: 'radial-gradient(circle at 50% 50%, #1e3a8a, #000000)',
      3: 'radial-gradient(circle at 50% 50%, #065f46, #000000)',
      4: 'radial-gradient(circle at 50% 50%, #065f46, #000000)',
      5: 'radial-gradient(circle at 50% 50%, #4c1d95, #000000)',
      6: 'radial-gradient(circle at 50% 50%, #1e293b, #000000)'
    };
    
    return gradients[scene] || gradients[0];
  };

  return (
    <>
      {/* Background gradient */}
      <div 
        className="absolute inset-0 transition-all duration-2000"
        style={{ background: getBackgroundGradient() }}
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
    </>
  );
};

export default Background;