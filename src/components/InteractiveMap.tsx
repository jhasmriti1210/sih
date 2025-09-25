import React, { useState, useEffect } from 'react';
import { MapPin, Star, Award, Navigation, Zap, Eye } from 'lucide-react';

interface Monastery {
  id: string;
  name: string;
  nameLocal: string;
  x: number;
  y: number;
  discovered: boolean;
  proximity: boolean;
  significance: 'high' | 'medium' | 'low';
  era: string;
  description: string;
  rewards: number;
}

interface InteractiveMapProps {
  userTokens: number;
  setUserTokens: (tokens: number) => void;
  translations: any;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ userTokens, setUserTokens, translations }) => {
  const [selectedMonastery, setSelectedMonastery] = useState<Monastery | null>(null);
  const [userPosition, setUserPosition] = useState({ x: 50, y: 70 });
  const [discoveredCount, setDiscoveredCount] = useState(0);
  const [showParticles, setShowParticles] = useState<string | null>(null);

  const monasteries: Monastery[] = [
    {
      id: 'rumtek',
      name: 'Rumtek Monastery',
      nameLocal: 'རུམ་ཐེག་དགོན་པ།',
      x: 45,
      y: 60,
      discovered: true,
      proximity: true,
      significance: 'high',
      era: '16th Century',
      description: 'The Golden Temple of Sikkim, seat of the Karmapa',
      rewards: 50
    },
    {
      id: 'pemayangtse',
      name: 'Pemayangtse Monastery',
      nameLocal: 'པད་མ་ཡང་རྩེ་དགོན་པ།',
      x: 25,
      y: 40,
      discovered: false,
      proximity: false,
      significance: 'high',
      era: '17th Century',
      description: 'Perfect Sublime Lotus monastery of the Nyingma school',
      rewards: 60
    },
    {
      id: 'tashiding',
      name: 'Tashiding Monastery',
      nameLocal: 'བཀྲ་ཤིས་སྡིང་དགོན་པ།',
      x: 35,
      y: 30,
      discovered: true,
      proximity: false,
      significance: 'medium',
      era: '15th Century',
      description: 'Sacred hill monastery blessed by Guru Padmasambhava',
      rewards: 40
    },
    {
      id: 'enchey',
      name: 'Enchey Monastery',
      nameLocal: 'ཨེན་ཅེའི་དགོན་པ།',
      x: 60,
      y: 55,
      discovered: false,
      proximity: true,
      significance: 'medium',
      era: '19th Century',
      description: 'Solitary temple above Gangtok',
      rewards: 35
    },
    {
      id: 'dubdi',
      name: 'Dubdi Monastery',
      nameLocal: 'སྡུབ་སྡེ་དགོན་པ།',
      x: 20,
      y: 50,
      discovered: false,
      proximity: false,
      significance: 'high',
      era: '17th Century',
      description: 'First monastery built in Sikkim',
      rewards: 70
    }
  ];

  const getProximity = (monastery: Monastery) => {
    const distance = Math.sqrt(
      Math.pow(monastery.x - userPosition.x, 2) + 
      Math.pow(monastery.y - userPosition.y, 2)
    );
    return distance < 15;
  };

  const handleMonasteryClick = (monastery: Monastery) => {
    const isInProximity = getProximity(monastery);
    
    if (isInProximity && !monastery.discovered) {
      // Discovery logic
      monastery.discovered = true;
      setUserTokens(userTokens + monastery.rewards);
      setDiscoveredCount(prev => prev + 1);
      setShowParticles(monastery.id);
      
      setTimeout(() => setShowParticles(null), 2000);
    }
    
    setSelectedMonastery(monastery);
  };

  const getSignificanceColor = (significance: string) => {
    switch (significance) {
      case 'high': return 'from-yellow-400 to-orange-500';
      case 'medium': return 'from-blue-400 to-purple-500';
      default: return 'from-green-400 to-teal-500';
    }
  };

  const getMarkerSize = (monastery: Monastery) => {
    const isInProximity = getProximity(monastery);
    const baseSize = monastery.significance === 'high' ? 'w-6 h-6' : 'w-5 h-5';
    
    if (isInProximity) {
      return monastery.significance === 'high' ? 'w-8 h-8' : 'w-7 h-7';
    }
    
    return baseSize;
  };

  return (
    <div className="h-screen bg-gradient-to-b from-sky-200 via-emerald-100 to-green-200 relative overflow-hidden">
      {/* Header Info */}
      <div className="absolute top-4 left-4 right-4 z-30 flex justify-between items-center">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl px-4 py-2 shadow-lg">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-orange-600" />
            <span className="font-semibold text-gray-800">Discovered: {discoveredCount}/5</span>
          </div>
        </div>
        
        <div className="bg-white/90 backdrop-blur-md rounded-2xl px-4 py-2 shadow-lg">
          <div className="flex items-center space-x-2">
            <Navigation className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-gray-700">Explore Mode</span>
          </div>
        </div>
      </div>

      {/* Interactive Map Container */}
      <div className="relative w-full h-full">
        {/* Mountain Background */}
        <div className="absolute inset-0">
          {/* Mountain silhouettes */}
          <div className="absolute bottom-0 left-0 w-full">
            <svg viewBox="0 0 1200 400" className="w-full h-96 opacity-20">
              <path d="M0,300 Q200,200 400,250 Q600,180 800,220 Q1000,160 1200,200 L1200,400 L0,400 Z" fill="url(#mountain-gradient)" />
              <defs>
                <linearGradient id="mountain-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* User Position */}
        <div 
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
          style={{ left: `${userPosition.x}%`, top: `${userPosition.y}%` }}
        >
          <div className="relative">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-white shadow-lg animate-pulse">
              <div className="absolute inset-1 bg-white rounded-full"></div>
            </div>
            {/* Proximity circle */}
            <div className="absolute inset-0 w-32 h-32 border-2 border-blue-300 border-dashed rounded-full -translate-x-12 -translate-y-12 opacity-40 animate-ping"></div>
          </div>
        </div>

        {/* Monasteries */}
        {monasteries.map((monastery) => {
          const isInProximity = getProximity(monastery);
          const markerSize = getMarkerSize(monastery);
          const shouldGlow = isInProximity || monastery.discovered;
          
          return (
            <div key={monastery.id} className="relative">
              <button
                onClick={() => handleMonasteryClick(monastery)}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 hover:scale-125 z-10 ${
                  shouldGlow ? 'animate-pulse' : ''
                }`}
                style={{ left: `${monastery.x}%`, top: `${monastery.y}%` }}
              >
                <div className={`${markerSize} rounded-full bg-gradient-to-r ${getSignificanceColor(monastery.significance)} shadow-lg border-2 border-white relative`}>
                  {monastery.discovered && (
                    <Star className="w-3 h-3 text-white absolute top-0 right-0 transform translate-x-1 -translate-y-1" />
                  )}
                  
                  {isInProximity && (
                    <div className="absolute inset-0 rounded-full bg-yellow-400 animate-ping opacity-50"></div>
                  )}
                  
                  <MapPin className="w-full h-full p-1 text-white" />
                </div>

                {/* Monastery name label */}
                <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                  {monastery.name}
                </div>
              </button>

              {/* Particle effects */}
              {showParticles === monastery.id && (
                <div 
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20"
                  style={{ left: `${monastery.x}%`, top: `${monastery.y}%` }}
                >
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
                      style={{
                        left: `${Math.random() * 40 - 20}px`,
                        top: `${Math.random() * 40 - 20}px`,
                        animationDelay: `${i * 0.1}s`
                      }}
                    ></div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Prayer Flags */}
        <div className="absolute top-10 left-10 right-10 flex justify-between opacity-30 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex space-x-1">
              {['bg-red-400', 'bg-blue-400', 'bg-yellow-400', 'bg-green-400', 'bg-white'].map((color, j) => (
                <div 
                  key={j}
                  className={`w-3 h-2 ${color} shadow-sm animate-pulse`}
                  style={{ animationDelay: `${(i + j) * 0.2}s` }}
                ></div>
              ))}
            </div>
          ))}
        </div>

        {/* Travel Routes */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
          <path
            d={`M ${userPosition.x * 12} ${userPosition.y * 4} Q ${monasteries[0].x * 12} ${monasteries[0].y * 4} ${monasteries[1].x * 12} ${monasteries[1].y * 4}`}
            stroke="#10B981"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
            className="animate-pulse"
          />
        </svg>
      </div>

      {/* Monastery Detail Popup */}
      {selectedMonastery && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl transform animate-in">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedMonastery.name}</h3>
                  <p className="text-lg text-gray-600 font-serif">{selectedMonastery.nameLocal}</p>
                  <p className="text-sm text-gray-500">{selectedMonastery.era}</p>
                </div>
                <button
                  onClick={() => setSelectedMonastery(null)}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200"
                >
                  ×
                </button>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-4 mb-4">
                <p className="text-gray-700">{selectedMonastery.description}</p>
              </div>

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-orange-500" />
                  <span className="font-semibold text-gray-700">+{selectedMonastery.rewards} tokens</span>
                </div>
                
                {selectedMonastery.discovered && (
                  <div className="flex items-center space-x-1 text-green-600">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm font-medium">Discovered!</span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {getProximity(selectedMonastery) ? (
                  <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-shadow">
                    <Eye className="w-5 h-5 inline mr-2" />
                    Enter Virtual Tour
                  </button>
                ) : (
                  <div className="w-full bg-gray-100 text-gray-500 py-3 rounded-2xl font-semibold text-center">
                    Move closer to unlock
                  </div>
                )}
                
                <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-shadow">
                  <Navigation className="w-5 h-5 inline mr-2" />
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Movement Controls */}
      <div className="absolute bottom-24 right-4 z-30">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-3 shadow-lg">
          <div className="grid grid-cols-3 gap-2">
            <button 
              onClick={() => setUserPosition(prev => ({ ...prev, y: Math.max(10, prev.y - 5) }))}
              className="col-start-2 w-10 h-10 bg-blue-100 hover:bg-blue-200 rounded-lg flex items-center justify-center transition-colors"
            >
              ↑
            </button>
            <button 
              onClick={() => setUserPosition(prev => ({ ...prev, x: Math.max(10, prev.x - 5) }))}
              className="w-10 h-10 bg-blue-100 hover:bg-blue-200 rounded-lg flex items-center justify-center transition-colors"
            >
              ←
            </button>
            <button 
              onClick={() => setUserPosition(prev => ({ ...prev, x: Math.min(90, prev.x + 5) }))}
              className="w-10 h-10 bg-blue-100 hover:bg-blue-200 rounded-lg flex items-center justify-center transition-colors"
            >
              →
            </button>
            <button 
              onClick={() => setUserPosition(prev => ({ ...prev, y: Math.min(85, prev.y + 5) }))}
              className="col-start-2 w-10 h-10 bg-blue-100 hover:bg-blue-200 rounded-lg flex items-center justify-center transition-colors"
            >
              ↓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;