import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Download, Wifi, WifiOff, MapPin, Headphones, SkipForward, SkipBack } from 'lucide-react';

interface AudioStop {
  id: string;
  title: string;
  titleLocal: string;
  location: { lat: number; lng: number };
  distance: number;
  duration: string;
  description: string;
  audioUrl: string;
  isDownloaded: boolean;
  isPlaying: boolean;
  category: 'monastery' | 'landmark' | 'culture' | 'history';
}

interface AudioGuideProps {
  isOfflineMode: boolean;
  setIsOfflineMode: (offline: boolean) => void;
  translations: any;
}

const AudioGuide: React.FC<AudioGuideProps> = ({ isOfflineMode, setIsOfflineMode, translations }) => {
  const [currentStop, setCurrentStop] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [userLocation, setUserLocation] = useState({ lat: 27.3389, lng: 88.6065 });
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(true);

  const audioStops: AudioStop[] = [
    {
      id: 'rumtek-entrance',
      title: 'Rumtek Monastery Entrance',
      titleLocal: 'རུམ་ཐེག་དགོན་པའི་སྒོ།',
      location: { lat: 27.3389, lng: 88.6065 },
      distance: 0.1,
      duration: '3:45',
      description: 'Welcome to the Golden Temple of Sikkim. Learn about its founding by the 16th Karmapa.',
      audioUrl: '/audio/rumtek-entrance.mp3',
      isDownloaded: true,
      isPlaying: false,
      category: 'monastery'
    },
    {
      id: 'main-hall',
      title: 'Main Prayer Hall',
      titleLocal: 'གཙོ་བོའི་གསོལ་འདེབས་ཁང་།',
      location: { lat: 27.3390, lng: 88.6066 },
      distance: 0.05,
      duration: '5:20',
      description: 'Discover the sacred art and daily rituals of the monastery\'s main prayer hall.',
      audioUrl: '/audio/main-hall.mp3',
      isDownloaded: true,
      isPlaying: false,
      category: 'monastery'
    },
    {
      id: 'golden-stupa',
      title: 'Golden Stupa Complex',
      titleLocal: 'གསེར་གྱི་མཆོད་རྟེན།',
      location: { lat: 27.3391, lng: 88.6067 },
      distance: 0.15,
      duration: '4:12',
      description: 'The magnificent golden stupa contains precious relics and tells stories of Buddhist philosophy.',
      audioUrl: '/audio/golden-stupa.mp3',
      isDownloaded: false,
      isPlaying: false,
      category: 'monastery'
    },
    {
      id: 'monastery-history',
      title: 'History of Sikkim Buddhism',
      titleLocal: 'སི་ཀིམ་གྱི་ནང་པའི་ལོ་རྒྱུས།',
      location: { lat: 27.3388, lng: 88.6064 },
      distance: 0.08,
      duration: '6:30',
      description: 'Journey through centuries of Buddhist heritage and the royal patronage of monasteries.',
      audioUrl: '/audio/sikkim-history.mp3',
      isDownloaded: false,
      isPlaying: false,
      category: 'history'
    },
    {
      id: 'cultural-practices',
      title: 'Living Traditions',
      titleLocal: 'འཚོ་བའི་གོམས་གཤིས།',
      location: { lat: 27.3387, lng: 88.6063 },
      distance: 0.12,
      duration: '4:45',
      description: 'Experience the daily life of monks and the cultural practices that preserve ancient wisdom.',
      audioUrl: '/audio/cultural-practices.mp3',
      isDownloaded: true,
      isPlaying: false,
      category: 'culture'
    }
  ];

  const [stops, setStops] = useState(audioStops);

  // Simulate GPS location updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate slight location changes
      setUserLocation(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.0001,
        lng: prev.lng + (Math.random() - 0.5) * 0.0001
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Auto-play logic based on proximity
  useEffect(() => {
    if (autoPlayEnabled && !currentStop) {
      const nearbyStops = stops.filter(stop => stop.distance < 0.1);
      if (nearbyStops.length > 0) {
        const closestStop = nearbyStops.reduce((closest, stop) => 
          stop.distance < closest.distance ? stop : closest
        );
        setCurrentStop(closestStop.id);
        setIsPlaying(true);
      }
    }
  }, [userLocation, autoPlayEnabled, currentStop]);

  // Progress simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentStop) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStop]);

  const getCurrentStop = () => stops.find(stop => stop.id === currentStop);

  const handlePlayPause = (stopId?: string) => {
    if (stopId && stopId !== currentStop) {
      setCurrentStop(stopId);
      setProgress(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleDownload = (stopId: string) => {
    setStops(prev => prev.map(stop => 
      stop.id === stopId ? { ...stop, isDownloaded: true } : stop
    ));
  };

  const getDistanceColor = (distance: number) => {
    if (distance < 0.1) return 'text-green-600 bg-green-100';
    if (distance < 0.2) return 'text-yellow-600 bg-yellow-100';
    return 'text-gray-600 bg-gray-100';
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'monastery': return '🏛️';
      case 'culture': return '🎭';
      case 'history': return '📜';
      default: return '📍';
    }
  };

  const currentStopData = getCurrentStop();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header Controls */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-gray-200 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Headphones className="w-6 h-6 text-green-600" />
            <h1 className="text-xl font-bold text-gray-900">Smart Audio Guide</h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setAutoPlayEnabled(!autoPlayEnabled)}
              className={`px-3 py-2 rounded-lg transition-colors ${
                autoPlayEnabled 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              Auto-Play
            </button>

            <button
              onClick={() => setIsOfflineMode(!isOfflineMode)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                isOfflineMode 
                  ? 'bg-orange-100 text-orange-700' 
                  : 'bg-blue-100 text-blue-700'
              }`}
            >
              {isOfflineMode ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
              <span>{isOfflineMode ? 'Offline' : 'Online'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Current Location */}
        <div className="mb-6 bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-4">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-gray-700">Current Location: Rumtek Monastery Complex</span>
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}</span>
            </div>
          </div>
        </div>

        {/* Audio Stops List */}
        <div className="space-y-4 mb-24">
          {stops.map((stop) => (
            <div 
              key={stop.id}
              className={`bg-white rounded-2xl shadow-lg transition-all duration-300 ${
                currentStop === stop.id ? 'ring-2 ring-green-400 shadow-xl' : 'hover:shadow-xl'
              }`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl">{getCategoryIcon(stop.category)}</div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{stop.title}</h3>
                      <p className="text-gray-600 font-serif mb-2">{stop.titleLocal}</p>
                      <p className="text-gray-700 text-sm">{stop.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    <div className={`px-2 py-1 rounded-full text-xs font-semibold ${getDistanceColor(stop.distance)}`}>
                      {(stop.distance * 1000).toFixed(0)}m away
                    </div>
                    <span className="text-xs text-gray-500">{stop.duration}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handlePlayPause(stop.id)}
                      disabled={!stop.isDownloaded && isOfflineMode}
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                        currentStop === stop.id && isPlaying
                          ? 'bg-red-500 hover:bg-red-600 text-white'
                          : 'bg-green-500 hover:bg-green-600 text-white'
                      } ${!stop.isDownloaded && isOfflineMode ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {currentStop === stop.id && isPlaying ? (
                        <Pause className="w-5 h-5" />
                      ) : (
                        <Play className="w-5 h-5 ml-0.5" />
                      )}
                    </button>

                    {currentStop === stop.id && (
                      <div className="flex items-center space-x-2">
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-green-500 transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-500">{Math.round(progress)}%</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    {!stop.isDownloaded && (
                      <button
                        onClick={() => handleDownload(stop.id)}
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                    
                    {stop.isDownloaded && (
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Audio Player Controls (Fixed Bottom) */}
      {currentStopData && (
        <div className="fixed bottom-20 left-0 right-0 z-30 p-4">
          <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border">
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 truncate">{currentStopData.title}</h4>
                  <p className="text-sm text-gray-600 truncate">{currentStopData.titleLocal}</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 text-gray-600 hover:text-gray-900"
                  >
                    {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      const newVolume = parseFloat(e.target.value);
                      setVolume(newVolume);
                      setIsMuted(newVolume === 0);
                    }}
                    className="w-20"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-center space-x-6">
                <button className="p-2 text-gray-600 hover:text-gray-900">
                  <SkipBack className="w-6 h-6" />
                </button>
                
                <button
                  onClick={() => handlePlayPause()}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                    isPlaying
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : 'bg-green-500 hover:bg-green-600 text-white'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6 ml-0.5" />
                  )}
                </button>
                
                <button className="p-2 text-gray-600 hover:text-gray-900">
                  <SkipForward className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mt-3">
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AudioGuide;