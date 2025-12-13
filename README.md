# RBMK Reactor Cinematic Experience

An interactive educational visualization of the RBMK nuclear reactor and the Chernobyl disaster, built with React and Tailwind CSS.

## Features

- **8 Interactive Scenes**: From reactor basics to the catastrophic events of April 26, 1986
- **Professional Voice-Over**: Immersive narration using Web Speech API with multiple voice options
- **Smart Auto-Play**: Waits for speech completion before advancing scenes
- **Smooth Animations**: Neutron flows, steam bubbles, spinning turbines, and explosion effects
- **Real-time Metrics**: Power and temperature monitoring during the disaster sequence
- **Fully Responsive**: Optimized for mobile, tablet, and desktop with adaptive layouts
- **Performance Optimized**: Reduced animations on mobile for better performance
- **Accessibility Features**: Subtitles, voice controls, and keyboard navigation
- **Cross-Browser Compatible**: Works on all modern browsers with graceful fallbacks

## Project Structure

The project has been refactored into a clean, modular architecture:

```
src/
├── components/
│   ├── Background.jsx          # Dynamic background gradients and particles
│   ├── Navigation.jsx          # Scene navigation controls
│   ├── VoiceControls.jsx       # Voice-over controls and settings
│   ├── Subtitles.jsx           # Accessibility subtitles
│   ├── AnimationStyles.jsx     # CSS keyframe animations
│   └── scenes/
│       ├── TitleScene.jsx      # Welcome screen
│       ├── UraniumFuelScene.jsx
│       ├── GraphiteModeratorScene.jsx
│       ├── WaterCoolantScene.jsx
│       ├── PowerGenerationScene.jsx
│       ├── ControlRodsScene.jsx
│       └── DisasterScene.jsx   # Chernobyl disaster simulation
├── hooks/
│   ├── useAnimations.js        # Neutron and steam animations
│   ├── useDisaster.js          # Disaster progression logic
│   └── useSpeech.js            # Text-to-speech functionality
├── data/
│   ├── scenes.js              # Scene configuration data
│   └── narration.js           # Voice-over scripts and timing
├── RBMKCinematic.jsx          # Main component orchestrator
└── App.jsx                    # Application entry point
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** to `http://localhost:5173`

## Technologies Used

- **React 19** - Component framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling and animations
- **Lucide React** - Icon library

## Educational Content

The experience covers:
- Nuclear fission basics
- RBMK reactor design and components
- How nuclear power generation works
- The specific design flaws that led to Chernobyl
- Timeline of the disaster events
- Historical impact and aftermath

## Architecture Benefits

The refactored modular structure provides:
- **Maintainability**: Each scene is a separate component
- **Reusability**: Shared components and hooks
- **Performance**: Optimized animations and state management
- **Scalability**: Easy to add new scenes or features
- **Testing**: Components can be tested in isolation

## Voice-Over & Navigation

- **Professional Narration**: Each scene includes detailed voice-over explanation
- **Smart Timing**: Auto-play waits for speech completion before advancing
- **Voice Controls**: Toggle voice on/off, select different voices (desktop)
- **Manual Control**: Use progress dots or Next button
- **Subtitles**: Real-time subtitles for accessibility
- **Responsive Navigation**: Optimized layouts for mobile and desktop

## Responsive Design

- **Mobile First**: Touch-friendly controls and optimized layouts
- **Adaptive Animations**: Reduced particle count on mobile for performance
- **Flexible Typography**: Scales from mobile (text-sm) to desktop (text-7xl)
- **Smart Navigation**: Stacked layout on mobile, horizontal on desktop
- **Performance**: Optimized animations and reduced complexity on smaller screens

## Voice Features

- **Web Speech API**: Uses browser's built-in text-to-speech
- **Multiple Voices**: Choose from available system voices (desktop)
- **Promise-Based**: Proper async handling for speech completion
- **Disaster Narration**: Special commentary during the Chernobyl sequence
- **Accessibility**: Subtitles and voice controls for all users

## Development

Built with modern React patterns:
- Functional components with hooks
- Custom hooks for complex logic
- Component composition
- Separation of concerns
- Clean, readable code structure