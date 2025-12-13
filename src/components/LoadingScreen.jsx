import { Atom } from 'lucide-react';

const LoadingScreen = () => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center">
        <Atom className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 text-blue-400 animate-spin" />
        <h2 className="text-2xl sm:text-3xl font-thin mb-4">Loading RBMK Experience</h2>
        <p className="text-gray-400 text-sm sm:text-base">Preparing nuclear reactor simulation...</p>
        <div className="mt-6 flex justify-center">
          <div className="flex space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;