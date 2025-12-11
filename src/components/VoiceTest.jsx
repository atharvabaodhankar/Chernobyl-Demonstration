import { useSpeech } from '../hooks/useSpeech';

const VoiceTest = () => {
  const { isSupported, isSpeaking, speak, stop } = useSpeech();

  const testVoice = () => {
    speak("Welcome to the RBMK reactor experience. Voice-over is now working perfectly!");
  };

  if (!isSupported) {
    return (
      <div className="p-4 bg-red-100 border border-red-400 rounded">
        <p className="text-red-700">Speech synthesis is not supported in this browser.</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-blue-100 border border-blue-400 rounded">
      <h3 className="text-blue-800 font-bold mb-2">Voice Test</h3>
      <div className="space-x-2">
        <button 
          onClick={testVoice}
          disabled={isSpeaking}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {isSpeaking ? 'Speaking...' : 'Test Voice'}
        </button>
        <button 
          onClick={stop}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Stop
        </button>
      </div>
    </div>
  );
};

export default VoiceTest;