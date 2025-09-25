import React, { useState } from 'react';
import { Play, Volume2, RotateCcw, Eye, Info, Star, Award } from 'lucide-react';

interface VirtualToursProps {
  currentLanguage: string;
  translations: any;
}

const VirtualTours: React.FC<VirtualToursProps> = ({ currentLanguage, translations }) => {
  const [selectedTour, setSelectedTour] = useState<string | null>(null);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const tours = [
    {
      id: 'rumtek',
      name: 'Rumtek Monastery',
      nameLocal: 'རུམ་ཐེག་དགོན་པ།',
      image: 'https://images.pexels.com/photos/8892430/pexels-photo-8892430.jpeg?auto=compress&cs=tinysrgb&w=800',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3546.132733847136!2d88.61006587547374!3d27.317611176254918!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e6908f9e9b6b43%3A0x61f93e5b3a0f8b9c!2sRumtek%20Monastery!5e0!3m2!1sen!2sin!4v1695652555555!5m2!1sen!2sin',


      difficulty: 'Beginner',
      duration: '15 min',
      rating: 4.9,
      description: 'Explore the Golden Temple with 360° immersive experience',
      rewards: 50,
      hotspots: [
        { id: 'main-hall', name: 'Main Prayer Hall', x: 45, y: 30, info: 'Sacred space for daily prayers and ceremonies' },
        { id: 'golden-stupa', name: 'Golden Stupa', x: 60, y: 25, info: 'Magnificent golden stupa containing relics' },
        { id: 'murals', name: 'Ancient Murals', x: 25, y: 40, info: 'Traditional Buddhist paintings from 16th century' }
      ]
    },
    {
      id: 'pemayangtse',
      name: 'Pemayangtse Monastery',
      nameLocal: 'པད་མ་ཡང་རྩེ་དགོན་པ།',
      image: 'https://images.pexels.com/photos/6976946/pexels-photo-6976946.jpeg?auto=compress&cs=tinysrgb&w=800',
      mapUrl: 'https://earth.google.com/web/search/Rumtek+Monastery/@27.2883,88.5614,1689a,0d,60y,0h,0t,0r',

      difficulty: 'Intermediate',
      duration: '20 min',
      rating: 4.8,
      description: 'Perfect Sublime Lotus - Nyingma school architecture',
      rewards: 75,
      hotspots: [
        { id: 'meditation', name: 'Meditation Hall', x: 50, y: 35, info: 'Traditional meditation space for monks' },
        { id: 'library', name: 'Scripture Library', x: 70, y: 45, info: 'Ancient Buddhist texts and manuscripts' },
        { id: 'courtyard', name: 'Sacred Courtyard', x: 35, y: 55, info: 'Central gathering space for ceremonies' }
      ]
    },
    {
      id: 'tashiding',
      name: 'Tashiding Monastery',
      nameLocal: 'བཀྲ་ཤིས་སྡིང་དགོན་པ།',
      image: 'https://images.pexels.com/photos/8036804/pexels-photo-8036804.jpeg?auto=compress&cs=tinysrgb&w=800',
      mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3545.7101074767897!2d88.24796147547408!3d27.304288275885946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e682fd00000001%3A0x48c2e7b86e3c7ee9!2sPemayangtse%20Monastery!5e0!3m2!1sen!2sin!4v1695652529779!5m2!1sen!2sin',
      difficulty: 'Advanced',
      duration: '25 min',
      rating: 4.7,
      description: 'Sacred hill blessed by Guru Padmasambhava',
      rewards: 100,
      hotspots: [
        { id: 'thongwa-rangdol', name: 'Thongwa Rangdol Chorten', x: 40, y: 25, info: 'Liberation by sight sacred stupa' },
        { id: 'prayer-wheels', name: 'Prayer Wheels', x: 65, y: 50, info: 'Traditional spinning prayer wheels' },
        { id: 'view-point', name: 'Himalayan View', x: 20, y: 60, info: 'Breathtaking view of Kanchenjunga' }
      ]
    }
  ];

  const getCurrentTour = () => tours.find(tour => tour.id === selectedTour);

  if (!selectedTour) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Virtual Tours</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Immerse yourself in 360° monastery experiences with interactive hotspots and multi-language narration
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.map((tour) => (
              <div key={tour.id} className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={tour.image} 
                    alt={tour.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-full px-3 py-1">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-semibold">{tour.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tour.name}</h3>
                  <p className="text-lg text-gray-600 font-serif mb-3">{tour.nameLocal}</p>
                  <p className="text-gray-700 mb-4">{tour.description}</p>
                  
                  <div className="flex items-center justify-between mb-6 text-sm">
                    <div className="flex items-center space-x-4">
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg">{tour.difficulty}</span>
                      <span className="text-gray-600">{tour.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-orange-600">
                      <Award className="w-4 h-4" />
                      <span className="font-semibold">+{tour.rewards}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedTour(tour.id)}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-shadow flex items-center justify-center space-x-2"
                  >
                    <Play className="w-5 h-5" />
                    <span>Start Virtual Tour</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const currentTour = getCurrentTour();
  if (!currentTour) return null;

  return (
    <div className="h-screen bg-black relative overflow-hidden">
      {/* 360° View Container */}
      <div className="relative w-full h-full">
        <iframe
          src={currentTour.mapUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        />
        
        {/* Interactive Hotspots */}
        {currentTour.hotspots.map((hotspot) => (
          <button
            key={hotspot.id}
            onClick={() => setActiveHotspot(activeHotspot === hotspot.id ? null : hotspot.id)}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-4 border-white transition-all duration-300 ${
              activeHotspot === hotspot.id 
                ? 'bg-orange-500 scale-125 animate-pulse' 
                : 'bg-blue-500 hover:bg-blue-600 hover:scale-110'
            }`}
            style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
          >
            <div className="absolute inset-0 rounded-full bg-white/30 animate-ping"></div>
            <Info className="w-4 h-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </button>
        ))}

        {/* Hotspot Info Panel */}
        {activeHotspot && (
          <div className="absolute top-1/2 right-6 transform -translate-y-1/2 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl max-w-sm">
            <h4 className="text-lg font-bold text-gray-900 mb-3">
              {currentTour.hotspots.find(h => h.id === activeHotspot)?.name}
            </h4>
            <p className="text-gray-700 mb-4">
              {currentTour.hotspots.find(h => h.id === activeHotspot)?.info}
            </p>
            <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-lg font-medium hover:shadow-lg transition-shadow">
              Learn More
            </button>
          </div>
        )}

        {/* Navigation Controls */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl">
          <div className="flex items-center space-x-4">
            <button className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-colors">
              <RotateCcw className="w-6 h-6 text-gray-700" />
            </button>
            
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                isPlaying 
                  ? 'bg-red-500 hover:bg-red-600 text-white' 
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              <Play className="w-6 h-6" />
            </button>
            
            <button className="w-12 h-12 bg-purple-100 hover:bg-purple-200 rounded-xl flex items-center justify-center transition-colors">
              <Volume2 className="w-6 h-6 text-purple-700" />
            </button>
          </div>
        </div>

        {/* Tour Info Header */}
        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl">
          <h3 className="text-lg font-bold text-gray-900">{currentTour.name}</h3>
          <p className="text-gray-600 font-serif">{currentTour.nameLocal}</p>
          <div className="flex items-center space-x-2 mt-2">
            <Eye className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-gray-700">360° Virtual Experience</span>
          </div>
        </div>

        {/* Exit Button */}
        <button
          onClick={() => setSelectedTour(null)}
          className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl hover:bg-white transition-colors"
        >
          <span className="text-xl text-gray-700">×</span>
        </button>

        {/* Language Selector */}
        <div className="absolute top-6 right-20 bg-white/90 backdrop-blur-md rounded-xl p-2 shadow-xl">
          <select className="bg-transparent text-gray-700 text-sm font-medium">
            <option value="en">🇬🇧 English</option>
            <option value="hi">🇮🇳 हिंदी</option>
            <option value="ne">🇳🇵 नेपाली</option>
            <option value="ti">🏔️ བོད་ཡིག</option>
          </select>
        </div>

        {/* Progress Indicator */}
        {isPlaying && (
          <div className="absolute bottom-24 left-6 right-6 bg-white/90 backdrop-blur-md rounded-full h-2 shadow-xl">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-full rounded-full animate-pulse" style={{ width: '35%' }}></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VirtualTours;