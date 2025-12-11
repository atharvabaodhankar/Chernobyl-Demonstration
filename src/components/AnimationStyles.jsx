const AnimationStyles = () => {
  return (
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
  );
};

export default AnimationStyles;