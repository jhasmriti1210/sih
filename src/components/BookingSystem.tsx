import React, { useState } from 'react';
import { Calendar, Clock, Users, CreditCard, MapPin, Check, Star, ArrowRight, Award } from 'lucide-react';

interface BookingOption {
  id: string;
  title: string;
  type: 'tour' | 'event' | 'transport';
  price: number;
  duration: string;
  maxPeople: number;
  rating: number;
  description: string;
  image: string;
  includes: string[];
  location: string;
  availableDates: string[];
  rewards: number;
}

interface BookingSystemProps {
  translations: any;
}

const BookingSystem: React.FC<BookingSystemProps> = ({ translations }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [step, setStep] = useState<'browse' | 'details' | 'booking' | 'payment' | 'confirmation'>('browse');
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    people: 1,
    specialRequests: '',
    contactInfo: {
      name: '',
      email: '',
      phone: ''
    },
    paymentMethod: 'upi'
  });

  const bookingOptions: BookingOption[] = [
    {
      id: 'rumtek-tour',
      title: 'Rumtek Monastery Guided Tour',
      type: 'tour',
      price: 2500,
      duration: '4 hours',
      maxPeople: 8,
      rating: 4.9,
      description: 'Experience the Golden Temple with a knowledgeable guide, including monastery visit, cultural presentation, and traditional tea ceremony.',
      image: 'https://images.pexels.com/photos/8892430/pexels-photo-8892430.jpeg?auto=compress&cs=tinysrgb&w=800',
      includes: ['Professional Guide', 'Monastery Entry', 'Tea Ceremony', 'Cultural Show', 'Photography Assistance'],
      location: 'Rumtek Monastery',
      availableDates: ['2024-03-15', '2024-03-16', '2024-03-18', '2024-03-20', '2024-03-22'],
      rewards: 100
    },
    {
      id: 'losar-festival',
      title: 'Losar Festival Experience',
      type: 'event',
      price: 3200,
      duration: '2 days',
      maxPeople: 15,
      rating: 4.8,
      description: 'Join the Tibetan New Year celebrations with traditional dances, prayers, and community feast.',
      image: 'https://images.pexels.com/photos/6976946/pexels-photo-6976946.jpeg?auto=compress&cs=tinysrgb&w=800',
      includes: ['Festival Access', 'Traditional Meals', 'Cultural Activities', 'Souvenir', 'Local Guide'],
      location: 'Multiple Monasteries',
      availableDates: ['2024-02-24', '2024-02-25'],
      rewards: 150
    },
    {
      id: 'heritage-circuit',
      title: 'Sikkim Heritage Circuit',
      type: 'transport',
      price: 4500,
      duration: 'Full day',
      maxPeople: 12,
      rating: 4.7,
      description: 'Complete monastery circuit including Rumtek, Pemayangtse, and Tashiding with comfortable transport.',
      image: 'https://images.pexels.com/photos/8036804/pexels-photo-8036804.jpeg?auto=compress&cs=tinysrgb&w=800',
      includes: ['AC Transport', 'All Entry Fees', 'Lunch', 'Guide', 'Refreshments'],
      location: 'Multi-location Circuit',
      availableDates: ['2024-03-10', '2024-03-12', '2024-03-14', '2024-03-17', '2024-03-19'],
      rewards: 200
    },
    {
      id: 'meditation-retreat',
      title: 'Weekend Meditation Retreat',
      type: 'event',
      price: 1800,
      duration: '2 days',
      maxPeople: 20,
      rating: 4.6,
      description: 'Peaceful meditation sessions with experienced monks in authentic monastery setting.',
      image: 'https://images.pexels.com/photos/8892430/pexels-photo-8892430.jpeg?auto=compress&cs=tinysrgb&w=800',
      includes: ['Meditation Sessions', 'Vegetarian Meals', 'Teaching Materials', 'Certificate'],
      location: 'Pemayangtse Monastery',
      availableDates: ['2024-03-16', '2024-03-23', '2024-03-30'],
      rewards: 80
    }
  ];

  const getCurrentOption = () => bookingOptions.find(option => option.id === selectedOption);

  const handleBookingSubmit = () => {
    // Simulate booking confirmation
    setStep('confirmation');
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'tour': return 'from-blue-500 to-purple-500';
      case 'event': return 'from-green-500 to-teal-500';
      case 'transport': return 'from-orange-500 to-red-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'tour': return '🏛️';
      case 'event': return '🎭';
      case 'transport': return '🚐';
      default: return '📍';
    }
  };

  if (step === 'confirmation') {
    const option = getCurrentOption();
    if (!option) return null;

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h1>
          <p className="text-gray-600 mb-6">Your reservation has been successfully confirmed.</p>
          
          <div className="bg-gray-50 rounded-2xl p-6 mb-6 text-left">
            <h3 className="font-semibold text-gray-900 mb-3">{option.title}</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Date:</span>
                <span className="font-medium">{bookingData.date}</span>
              </div>
              <div className="flex justify-between">
                <span>Time:</span>
                <span className="font-medium">{bookingData.time}</span>
              </div>
              <div className="flex justify-between">
                <span>People:</span>
                <span className="font-medium">{bookingData.people}</span>
              </div>
              <div className="flex justify-between">
                <span>Total:</span>
                <span className="font-bold text-green-600">₹{option.price * bookingData.people}</span>
              </div>
              <div className="flex justify-between">
                <span>Rewards Earned:</span>
                <div className="flex items-center space-x-1">
                  <Award className="w-4 h-4 text-orange-500" />
                  <span className="font-medium text-orange-600">+{option.rewards}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => {
                setStep('browse');
                setSelectedOption(null);
              }}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-shadow"
            >
              Book Another Experience
            </button>
            
            <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-2xl font-medium hover:bg-gray-200 transition-colors">
              Download Receipt
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (selectedOption && step !== 'browse') {
    const option = getCurrentOption();
    if (!option) return null;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => {
                if (step === 'details') {
                  setSelectedOption(null);
                  setStep('browse');
                } else {
                  setStep('details');
                }
              }}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
              <span>Back</span>
            </button>
            
            <div className="text-sm text-gray-600">
              Step {step === 'details' ? '1' : step === 'booking' ? '2' : '3'} of 3
            </div>
          </div>

          {step === 'details' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <img src={option.image} alt={option.title} className="w-full h-64 object-cover rounded-2xl mb-6" />
                
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{option.title}</h1>
                <p className="text-gray-700 mb-6">{option.description}</p>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-gray-500" />
                    <span>Duration: {option.duration}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-gray-500" />
                    <span>Max {option.maxPeople} people</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-gray-500" />
                    <span>{option.location}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-yellow-500" />
                    <span>{option.rating} rating</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">What's Included</h3>
                  <ul className="space-y-2">
                    {option.includes.map((item, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-green-500" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 h-fit sticky top-6">
                <div className="text-3xl font-bold text-gray-900 mb-2">₹{option.price}</div>
                <div className="text-gray-600 mb-6">per person</div>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                    <select
                      value={bookingData.date}
                      onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Choose date</option>
                      {option.availableDates.map(date => (
                        <option key={date} value={date}>
                          {new Date(date).toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Time</label>
                    <select
                      value={bookingData.time}
                      onChange={(e) => setBookingData(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Choose time</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Number of People</label>
                    <select
                      value={bookingData.people}
                      onChange={(e) => setBookingData(prev => ({ ...prev, people: parseInt(e.target.value) }))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {[...Array(option.maxPeople)].map((_, i) => (
                        <option key={i} value={i + 1}>{i + 1} {i === 0 ? 'person' : 'people'}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span>Subtotal ({bookingData.people} people)</span>
                    <span>₹{option.price * bookingData.people}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Service fee</span>
                    <span>₹200</span>
                  </div>
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span>Total</span>
                    <span>₹{option.price * bookingData.people + 200}</span>
                  </div>
                  <div className="flex justify-between items-center mt-2 text-sm text-orange-600">
                    <span>Rewards earned</span>
                    <div className="flex items-center space-x-1">
                      <Award className="w-4 h-4" />
                      <span>+{option.rewards}</span>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => setStep('booking')}
                  disabled={!bookingData.date || !bookingData.time}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Booking
                </button>
              </div>
            </div>
          )}

          {step === 'booking' && (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
              
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={bookingData.contactInfo.name}
                    onChange={(e) => setBookingData(prev => ({
                      ...prev,
                      contactInfo: { ...prev.contactInfo, name: e.target.value }
                    }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={bookingData.contactInfo.email}
                    onChange={(e) => setBookingData(prev => ({
                      ...prev,
                      contactInfo: { ...prev.contactInfo, email: e.target.value }
                    }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={bookingData.contactInfo.phone}
                    onChange={(e) => setBookingData(prev => ({
                      ...prev,
                      contactInfo: { ...prev.contactInfo, phone: e.target.value }
                    }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your phone number"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests (Optional)</label>
                  <textarea
                    value={bookingData.specialRequests}
                    onChange={(e) => setBookingData(prev => ({ ...prev, specialRequests: e.target.value }))}
                    rows={3}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Any special requirements or requests..."
                  />
                </div>
              </div>
              
              <button
                onClick={() => setStep('payment')}
                disabled={!bookingData.contactInfo.name || !bookingData.contactInfo.email || !bookingData.contactInfo.phone}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {step === 'payment' && (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>
              
              <div className="space-y-4 mb-8">
                {[
                  { id: 'upi', name: 'UPI Payment', icon: '💳' },
                  { id: 'card', name: 'Credit/Debit Card', icon: '💴' },
                  { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
                  { id: 'wallet', name: 'Digital Wallet', icon: '📱' }
                ].map(method => (
                  <label key={method.id} className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={bookingData.paymentMethod === method.id}
                      onChange={(e) => setBookingData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                      className="text-blue-600"
                    />
                    <span className="text-2xl">{method.icon}</span>
                    <span className="font-medium text-gray-900">{method.name}</span>
                  </label>
                ))}
              </div>
              
              <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-4">Booking Summary</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>{option.title}</span>
                    <span>₹{option.price * bookingData.people}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service fee</span>
                    <span>₹200</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-bold text-gray-900">
                    <span>Total Amount</span>
                    <span>₹{option.price * bookingData.people + 200}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleBookingSubmit}
                className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-shadow flex items-center justify-center space-x-2"
              >
                <CreditCard className="w-5 h-5" />
                <span>Complete Payment</span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Book Your Experience</h1>
          <p className="text-xl text-gray-600">Secure bookings for tours, events, and transport services</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bookingOptions.map((option) => (
            <div key={option.id} className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
              <div className="relative h-48">
                <img src={option.image} alt={option.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${getTypeColor(option.type)} text-white text-sm font-semibold`}>
                    {getTypeIcon(option.type)} {option.type}
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-full px-3 py-1">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-semibold">{option.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{option.title}</h3>
                <p className="text-gray-700 mb-4 line-clamp-2">{option.description}</p>
                
                <div className="space-y-2 mb-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{option.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>Max {option.maxPeople} people</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{option.location}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-6">
                  <div className="text-2xl font-bold text-gray-900">₹{option.price}</div>
                  <div className="flex items-center space-x-1 text-orange-600">
                    <Award className="w-4 h-4" />
                    <span className="text-sm font-semibold">+{option.rewards}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => {
                    setSelectedOption(option.id);
                    setStep('details');
                  }}
                  className={`w-full bg-gradient-to-r ${getTypeColor(option.type)} text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-shadow`}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingSystem;