import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, BookOpen, Navigation, Award, Sparkles, ChevronLeft, ChevronRight, Bot } from 'lucide-react';
import image1 from '../assets/home1.png';
import image2 from '../assets/home3.png';
import image3 from '../assets/home2.png';

interface HomePageProps {
  setActiveView: (view: string) => void;
  translations: any;
}

const images = [image1, image2, image3];

const HomePage: React.FC<HomePageProps> = ({ setActiveView, translations }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(timer);
  }, []);

  const goToNextSlide = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToPrevSlide = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden min-h-[100vh] flex items-center">
        <div className="absolute inset-0">
          {images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 transform scale-[1.02] ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={img}
                alt={`Sikkim Landscape ${index + 1}`}
                className="w-full h-full object-cover object-center image-rendering-crisp"
                style={{ imageRendering: 'crisp-edges' }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
            </div>
          ))}
        </div>
        
        {/* Carousel Controls */}
        <button
          onClick={goToPrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/30 hover:bg-white/50 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={goToNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/30 hover:bg-white/50 transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentImageIndex ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            {/* Floating Prayer Flags Animation */}
            <div className="absolute top-0 left-0 w-full h-32 overflow-hidden opacity-30">
              <div className="flex space-x-4 animate-pulse">
                {['bg-red-400', 'bg-blue-400', 'bg-yellow-400', 'bg-green-400', 'bg-white'].map((color, i) => (
                  <div key={i} className={`w-8 h-6 ${color} transform rotate-3 shadow-sm`}></div>
                ))}
              </div>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              <span className="text-orange-400">
                Discover
              </span>{' '}
              <span className="text-white">
                Sikkim
              </span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Embark on an immersive journey through sacred monasteries, ancient cultures, and breathtaking landscapes
            </p>

            {/* Main CTA */}
            <button
              onClick={() => setActiveView('map')}
              className="group relative inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <Sparkles className="w-6 h-6 mr-3 animate-pulse" />
              {translations.explore}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-400 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
            </button>
          </div>

          
        </div>
      </div>

     {/* Quick Access Menu */}
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 relative z-10 pb-20">
   <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Explore Features </h2>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
    {[
      {
        key: 'tours',
        icon: MapPin,
        title: translations.virtualTours,
        description: '360° monastery experiences',
        color: 'from-blue-500 to-blue-600',
        bgColor: 'from-blue-50 to-blue-100'
      },
      {
        key: 'calendar',
        icon: Calendar,
        title: translations.calendar,
        description: 'Cultural festivals & events',
        color: 'from-green-500 to-green-600',
        bgColor: 'from-green-50 to-green-100'
      },
      {
        key: 'archives',
        icon: BookOpen,
        title: translations.archives,
        description: 'Ancient manuscripts & artifacts',
        color: 'from-purple-500 to-purple-600',
        bgColor: 'from-purple-50 to-purple-100'
      },
      {
        key: 'booking',
        icon: Award,
        title: translations.booking,
        description: 'Plan your spiritual journey',
        color: 'from-orange-500 to-red-500',
        bgColor: 'from-orange-50 to-red-100'
      },
      {
        key: 'monkbot',
        icon: Bot,
        title: 'MonkBot 🤖',
        description: 'Ask questions, get guided answers',
        color: 'from-red-500 to-green-500',
        bgColor: 'from-red-50 to-green-100'
      }
    ].map(({ key, icon: Icon, title, description, color, bgColor }) => (
      <button
        key={key}
        onClick={() => setActiveView(key)}
        className={`group relative p-8 bg-gradient-to-br ${bgColor} rounded-2xl shadow-md hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-white/50 overflow-hidden`}
      >
        {/* Icon */}
        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${color} text-white mb-5 group-hover:scale-110 transition-transform`}>
          <Icon className="w-7 h-7" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed">{description}</p>

        {/* Gradient Shine Hover Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
      </button>
    ))}
  </div>
</div>

{/* Map Section */}
<div className="mt-2 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Explore on Map</h2>
  <div className="rounded-2xl shadow-lg overflow-hidden border border-gray-200">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1208645.0447453766!2d87.82178893811955!3d27.436703786402337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e6a56a5805eafb%3A0xa4c4b857c39b5a04!2sSikkim!5e0!3m2!1sen!2sin!4v1758792911019!5m2!1sen!2sin"
      width="100%"
      height="500"
      style={{ border: 0 }}
      allowFullScreen={true}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</div>

{/* About Section */}
<div className="mt-24 bg-gradient-to-r from-orange-50 to-yellow-50 py-16">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">
    
    {/* Left Side - Image */}
    <div className="flex justify-center">
      <img
        src={image1} // <-- replace with your own image
        alt="Sikkim Heritage"
        className="rounded-2xl shadow-lg w-full max-w-md object-cover"
      />
    </div>

    {/* Right Side - Text */}
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">
        About Sikkim Heritage
      </h2>
      <p className="text-lg text-gray-700 leading-relaxed mb-4">
        Nestled in the Himalayas, Sikkim is a treasure of spiritual monasteries,
        vibrant traditions, and breathtaking landscapes.
      </p>
      <p className="text-lg text-gray-700 leading-relaxed">
        Our platform lets you explore this living heritage through immersive
        experiences, virtual tours, and cultural storytelling — bringing
        centuries of wisdom closer to you.
      </p>
    </div>
  </div>
</div>


{/* Featured Monasteries */}
<div className="mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Featured Monasteries</h2>
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {[
      { name: "Rumtek Monastery", img: image1, desc: "A vibrant center of Buddhist teachings." },
      { name: "Pemayangtse Monastery", img: image2, desc: "One of Sikkim’s oldest monasteries." },
      { name: "Tashiding Monastery", img: image3, desc: "Sacred site surrounded by stunning views." },
    ].map((item, idx) => (
      <div key={idx} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6">
        <img src={item.img} alt={item.name} className="w-full h-48 object-cover rounded-xl mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.name}</h3>
        <p className="text-gray-600">{item.desc}</p>
      </div>
    ))}
  </div>
</div>

{/* Call to Action */}
<div className="mt-24 bg-gradient-to-r from-purple-600 to-blue-600 py-16">
  <div className="max-w-3xl mx-auto text-center text-white px-6">
    <h2 className="text-4xl font-bold mb-4">Begin Your Virtual Journey</h2>
    <p className="mb-6 text-lg opacity-90">
      Explore sacred monasteries, festivals, and stories — anytime, anywhere.
    </p>
    <button
      onClick={() => setActiveView('tours')}
      className="px-8 py-4 bg-white text-purple-700 font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition"
    >
      Start Virtual Tour
    </button>
  </div>
</div>
{/* Footer Section */}
<footer className="bg-gradient-to-r from-gray-900 to-black text-gray-300 py-12 mt-24">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
    
    {/* Logo + About */}
    <div>
      <h3 className="text-xl font-bold text-white mb-4">Sikkim Heritage</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        Discover monasteries, traditions, and breathtaking landscapes of Sikkim.  
        Explore heritage through immersive storytelling and virtual journeys.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
      <ul className="space-y-2 text-sm">
        <li><a href="#about" className="hover:text-orange-400 transition">About</a></li>
        <li><a href="#tours" className="hover:text-orange-400 transition">Virtual Tours</a></li>
        <li><a href="#calendar" className="hover:text-orange-400 transition">Events</a></li>
        <li><a href="#archives" className="hover:text-orange-400 transition">Archives</a></li>
      </ul>
    </div>

    {/* Policies */}
    <div>
      <h4 className="text-lg font-semibold text-white mb-4">Policies</h4>
      <ul className="space-y-2 text-sm">
        <li><a href="#privacy" className="hover:text-orange-400 transition">Privacy Policy</a></li>
        <li><a href="#return" className="hover:text-orange-400 transition">Return Policy</a></li>
        <li><a href="#shipping" className="hover:text-orange-400 transition">Shipping Policy</a></li>
        <li><a href="#contact" className="hover:text-orange-400 transition">Contact Us</a></li>
      </ul>
    </div>

    {/* Contact + Social */}
    <div>
      <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
      <p className="text-sm text-gray-400">📞 +91 9876543210</p>
      <p className="text-sm text-gray-400">✉️ info@sikkimheritage.com</p>
      
      {/* Social Icons */}
      <div className="flex space-x-4 mt-4">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">
          <i className="fab fa-facebook-f"></i>
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400">
          <i className="fab fa-twitter"></i>
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-500">
          <i className="fab fa-youtube"></i>
        </a>
      </div>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
    © {new Date().getFullYear()} Sikkim Heritage. All rights reserved.
  </div>
</footer>


      </div>
    
  );
};

export default HomePage;