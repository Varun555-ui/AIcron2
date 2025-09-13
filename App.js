import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert,
  TextInput,
  Modal,
  Vibration,
} from 'react-native';
import Sound from 'react-native-sound';
import LinearGradient from 'react-native-linear-gradient';
import { Audio } from 'react-native';

const { width, height } = Dimensions.get('window');

const App = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('clock');
  const [alarmTime, setAlarmTime] = useState('');
  const [alarmSet, setAlarmSet] = useState(false);
  const [stopwatchTime, setStopwatchTime] = useState(0);
  const [stopwatchRunning, setStopwatchRunning] = useState(false);
  const [timerTime, setTimerTime] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [showTimerModal, setShowTimerModal] = useState(false);
  const [timerInput, setTimerInput] = useState('');
  const [selectedAlarmSound, setSelectedAlarmSound] = useState('classic');
  const [showSoundModal, setShowSoundModal] = useState(false);
  
  const starAnimations = useRef([]);
  const rippleAnimations = useRef([]);
  const sound = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      checkAlarm();
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    initializeStars();
    initializeSound();
  }, []);

  const initializeStars = () => {
    starAnimations.current = Array.from({ length: 80 }, () => new Animated.Value(0));
    starAnimations.current.forEach((anim, index) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: 2000 + Math.random() * 4000,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 2000 + Math.random() * 4000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  };

  // Built-in alarm sounds
  const alarmSounds = {
    classic: { name: '🔔 Classic Bell', pattern: [0, 500, 200, 500, 200, 500] },
    beep: { name: '📢 Beep Beep', pattern: [0, 300, 100, 300, 100, 300, 100, 300] },
    chime: { name: '🎵 Soft Chime', pattern: [0, 200, 100, 200, 100, 200, 100, 200, 100, 200] },
    urgent: { name: '🚨 Urgent Alert', pattern: [0, 100, 50, 100, 50, 100, 50, 100, 50, 100] },
    gentle: { name: '🌸 Gentle Wake', pattern: [0, 800, 200, 800, 200, 800] },
    digital: { name: '💻 Digital Tone', pattern: [0, 150, 50, 150, 50, 150, 50, 150, 50, 150] },
    nature: { name: '🌿 Nature Sound', pattern: [0, 1000, 500, 1000, 500, 1000] },
    space: { name: '🌌 Space Alert', pattern: [0, 400, 200, 400, 200, 400, 200, 400] }
  };

  const initializeSound = () => {
    // Initialize with default sound
    console.log('Alarm sounds initialized');
  };

  const checkAlarm = () => {
    if (alarmSet && alarmTime) {
      const now = new Date();
      const alarm = new Date();
      const [hours, minutes] = alarmTime.split(':');
      alarm.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      if (now.getHours() === alarm.getHours() && now.getMinutes() === alarm.getMinutes() && now.getSeconds() === 0) {
        playAlarm();
      }
    }
  };

  const playAlarm = () => {
    // Play selected alarm sound pattern
    const soundPattern = alarmSounds[selectedAlarmSound].pattern;
    Vibration.vibrate(soundPattern);
    
    Alert.alert('🌌 ALARM!', `Wake up, space traveler!\n\nSound: ${alarmSounds[selectedAlarmSound].name}`);
  };

  const playSoundPreview = (soundKey) => {
    const soundPattern = alarmSounds[soundKey].pattern;
    Vibration.vibrate(soundPattern);
  };

  const createRipple = (event) => {
    const { pageX, pageY } = event.nativeEvent;
    const ripple = new Animated.Value(0);
    rippleAnimations.current.push(ripple);
    
    Animated.timing(ripple, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start(() => {
      rippleAnimations.current = rippleAnimations.current.filter(anim => anim !== ripple);
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatStopwatch = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startStopwatch = () => {
    setStopwatchRunning(!stopwatchRunning);
  };

  const resetStopwatch = () => {
    setStopwatchTime(0);
    setStopwatchRunning(false);
  };

  useEffect(() => {
    let interval;
    if (stopwatchRunning) {
      interval = setInterval(() => {
        setStopwatchTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [stopwatchRunning]);

  const startTimer = () => {
    const seconds = parseInt(timerInput) || 0;
    setTimerTime(seconds);
    setTimerRunning(true);
    setShowTimerModal(false);
  };

  useEffect(() => {
    let interval;
    if (timerRunning && timerTime > 0) {
      interval = setInterval(() => {
        setTimerTime(prev => {
          if (prev <= 1) {
            setTimerRunning(false);
            playAlarm();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerTime]);

  const renderStars = () => {
    return starAnimations.current.map((anim, index) => (
      <Animated.View
        key={index}
        style={[
          styles.star,
          {
            left: Math.random() * width,
            top: Math.random() * height,
            opacity: anim,
            transform: [{ scale: anim }],
          },
        ]}
      />
    ));
  };

  const renderRipples = () => {
    return rippleAnimations.current.map((anim, index) => (
      <Animated.View
        key={index}
        style={[
          styles.ripple,
          {
            opacity: anim.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 0],
            }),
            transform: [
              {
                scale: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 4],
                }),
              },
            ],
          },
        ]}
      />
    ));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'clock':
        return (
          <View style={styles.contentContainer}>
            <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
            <Text style={styles.dateText}>
              {currentTime.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </Text>
          </View>
        );
      
      case 'alarm':
        return (
          <View style={styles.contentContainer}>
            <Text style={styles.titleText}>🌌 Set Alarm</Text>
            <TextInput
              style={styles.timeInput}
              placeholder="HH:MM"
              value={alarmTime}
              onChangeText={setAlarmTime}
              placeholderTextColor="#666"
            />
            <TouchableOpacity
              style={[styles.button, styles.buttonActive]}
              onPress={() => setShowSoundModal(true)}
            >
              <Text style={styles.buttonText}>
                🎵 {alarmSounds[selectedAlarmSound].name}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, alarmSet ? styles.buttonActive : styles.buttonInactive]}
              onPress={() => setAlarmSet(!alarmSet)}
            >
              <Text style={styles.buttonText}>
                {alarmSet ? '🔔 Alarm ON' : '🔕 Alarm OFF'}
              </Text>
            </TouchableOpacity>
          </View>
        );
      
      case 'stopwatch':
        return (
          <View style={styles.contentContainer}>
            <Text style={styles.timeText}>{formatStopwatch(stopwatchTime)}</Text>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.buttonActive]}
                onPress={startStopwatch}
              >
                <Text style={styles.buttonText}>
                  {stopwatchRunning ? '⏹️ STOP' : '▶️ START'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.buttonInactive]}
                onPress={resetStopwatch}
              >
                <Text style={styles.buttonText}>🔄 RESET</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      
      case 'timer':
        return (
          <View style={styles.contentContainer}>
            <Text style={styles.timeText}>{formatStopwatch(timerTime)}</Text>
            <TouchableOpacity
              style={[styles.button, styles.buttonActive]}
              onPress={() => setShowTimerModal(true)}
            >
              <Text style={styles.buttonText}>⏰ SET TIMER</Text>
            </TouchableOpacity>
            {timerRunning && (
              <TouchableOpacity
                style={[styles.button, styles.buttonInactive]}
                onPress={() => setTimerRunning(false)}
              >
                <Text style={styles.buttonText}>⏹️ STOP</Text>
              </TouchableOpacity>
            )}
          </View>
        );
      
      case 'months':
        return (
          <View style={styles.contentContainer}>
            <Text style={styles.titleText}>📅 Calendar</Text>
            <Text style={styles.dateText}>
              {currentTime.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long'
              })}
            </Text>
            <Text style={styles.dateText}>
              {currentTime.toLocaleDateString('en-US', {
                weekday: 'long',
                day: 'numeric'
              })}
            </Text>
          </View>
        );
      
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      <TouchableOpacity
        style={styles.touchArea}
        activeOpacity={1}
        onPress={createRipple}
      >
        <LinearGradient
          colors={['#000000', '#0a0a0a', '#000000']}
          style={styles.background}
        >
          {renderStars()}
          {renderRipples()}
          
          <View style={styles.tabContainer}>
            {['alarm', 'clock', 'stopwatch', 'timer', 'months'].map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.tab,
                  activeTab === tab && styles.activeTab
                ]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText
                ]}>
                  {tab.toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          {renderContent()}
        </LinearGradient>
      </TouchableOpacity>

      <Modal
        visible={showTimerModal}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>⏰ Set Timer</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Seconds"
              value={timerInput}
              onChangeText={setTimerInput}
              keyboardType="numeric"
              placeholderTextColor="#666"
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.button, styles.buttonInactive]}
                onPress={() => setShowTimerModal(false)}
              >
                <Text style={styles.buttonText}>❌ CANCEL</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.buttonActive]}
                onPress={startTimer}
              >
                <Text style={styles.buttonText}>▶️ START</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={showSoundModal}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>🎵 Choose Alarm Sound</Text>
            <View style={styles.soundList}>
              {Object.keys(alarmSounds).map((soundKey) => (
                <TouchableOpacity
                  key={soundKey}
                  style={[
                    styles.soundItem,
                    selectedAlarmSound === soundKey && styles.selectedSoundItem
                  ]}
                  onPress={() => {
                    setSelectedAlarmSound(soundKey);
                    playSoundPreview(soundKey);
                  }}
                >
                  <Text style={[
                    styles.soundItemText,
                    selectedAlarmSound === soundKey && styles.selectedSoundItemText
                  ]}>
                    {alarmSounds[soundKey].name}
                  </Text>
                  {selectedAlarmSound === soundKey && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              style={[styles.button, styles.buttonActive]}
              onPress={() => setShowSoundModal(false)}
            >
              <Text style={styles.buttonText}>✅ SELECT</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  touchArea: {
    flex: 1,
  },
  background: {
    flex: 1,
    position: 'relative',
  },
  star: {
    position: 'absolute',
    width: 3,
    height: 3,
    backgroundColor: '#ffffff',
    borderRadius: 1.5,
    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  ripple: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 20,
    paddingHorizontal: 10,
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  activeTab: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderColor: 'rgba(255,255,255,0.5)',
  },
  tabText: {
    color: '#666',
    fontSize: 11,
    fontWeight: 'bold',
  },
  activeTabText: {
    color: '#ffffff',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  timeText: {
    fontSize: 52,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: '#ffffff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  dateText: {
    fontSize: 20,
    color: '#cccccc',
    textAlign: 'center',
    marginBottom: 10,
  },
  titleText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 30,
    textAlign: 'center',
  },
  timeInput: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: '#ffffff',
    fontSize: 28,
    padding: 20,
    borderRadius: 15,
    marginBottom: 25,
    textAlign: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    width: '80%',
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 35,
    borderRadius: 30,
    marginVertical: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  buttonActive: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderColor: 'rgba(255,255,255,0.6)',
  },
  buttonInactive: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderColor: 'rgba(255,255,255,0.2)',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1a1a1a',
    padding: 40,
    borderRadius: 25,
    width: '85%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 25,
  },
  modalInput: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: '#ffffff',
    fontSize: 24,
    padding: 20,
    borderRadius: 15,
    marginBottom: 25,
    textAlign: 'center',
    width: '100%',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  soundList: {
    width: '100%',
    maxHeight: 300,
    marginBottom: 20,
  },
  soundItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginVertical: 5,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  selectedSoundItem: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderColor: 'rgba(255,255,255,0.5)',
  },
  soundItemText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
  },
  selectedSoundItemText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  checkmark: {
    color: '#00ff00',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default App;
