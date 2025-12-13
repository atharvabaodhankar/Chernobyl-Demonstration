const TitleScene = ({ currentScene }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="text-center animate-fade-in px-4">
      <SceneIcon className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 mx-auto mb-6 sm:mb-8 text-blue-400 animate-pulse" />
      <h1 className="text-4xl sm:text-5xl lg:text-7xl font-thin mb-4 tracking-wider">{currentScene.title}</h1>
      <p className="text-lg sm:text-xl lg:text-2xl text-gray-400 mb-6 sm:mb-8">{currentScene.subtitle}</p>
      <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">{currentScene.description}</p>
    </div>
  );
};

export default TitleScene;