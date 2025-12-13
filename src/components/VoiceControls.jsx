import { Volume2, VolumeX, Mic, MicOff } from 'lucide-react';

const VoiceControls = ({ 
  isSupported, 
  isSpeaking, 
  voiceEnabled, 
  setVoiceEnabled, 
  voices, 
  selectedVoice, 
  setSelectedVoice,
  onStop 
}) => {
  if (!isSupported) {
    return (
      <div className="absolute top-6 left-6 z-30 px-4 py-2 bg-red-900 bg-opacity-50 rounded-lg backdrop-blur-sm border border-red-600">
        <div className="flex items-center gap-2 text-red-300">
          <MicOff size={16} />
          <span className="text-sm">Speech not supported</span>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-30 space-y-2 sm:space-y-3">
      {/* Voice Toggle */}
      <button
        onClick={() => {
          if (isSpeaking) onStop();
          setVoiceEnabled(!voiceEnabled);
        }}
        className={`px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-lg backdrop-blur-sm transition-all border flex items-center gap-2 ${
          voiceEnabled 
            ? 'bg-green-900 bg-opacity-50 border-green-600 text-green-300' 
            : 'bg-gray-900 bg-opacity-50 border-gray-600 text-gray-300'
        }`}
      >
        {voiceEnabled ? <Volume2 size={14} className="sm:w-4 sm:h-4" /> : <VolumeX size={14} className="sm:w-4 sm:h-4" />}
        <span className="hidden sm:inline">
          {voiceEnabled ? 'Voice On' : 'Voice Off'}
        </span>
      </button>

      {/* Voice Selection - Hidden on mobile */}
      {voiceEnabled && voices.length > 0 && (
        <select
          value={selectedVoice?.name || ''}
          onChange={(e) => {
            const voice = voices.find(v => v.name === e.target.value);
            setSelectedVoice(voice);
          }}
          className="hidden sm:block w-full max-w-xs px-3 py-2 bg-gray-900 bg-opacity-80 border border-gray-600 rounded-lg text-gray-300 text-sm backdrop-blur-sm"
        >
          {voices
            .filter(voice => voice.lang.startsWith('en'))
            .map((voice) => (
              <option key={voice.name} value={voice.name}>
                {voice.name.length > 20 ? voice.name.substring(0, 20) + '...' : voice.name}
              </option>
            ))}
        </select>
      )}

      {/* Speaking Indicator */}
      {isSpeaking && (
        <div className="px-3 sm:px-4 py-2 bg-blue-900 bg-opacity-50 rounded-lg backdrop-blur-sm border border-blue-600">
          <div className="flex items-center gap-2 text-blue-300">
            <Mic size={14} className="sm:w-4 sm:h-4 animate-pulse" />
            <span className="text-xs sm:text-sm">Speaking...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceControls;