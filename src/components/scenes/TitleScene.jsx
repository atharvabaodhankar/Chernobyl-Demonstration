const TitleScene = ({ currentScene }) => {
  const SceneIcon = currentScene.icon;
  
  return (
    <div className="text-center animate-fade-in">
      <SceneIcon className="w-32 h-32 mx-auto mb-8 text-blue-400 animate-pulse" />
      <h1 className="text-7xl font-thin mb-4 tracking-wider">{currentScene.title}</h1>
      <p className="text-2xl text-gray-400 mb-8">{currentScene.subtitle}</p>
      <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">{currentScene.description}</p>
    </div>
  );
};

export default TitleScene;