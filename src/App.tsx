import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, BookOpen, Headphones, User, Award, Camera, Navigation } from 'lucide-react';
import HomePage from './components/HomePage';
import InteractiveMap from './components/InteractiveMap';
import VirtualTours from './components/VirtualTours';
import CulturalCalendar from './components/CulturalCalendar';
import DigitalArchives from './components/DigitalArchives';
import AudioGuide from './components/AudioGuide';
import BookingSystem from './components/BookingSystem';
import ProfileGamification from './components/ProfileGamification';

type Language = 'en' | 'hi' | 'ne' | 'ti';
type ActiveView = 'home' | 'map' | 'tours' | 'calendar' | 'archives' | 'audio' | 'booking' | 'profile';

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [userTokens, setUserTokens] = useState(150);
  const [userBadges, setUserBadges] = useState(['Explorer', 'Culture Seeker']);
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  const languages = {
    en: 'English',
    hi: 'हिंदी',
    ne: 'नेपाली',
    ti: 'བོད་ཡིག'
  };

  const translations = {
    en: {
      explore: 'Explore Monasteries',
      virtualTours: 'Virtual Tours',
      calendar: 'Events Calendar',
      archives: 'Archives',
      booking: 'Bookings',
      audio: 'Audio Guide',
      profile: 'Profile',
      map: 'Interactive Map'
    },
    hi: {
      explore: 'मठों का अन्वेषण करें',
      virtualTours: 'आभासी दौरे',
      calendar: 'कार्यक्रम कैलेंडर',
      archives: 'अभिलेखागार',
      booking: 'बुकिंग',
      audio: 'ऑडियो गाइड',
      profile: 'प्रोफ़ाइल',
      map: 'इंटरैक्टिव मैप'
    },
    ne: {
      explore: 'मठहरूको अन्वेषण गर्नुहोस्',
      virtualTours: 'भर्चुअल टुर',
      calendar: 'कार्यक्रम क्यालेन्डर',
      archives: 'अभिलेखहरू',
      booking: 'बुकिङ',
      audio: 'अडियो गाइड',
      profile: 'प्रोफाइल',
      map: 'इन्टरैक्टिभ म्याप'
    },
    ti: {
      explore: 'དགོན་པའི་འཚོལ་ཞིབ།',
      virtualTours: 'རྟོག་རིག་ལྟ་སྐོར།',
      calendar: 'བྱེད་སྒོའི་ལོ་ཐོ།',
      archives: 'ཡིག་མཛོད།',
      booking: 'སྔོན་འདེམས།',
      audio: 'སྒྲ་འཕྲིན་ལམ་སྟོན།',
      profile: 'རང་གི་ཁ་བྱང་།',
      map: 'འབྲེལ་བ་ཅན་གྱི་ས་རིས།'
    }
  };

  const t = translations[currentLanguage];

  const renderActiveView = () => {
    switch (activeView) {
      case 'home':
        return <HomePage setActiveView={setActiveView} translations={t} />;
      case 'map':
        return <InteractiveMap userTokens={userTokens} setUserTokens={setUserTokens} translations={t} />;
      case 'tours':
        return <VirtualTours currentLanguage={currentLanguage} translations={t} />;
      case 'calendar':
        return <CulturalCalendar translations={t} setActiveView={setActiveView} />;
      case 'archives':
        return <DigitalArchives translations={t} />;
      case 'audio':
        return <AudioGuide isOfflineMode={isOfflineMode} setIsOfflineMode={setIsOfflineMode} translations={t} />;
      case 'booking':
        return <BookingSystem translations={t} />;
      case 'profile':
        return <ProfileGamification userTokens={userTokens} userBadges={userBadges} translations={t} />;
      default:
        return <HomePage setActiveView={setActiveView} translations={t} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b-2 border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 ">
            <div 
              className="flex items-center space-x-3 cursor-pointer mr-2 -ml-20"
              onClick={() => setActiveView('home')}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">སི</span>
              </div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Sikkim Heritage
              </h1>
            </div>

            {/* Navigation and Language Selector */}
            <div className="flex items-center space-x-6">
              {/* Main Navigation */}
              <div className="flex items-center space-x-4">
                {[
                  { key: 'map', icon: Navigation, label: t.map },
                  { key: 'tours', icon: Camera, label: t.virtualTours },
                  { key: 'calendar', icon: Calendar, label: t.calendar },
                  { key: 'archives', icon: BookOpen, label: t.archives },
                  { key: 'audio', icon: Headphones, label: t.audio },
                  { key: 'profile', icon: User, label: t.profile }
                ].map(({ key, icon: Icon, label }) => (
                  <button
                    key={key}
                    onClick={() => setActiveView(key as ActiveView)}
                    className={`flex items-center space-x-1 px-3 py-1 rounded-lg transition-all text-sm ${
                      activeView === key
                        ? 'text-orange-600 bg-orange-100'
                        : 'text-gray-600 hover:text-orange-500 hover:bg-orange-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{label}</span>
                  </button>
                ))}
              </div>

              {/* Language Selector */}
              <div className="flex items-center space-x-4 pl-4 border-l border-orange-200">
                <select 
                  value={currentLanguage}
                  onChange={(e) => setCurrentLanguage(e.target.value as Language)}
                  className="px-3 py-1 rounded-lg border border-orange-300 bg-white/80 text-sm font-medium text-gray-700 hover:bg-white transition-colors"
                >
                  {Object.entries(languages).map(([code, name]) => (
                    <option key={code} value={code}>{name}</option>
                  ))}
                </select>
                
                <div className="flex items-center space-x-2 bg-gradient-to-r from-orange-100 to-red-100 px-3 py-1 rounded-full">
                  <Award className="w-4 h-4 text-orange-600" />
                  <span className="text-sm font-semibold text-orange-800">{userTokens}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {renderActiveView()}
      </main>

      {/* Mobile Bottom Navigation - Only visible on small screens */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t-2 border-orange-200 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-around items-center h-16">
            {[
              { key: 'map', icon: Navigation, label: t.map },
              { key: 'tours', icon: Camera, label: t.virtualTours },
              { key: 'calendar', icon: Calendar, label: t.calendar },
              { key: 'archives', icon: BookOpen, label: t.archives },
              { key: 'audio', icon: Headphones, label: t.audio },
              { key: 'profile', icon: User, label: t.profile }
            ].map(({ key, icon: Icon, label }) => (
              <button
                key={key}
                onClick={() => setActiveView(key as ActiveView)}
                className={`flex flex-col items-center space-y-1 px-2 py-1 rounded-lg transition-all ${
                  activeView === key
                    ? 'text-orange-600 bg-orange-100 transform scale-110'
                    : 'text-gray-600 hover:text-orange-500 hover:bg-orange-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}

export default App;