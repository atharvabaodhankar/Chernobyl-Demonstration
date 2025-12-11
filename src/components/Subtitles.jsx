import { useState, useEffect } from 'react';

const Subtitles = ({ 
  scene, 
  disasterStep, 
  isSpeaking, 
  voiceEnabled, 
  narrationTexts, 
  disasterNarration 
}) => {
  const [currentText, setCurrentText] = useState('');
  const [showSubtitles, setShowSubtitles] = useState(false);

  useEffect(() => {
    if (scene === 7 && disasterStep > 0) {
      const narration = disasterNarration[disasterStep];
      if (narration) {
        setCurrentText(narration);
        setShowSubtitles(true);
      }
    } else {
      const narration = narrationTexts[scene];
      if (narration) {
        setCurrentText(narration.text);
        setShowSubtitles(voiceEnabled && isSpeaking);
      }
    }
  }, [scene, disasterStep, isSpeaking, voiceEnabled, narrationTexts, disasterNarration]);

  if (!showSubtitles || !currentText) return null;

  return (
    <div className="absolute bottom-32 left-0 right-0 z-20 px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-black bg-opacity-80 backdrop-blur-sm rounded-lg p-6 border border-gray-600">
          <p className="text-gray-200 text-lg leading-relaxed text-center">
            {currentText}
          </p>
          <div className="flex justify-center mt-4">
            <button
              onClick={() => setShowSubtitles(false)}
              className="text-gray-400 hover:text-gray-200 text-sm"
            >
              Hide Subtitles
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subtitles;