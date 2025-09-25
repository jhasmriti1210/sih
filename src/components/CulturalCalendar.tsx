import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Star, Bookmark, ExternalLink, Award } from 'lucide-react';

interface CulturalCalendarProps {
  translations: any;
  setActiveView: (view: string) => void;
}

const CulturalCalendar: React.FC<CulturalCalendarProps> = ({ translations, setActiveView }) => {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'timeline' | 'grid'>('timeline');
  const [bookmarkedEvents, setBookmarkedEvents] = useState<string[]>([]);

  const events = [
    {
      id: 'losar',
      name: 'Losar - Tibetan New Year',
      nameLocal: 'ལོ་གསར།',
      date: 'February 24, 2024',
      dateEnd: 'February 26, 2024',
      time: '6:00 AM - 9:00 PM',
      location: 'All Monasteries',
      type: 'Major Festival',
      significance: 'high',
      description: 'The most important celebration in Tibetan Buddhism, marking the beginning of the lunar new year with prayers, dances, and traditional feasts.',
      image: 'https://images.pexels.com/photos/8892430/pexels-photo-8892430.jpeg?auto=compress&cs=tinysrgb&w=600',
      activities: ['Cham Dance', 'Prayer Ceremonies', 'Traditional Music', 'Feast'],
      rewards: 100,
      bookingAvailable: true,
      price: '₹2,500'
    },
    {
      id: 'saga-dawa',
      name: 'Saga Dawa',
      nameLocal: 'ས་ག་ཟླ་བ།',
      date: 'May 12, 2024',
      dateEnd: 'June 11, 2024',
      time: 'Dawn to Dusk',
      location: 'Tashiding Monastery',
      type: 'Sacred Month',
      significance: 'high',
      description: 'Holy month commemorating Buddha\'s birth, enlightenment, and parinirvana. Pilgrims gather for special prayers and merit-making activities.',
      image: 'https://images.pexels.com/photos/6976946/pexels-photo-6976946.jpeg?auto=compress&cs=tinysrgb&w=600',
      activities: ['Pilgrimage', 'Merit Making', 'Butter Lamp Lighting', 'Prostrations'],
      rewards: 150,
      bookingAvailable: true,
      price: '₹3,200'
    },
    {
      id: 'hemis-festival',
      name: 'Hemis Festival',
      nameLocal: 'ཧེ་མིས་དུས་ཆེན།',
      date: 'June 28, 2024',
      dateEnd: 'June 29, 2024',
      time: '9:00 AM - 6:00 PM',
      location: 'Rumtek Monastery',
      type: 'Monastery Festival',
      significance: 'medium',
      description: 'Annual festival featuring masked dances, traditional music, and cultural performances celebrating Guru Padmasambhava.',
      image: 'https://images.pexels.com/photos/8036804/pexels-photo-8036804.jpeg?auto=compress&cs=tinysrgb&w=600',
      activities: ['Masked Dances', 'Cultural Shows', 'Food Stalls', 'Photography'],
      rewards: 75,
      bookingAvailable: true,
      price: '₹1,800'
    },
    {
      id: 'drupka-teshi',
      name: 'Drupka Teshi',
      nameLocal: 'འབྲུག་པའི་ཏེ་ཤི།',
      date: 'August 15, 2024',
      dateEnd: 'August 15, 2024',
      time: '5:00 AM - 8:00 PM',
      location: 'Pemayangtse Monastery',
      type: 'Buddha\'s Teaching',
      significance: 'high',
      description: 'Celebration of Buddha\'s first sermon at Sarnath, marked by special prayers, teachings, and community gatherings.',
      image: 'https://images.pexels.com/photos/8892430/pexels-photo-8892430.jpeg?auto=compress&cs=tinysrgb&w=600',
      activities: ['Dharma Teachings', 'Group Meditation', 'Community Feast', 'Prayer Flag Hanging'],
      rewards: 90,
      bookingAvailable: false,
      price: 'Free'
    },
    {
      id: 'dashain',
      name: 'Dashain Festival',
      nameLocal: 'दशैं',
      date: 'October 10, 2024',
      dateEnd: 'October 24, 2024',
      time: 'All Day',
      location: 'Various Temples',
      type: 'Hindu Festival',
      significance: 'medium',
      description: 'Major Hindu festival celebrating the victory of good over evil, widely observed across Sikkim with family gatherings and rituals.',
      image: 'https://images.pexels.com/photos/6976946/pexels-photo-6976946.jpeg?auto=compress&cs=tinysrgb&w=600',
      activities: ['Temple Visits', 'Family Gatherings', 'Cultural Programs', 'Traditional Food'],
      rewards: 60,
      bookingAvailable: true,
      price: '₹1,200'
    }
  ];

  const getSignificanceColor = (significance: string) => {
    switch (significance) {
      case 'high': return 'from-orange-500 to-red-500';
      case 'medium': return 'from-blue-500 to-purple-500';
      default: return 'from-green-500 to-teal-500';
    }
  };

  const toggleBookmark = (eventId: string) => {
    setBookmarkedEvents(prev => 
      prev.includes(eventId) 
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getCurrentEvent = () => events.find(event => event.id === selectedEvent);

  if (selectedEvent) {
    const event = getCurrentEvent();
    if (!event) return null;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-orange-50 relative">
        <button
          onClick={() => setSelectedEvent(null)}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
        >
          ×
        </button>

        <div className="relative h-96 overflow-hidden">
          <img src={event.image} alt={event.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
          
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h1 className="text-4xl font-bold mb-2">{event.name}</h1>
            <p className="text-2xl font-serif opacity-90 mb-4">{event.nameLocal}</p>
            
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>{event.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Festival</h2>
                <p className="text-gray-700 leading-relaxed text-lg">{event.description}</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Activities & Highlights</h3>
                <div className="grid grid-cols-2 gap-4">
                  {event.activities.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                        <Star className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-medium text-gray-800">{activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Event Details</h3>
                  <button
                    onClick={() => toggleBookmark(event.id)}
                    className={`p-2 rounded-full transition-colors ${
                      bookmarkedEvents.includes(event.id) 
                        ? 'bg-orange-100 text-orange-600' 
                        : 'bg-gray-100 text-gray-600 hover:bg-orange-50'
                    }`}
                  >
                    <Bookmark className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type</span>
                    <span className="font-medium">{event.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-medium">
                      {formatDate(event.date)} - {formatDate(event.dateEnd)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price</span>
                    <span className="font-medium text-green-600">{event.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rewards</span>
                    <div className="flex items-center space-x-1">
                      <Award className="w-4 h-4 text-orange-500" />
                      <span className="font-medium text-orange-600">+{event.rewards}</span>
                    </div>
                  </div>
                </div>
              </div>

              {event.bookingAvailable && (
                <button
                  onClick={() => setActiveView('booking')}
                  className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white py-4 rounded-2xl font-semibold hover:shadow-lg transition-shadow flex items-center justify-center space-x-2"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>Book Now</span>
                </button>
              )}

              <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-semibold hover:shadow-lg transition-shadow">
                Share Event
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-orange-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Cultural Calendar</h1>
            <p className="text-xl text-gray-600">Discover festivals, rituals, and sacred celebrations</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setViewMode('timeline')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                viewMode === 'timeline' 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-white text-gray-600 hover:bg-purple-50'
              }`}
            >
              Timeline
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-white text-gray-600 hover:bg-purple-50'
              }`}
            >
              Grid
            </button>
          </div>
        </div>

        {viewMode === 'timeline' ? (
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 to-orange-400"></div>
            
            <div className="space-y-8">
              {events.map((event, index) => (
                <div key={event.id} className="relative flex items-start">
                  <div className={`absolute left-6 w-4 h-4 rounded-full bg-gradient-to-r ${getSignificanceColor(event.significance)} border-4 border-white shadow-lg`}></div>
                  
                  <div className="ml-16 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer" onClick={() => setSelectedEvent(event.id)}>
                    <div className="flex">
                      <img src={event.image} alt={event.name} className="w-32 h-32 object-cover rounded-l-2xl" />
                      <div className="p-6 flex-1">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">{event.name}</h3>
                            <p className="text-lg text-gray-600 font-serif">{event.nameLocal}</p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleBookmark(event.id);
                            }}
                            className={`p-2 rounded-full transition-colors ${
                              bookmarkedEvents.includes(event.id) 
                                ? 'bg-orange-100 text-orange-600' 
                                : 'bg-gray-100 text-gray-600 hover:bg-orange-50'
                            }`}
                          >
                            <Bookmark className="w-5 h-5" />
                          </button>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(event.date)}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{event.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Award className="w-4 h-4 text-orange-500" />
                            <span className="text-orange-600">+{event.rewards}</span>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 line-clamp-2">{event.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer" onClick={() => setSelectedEvent(event.id)}>
                <div className="relative">
                  <img src={event.image} alt={event.name} className="w-full h-48 object-cover rounded-t-2xl" />
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r ${getSignificanceColor(event.significance)} text-white text-xs font-semibold`}>
                    {event.type}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmark(event.id);
                    }}
                    className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
                      bookmarkedEvents.includes(event.id) 
                        ? 'bg-orange-500 text-white' 
                        : 'bg-white/90 text-gray-600 hover:bg-orange-50'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{event.name}</h3>
                  <p className="text-gray-600 font-serif mb-3">{event.nameLocal}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Award className="w-4 h-4 text-orange-500" />
                      <span className="text-orange-600">+{event.rewards}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-sm line-clamp-3 mb-4">{event.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-green-600">{event.price}</span>
                    {event.bookingAvailable && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Booking Available</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CulturalCalendar;