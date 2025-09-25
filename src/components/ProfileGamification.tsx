import React, { useState } from 'react';
import { Award, Star, MapPin, Camera, Book, Headphones, Calendar, Trophy, Target, Zap } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'exploration' | 'culture' | 'completion' | 'social';
  rarity: 'common' | 'rare' | 'legendary';
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  unlockedDate?: string;
  rewards: number;
}

interface ProfileGamificationProps {
  userTokens: number;
  userBadges: string[];
  translations: any;
}

const ProfileGamification: React.FC<ProfileGamificationProps> = ({ userTokens, userBadges, translations }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'stats' | 'rewards'>('overview');

  const achievements: Achievement[] = [
    {
      id: 'first-monastery',
      title: 'Sacred Steps',
      description: 'Visit your first monastery',
      icon: '🏛️',
      category: 'exploration',
      rarity: 'common',
      progress: 1,
      maxProgress: 1,
      unlocked: true,
      unlockedDate: '2024-02-15',
      rewards: 50
    },
    {
      id: 'monastery-collector',
      title: 'Monastery Explorer',
      description: 'Visit 5 different monasteries',
      icon: '🗺️',
      category: 'exploration',
      rarity: 'rare',
      progress: 3,
      maxProgress: 5,
      unlocked: false,
      rewards: 150
    },
    {
      id: 'culture-seeker',
      title: 'Culture Seeker',
      description: 'Complete 3 virtual tours',
      icon: '🎭',
      category: 'culture',
      rarity: 'common',
      progress: 3,
      maxProgress: 3,
      unlocked: true,
      unlockedDate: '2024-02-20',
      rewards: 75
    },
    {
      id: 'festival-participant',
      title: 'Festival Spirit',
      description: 'Attend a traditional festival',
      icon: '🎊',
      category: 'culture',
      rarity: 'rare',
      progress: 0,
      maxProgress: 1,
      unlocked: false,
      rewards: 200
    },
    {
      id: 'photo-chronicler',
      title: 'Digital Chronicler',
      description: 'View 25 archive items',
      icon: '📸',
      category: 'completion',
      rarity: 'common',
      progress: 18,
      maxProgress: 25,
      unlocked: false,
      rewards: 100
    },
    {
      id: 'audio-enthusiast',
      title: 'Audio Explorer',
      description: 'Complete 10 audio guide stops',
      icon: '🎧',
      category: 'completion',
      rarity: 'rare',
      progress: 7,
      maxProgress: 10,
      unlocked: false,
      rewards: 125
    },
    {
      id: 'heritage-master',
      title: 'Heritage Master',
      description: 'Unlock all monastery areas',
      icon: '👑',
      category: 'exploration',
      rarity: 'legendary',
      progress: 2,
      maxProgress: 8,
      unlocked: false,
      rewards: 500
    },
    {
      id: 'wisdom-keeper',
      title: 'Wisdom Keeper',
      description: 'Read 50 manuscript descriptions',
      icon: '📜',
      category: 'culture',
      rarity: 'legendary',
      progress: 23,
      maxProgress: 50,
      unlocked: false,
      rewards: 300
    }
  ];

  const userStats = {
    totalVisits: 12,
    completedTours: 3,
    festivalsAttended: 1,
    archiveItemsViewed: 18,
    audioStopsCompleted: 7,
    streakDays: 5,
    totalTimeSpent: '24 hours',
    favoriteMonastery: 'Rumtek Monastery'
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'from-yellow-400 to-orange-500';
      case 'rare': return 'from-purple-400 to-blue-500';
      default: return 'from-green-400 to-teal-500';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'border-yellow-300';
      case 'rare': return 'border-purple-300';
      default: return 'border-green-300';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'exploration': return MapPin;
      case 'culture': return Star;
      case 'completion': return Target;
      case 'social': return Trophy;
      default: return Award;
    }
  };

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const totalAchievements = achievements.length;
  const totalRewardsEarned = unlockedAchievements.reduce((sum, a) => sum + a.rewards, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-orange-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white text-3xl font-bold">CK</span>
            </div>
            
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Cultural Explorer</h1>
              <p className="text-gray-600 mb-4">Heritage enthusiast and monastery explorer</p>
              
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-orange-500" />
                  <span className="font-semibold text-orange-700">{userTokens} Tokens</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-purple-500" />
                  <span className="font-semibold text-purple-700">{unlockedAchievements.length} Achievements</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  <span className="font-semibold text-yellow-700">Level {Math.floor(userTokens / 100) + 1}</span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">{userStats.streakDays}</div>
              <div className="text-sm text-gray-600">Day Streak</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Level Progress</span>
              <span className="text-sm text-gray-600">{userTokens % 100}/100</span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-orange-500 transition-all duration-300"
                style={{ width: `${(userTokens % 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-white rounded-2xl p-1 mb-8 shadow-lg">
          {[
            { key: 'overview', label: 'Overview', icon: Star },
            { key: 'achievements', label: 'Achievements', icon: Trophy },
            { key: 'stats', label: 'Statistics', icon: Target },
            { key: 'rewards', label: 'Rewards', icon: Award }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-6 rounded-xl font-medium transition-all ${
                activeTab === key
                  ? 'bg-gradient-to-r from-purple-500 to-orange-500 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Recent Achievements */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Achievements</h3>
                <div className="space-y-3">
                  {unlockedAchievements.slice(0, 3).map((achievement) => (
                    <div key={achievement.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                        <p className="text-sm text-gray-600">{achievement.description}</p>
                      </div>
                      <div className="text-right">
                        <div className={`px-2 py-1 rounded text-xs font-semibold text-white bg-gradient-to-r ${getRarityColor(achievement.rarity)}`}>
                          {achievement.rarity}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {achievement.unlockedDate && new Date(achievement.unlockedDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity Progress */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Current Progress</h3>
                <div className="space-y-4">
                  {achievements.filter(a => !a.unlocked && a.progress > 0).slice(0, 3).map((achievement) => (
                    <div key={achievement.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                          <span className="text-xl">{achievement.icon}</span>
                          <span className="font-medium text-gray-900">{achievement.title}</span>
                        </div>
                        <span className="text-sm text-gray-600">
                          {achievement.progress}/{achievement.maxProgress}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${getRarityColor(achievement.rarity)} transition-all duration-300`}
                          style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Stats Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monasteries Visited</span>
                    <span className="font-semibold">{userStats.totalVisits}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tours Completed</span>
                    <span className="font-semibold">{userStats.completedTours}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Archive Items</span>
                    <span className="font-semibold">{userStats.archiveItemsViewed}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Audio Stops</span>
                    <span className="font-semibold">{userStats.audioStopsCompleted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time Spent</span>
                    <span className="font-semibold">{userStats.totalTimeSpent}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Badges</h3>
                <div className="grid grid-cols-2 gap-3">
                  {userBadges.map((badge, index) => (
                    <div key={index} className="text-center p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-2"></div>
                      <span className="text-xs font-medium text-gray-700">{badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => {
              const CategoryIcon = getCategoryIcon(achievement.category);
              
              return (
                <div 
                  key={achievement.id}
                  className={`bg-white rounded-2xl p-6 shadow-lg border-2 transition-all duration-300 ${
                    achievement.unlocked 
                      ? `${getRarityBorder(achievement.rarity)} shadow-xl` 
                      : 'border-gray-200 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-3xl">{achievement.icon}</div>
                    <div className="flex items-center space-x-2">
                      <CategoryIcon className="w-4 h-4 text-gray-500" />
                      <div className={`px-2 py-1 rounded text-xs font-semibold ${
                        achievement.unlocked 
                          ? `text-white bg-gradient-to-r ${getRarityColor(achievement.rarity)}`
                          : 'text-gray-500 bg-gray-200'
                      }`}>
                        {achievement.rarity}
                      </div>
                    </div>
                  </div>
                  
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{achievement.title}</h4>
                  <p className="text-gray-600 text-sm mb-4">{achievement.description}</p>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Progress</span>
                      <span className="text-sm font-semibold">
                        {achievement.progress}/{achievement.maxProgress}
                      </span>
                    </div>
                    
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${
                          achievement.unlocked 
                            ? `bg-gradient-to-r ${getRarityColor(achievement.rarity)}`
                            : 'bg-gray-400'
                        }`}
                        style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                      ></div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-1 text-orange-600">
                        <Award className="w-4 h-4" />
                        <span className="text-sm font-semibold">+{achievement.rewards}</span>
                      </div>
                      
                      {achievement.unlocked && achievement.unlockedDate && (
                        <span className="text-xs text-gray-500">
                          {new Date(achievement.unlockedDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Monasteries Visited', value: userStats.totalVisits, icon: MapPin, color: 'from-blue-500 to-purple-500' },
              { label: 'Virtual Tours', value: userStats.completedTours, icon: Camera, color: 'from-green-500 to-teal-500' },
              { label: 'Archive Items', value: userStats.archiveItemsViewed, icon: Book, color: 'from-purple-500 to-pink-500' },
              { label: 'Audio Completed', value: userStats.audioStopsCompleted, icon: Headphones, color: 'from-orange-500 to-red-500' },
              { label: 'Festivals Attended', value: userStats.festivalsAttended, icon: Calendar, color: 'from-yellow-500 to-orange-500' },
              { label: 'Current Streak', value: `${userStats.streakDays} days`, icon: Zap, color: 'from-green-500 to-blue-500' },
              { label: 'Total Time', value: userStats.totalTimeSpent, icon: Clock, color: 'from-indigo-500 to-purple-500' },
              { label: 'Achievements', value: `${unlockedAchievements.length}/${totalAchievements}`, icon: Trophy, color: 'from-yellow-500 to-red-500' }
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'rewards' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">{userTokens} Tokens</h3>
              <p className="text-gray-600 mb-6">Your cultural exploration rewards</p>
              <div className="text-sm text-gray-500">
                Total rewards earned: +{totalRewardsEarned} tokens
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Token Usage</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Special Tours</span>
                    <span className="font-semibold text-blue-600">100 tokens</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Premium Content</span>
                    <span className="font-semibold text-purple-600">50 tokens</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Exclusive Events</span>
                    <span className="font-semibold text-green-600">200 tokens</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Earning More</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div>• Complete virtual tours (+25-50)</div>
                  <div>• Discover monasteries (+50-100)</div>
                  <div>• Attend festivals (+100-200)</div>
                  <div>• Unlock achievements (+50-500)</div>
                  <div>• Daily streaks (+10-20)</div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Next Level</h4>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600 mb-2">
                    Level {Math.floor(userTokens / 100) + 2}
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    {100 - (userTokens % 100)} tokens to go
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-orange-500"
                      style={{ width: `${(userTokens % 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileGamification;