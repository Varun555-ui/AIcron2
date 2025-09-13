# 🌌 Space Clock - React Native App

A beautiful space-themed clock app with animated stars, ripple effects, and multiple time features.

## ✨ Features

- **🌌 Space Theme**: Complete black background with animated twinkling stars
- **🌊 Touch Ripples**: Beautiful wave effects when touching the screen
- **⏰ Clock**: Real-time display in AM/PM format
- **🔔 Alarm**: Set any time with 8 built-in alarm sounds
- **⏱️ Stopwatch**: Start from zero with proper controls
- **⏰ Timer**: Set any duration in seconds/minutes/hours
- **📅 Calendar**: Month and date display
- **🎵 Sound System**: Built-in alarm sounds
- **🎤 Voice Assistant Ready**: Easy to add voice commands

## 🚀 Quick Start

### Prerequisites
- Node.js (>= 16)
- React Native CLI
- Android Studio (for Android development)
- Java Development Kit (JDK)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Built-in Alarm Sounds:**
   - 8 different alarm sound patterns included
   - No external files needed
   - Tap "Choose Alarm Sound" to preview and select

3. **Run on Android:**
   ```bash
   npx react-native run-android
   ```

4. **Run on iOS:**
   ```bash
   npx react-native run-ios
   ```

## 📱 App Structure

### Tabs Available:
1. **ALARM** - Set alarm time with HH:MM format + 8 built-in sounds
2. **CLOCK** - Current time display (default view)
3. **STOPWATCH** - Start/Stop/Reset functionality
4. **TIMER** - Set countdown timer
5. **MONTHS** - Calendar view

### Built-in Alarm Sounds:
- 🔔 **Classic Bell** - Traditional alarm pattern
- 📢 **Beep Beep** - Quick beeping sounds
- 🎵 **Soft Chime** - Gentle chime pattern
- 🚨 **Urgent Alert** - Fast urgent pattern
- 🌸 **Gentle Wake** - Slow gentle pattern
- 💻 **Digital Tone** - Modern digital beeps
- 🌿 **Nature Sound** - Slow nature-like pattern
- 🌌 **Space Alert** - Space-themed pattern

### Key Components:
- `App.js` - Main application with all features
- `package.json` - Dependencies and scripts
- `android/` - Android-specific configuration
- `index.js` - App entry point

## 🎨 Design Features

- **Space Background**: Deep black gradient with animated stars
- **Touch Effects**: Ripple animations on screen touch
- **Modern UI**: Clean, minimalist design with space icons
- **Responsive**: Works on all screen sizes
- **Smooth Animations**: 80+ twinkling stars and touch ripples

## 🔧 Technical Details

### Dependencies:
- `react-native-sound` - Audio playback
- `react-native-linear-gradient` - Gradient backgrounds
- `react-native` - Core framework

### Performance:
- Optimized animations using `useNativeDriver: true`
- Efficient state management with React hooks
- Minimal bundle size

## 🎤 Adding Voice Assistant

The app is structured to easily add voice commands:

```javascript
// Example: Add voice recognition
import Voice from '@react-native-voice/voice';

// Add voice commands to each tab
const handleVoiceCommand = (command) => {
  switch(command) {
    case 'set alarm':
      setActiveTab('alarm');
      break;
    case 'start stopwatch':
      setActiveTab('stopwatch');
      startStopwatch();
      break;
    // Add more commands...
  }
};
```

## 🐛 Troubleshooting

### Common Issues:

1. **Sound not playing:**
   - Ensure `alarm.mp3` is in `android/app/src/main/res/raw/`
   - Check file permissions

2. **Build errors:**
   - Run `cd android && ./gradlew clean`
   - Then `npx react-native run-android`

3. **Metro bundler issues:**
   - Run `npx react-native start --reset-cache`

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Enjoy your space-themed clock app! 🌌⏰**
