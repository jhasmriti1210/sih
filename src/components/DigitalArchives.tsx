import React, { useState } from 'react';
import { Search, Filter, Eye, ZoomIn, BookOpen, Star, Download, Heart } from 'lucide-react';

interface ArchiveItem {
  id: string;
  title: string;
  titleLocal: string;
  type: 'manuscript' | 'mural' | 'photograph' | 'artifact';
  era: string;
  theme: string;
  monastery: string;
  description: string;
  image: string;
  resolution: string;
  rarity: 'common' | 'rare' | 'legendary';
  tags: string[];
}

interface DigitalArchivesProps {
  translations: any;
}

const DigitalArchives: React.FC<DigitalArchivesProps> = ({ translations }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<ArchiveItem | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const archives: ArchiveItem[] = [
    {
      id: 'prajnaparamita-ms',
      title: 'Prajnaparamita Sutra',
      titleLocal: 'ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པ།',
      type: 'manuscript',
      era: '12th Century',
      theme: 'Buddhist Philosophy',
      monastery: 'Rumtek Monastery',
      description: 'Ancient manuscript on the perfection of wisdom, handwritten in gold ink on palm leaves with intricate illuminations.',
      image: 'https://images.pexels.com/photos/8892430/pexels-photo-8892430.jpeg?auto=compress&cs=tinysrgb&w=800',
      resolution: '4K Ultra HD',
      rarity: 'legendary',
      tags: ['philosophy', 'wisdom', 'sutra', 'gold ink']
    },
    {
      id: 'mandala-mural',
      title: 'Kalachakra Mandala',
      titleLocal: 'དུས་འཁོར་དཀྱིལ་འཁོར།',
      type: 'mural',
      era: '16th Century',
      theme: 'Sacred Geometry',
      monastery: 'Pemayangtse Monastery',
      description: 'Intricate wall painting depicting the Wheel of Time mandala, representing the cosmos in Buddhist cosmology.',
      image: 'https://images.pexels.com/photos/6976946/pexels-photo-6976946.jpeg?auto=compress&cs=tinysrgb&w=800',
      resolution: '8K Ultra HD',
      rarity: 'rare',
      tags: ['mandala', 'sacred geometry', 'wheel of time', 'cosmos']
    },
    {
      id: 'guru-rinpoche-statue',
      title: 'Guru Padmasambhava Statue',
      titleLocal: 'གུ་རུ་པད་མ་འབྱུང་གནས།',
      type: 'artifact',
      era: '15th Century',
      theme: 'Religious Art',
      monastery: 'Tashiding Monastery',
      description: 'Sacred bronze statue of Guru Padmasambhava, the patron saint of Sikkim, adorned with precious stones and silk.',
      image: 'https://images.pexels.com/photos/8036804/pexels-photo-8036804.jpeg?auto=compress&cs=tinysrgb&w=800',
      resolution: '4K Ultra HD',
      rarity: 'legendary',
      tags: ['guru padmasambhava', 'bronze', 'precious stones', 'patron saint']
    },
    {
      id: 'monastery-1920',
      title: 'Enchey Monastery Archival Photo',
      titleLocal: 'ཨེན་ཅེའི་དགོན་པ།',
      type: 'photograph',
      era: '1920s',
      theme: 'Historical Documentation',
      monastery: 'Enchey Monastery',
      description: 'Rare black and white photograph showing the monastery in its original state before modern renovations.',
      image: 'https://images.pexels.com/photos/8892430/pexels-photo-8892430.jpeg?auto=compress&cs=tinysrgb&w=800',
      resolution: 'High Resolution Scan',
      rarity: 'rare',
      tags: ['historical', 'black and white', '1920s', 'original state']
    },
    {
      id: 'prayer-wheel',
      title: 'Sacred Prayer Wheel',
      titleLocal: 'མཎི་འཁོར་ལོ།',
      type: 'artifact',
      era: '14th Century',
      theme: 'Religious Practices',
      monastery: 'Dubdi Monastery',
      description: 'Ornate copper prayer wheel containing mantras and sacred texts, used for accumulating merit through spinning.',
      image: 'https://images.pexels.com/photos/6976946/pexels-photo-6976946.jpeg?auto=compress&cs=tinysrgb&w=800',
      resolution: '4K Ultra HD',
      rarity: 'common',
      tags: ['prayer wheel', 'copper', 'mantras', 'merit']
    },
    {
      id: 'thangka-painting',
      title: 'Medicine Buddha Thangka',
      titleLocal: 'སྨན་བླའི་ཐང་ཀ།',
      type: 'mural',
      era: '17th Century',
      theme: 'Healing Arts',
      monastery: 'Rumtek Monastery',
      description: 'Traditional thangka painting of the Medicine Buddha, painted with natural pigments and gold leaf on silk canvas.',
      image: 'https://images.pexels.com/photos/8036804/pexels-photo-8036804.jpeg?auto=compress&cs=tinysrgb&w=800',
      resolution: '6K Ultra HD',
      rarity: 'rare',
      tags: ['thangka', 'medicine buddha', 'natural pigments', 'healing']
    }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Items', count: archives.length },
    { value: 'manuscript', label: 'Manuscripts', count: archives.filter(a => a.type === 'manuscript').length },
    { value: 'mural', label: 'Murals', count: archives.filter(a => a.type === 'mural').length },
    { value: 'photograph', label: 'Photographs', count: archives.filter(a => a.type === 'photograph').length },
    { value: 'artifact', label: 'Artifacts', count: archives.filter(a => a.type === 'artifact').length }
  ];

  const themes = [...new Set(archives.map(a => a.theme))];
  const eras = [...new Set(archives.map(a => a.era))];

  const filteredArchives = archives.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.titleLocal.includes(searchTerm) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = selectedFilter === 'all' || item.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'manuscript': return BookOpen;
      case 'mural': return Star;
      case 'artifact': return Eye;
      default: return BookOpen;
    }
  };

  const toggleFavorite = (itemId: string) => {
    setFavorites(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  if (selectedItem) {
    return (
      <div className="h-screen bg-black flex">
        {/* Image Viewer */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="relative max-w-full max-h-full">
            <img 
              src={selectedItem.image} 
              alt={selectedItem.title}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              style={{ transform: `scale(${zoomLevel})` }}
            />
          </div>
        </div>

        {/* Info Panel */}
        <div className="w-96 bg-white h-full overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <button
                onClick={() => setSelectedItem(null)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200"
              >
                ×
              </button>
              <div className="flex space-x-2">
                <button
                  onClick={() => toggleFavorite(selectedItem.id)}
                  className={`p-2 rounded-full ${favorites.includes(selectedItem.id) ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-500'}`}
                >
                  <Heart className="w-4 h-4" />
                </button>
                <button className="p-2 bg-blue-100 text-blue-500 rounded-full">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className={`inline-flex px-3 py-1 rounded-full bg-gradient-to-r ${getRarityColor(selectedItem.rarity)} text-white text-xs font-semibold mb-4`}>
              {selectedItem.rarity.toUpperCase()}
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedItem.title}</h2>
            <p className="text-lg text-gray-600 font-serif mb-4">{selectedItem.titleLocal}</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <span className="text-sm text-gray-500">Era</span>
                <p className="font-medium">{selectedItem.era}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Type</span>
                <p className="font-medium capitalize">{selectedItem.type}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Theme</span>
                <p className="font-medium">{selectedItem.theme}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Resolution</span>
                <p className="font-medium">{selectedItem.resolution}</p>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
              <p className="text-gray-700 leading-relaxed">{selectedItem.description}</p>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-2">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {selectedItem.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t pt-6">
              <h4 className="font-semibold text-gray-900 mb-3">Zoom Controls</h4>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setZoomLevel(Math.max(0.5, zoomLevel - 0.25))}
                  className="px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  -
                </button>
                <span className="font-medium">{Math.round(zoomLevel * 100)}%</span>
                <button
                  onClick={() => setZoomLevel(Math.min(3, zoomLevel + 0.25))}
                  className="px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  +
                </button>
                <button
                  onClick={() => setZoomLevel(1)}
                  className="px-3 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Digital Archives</h1>
          <p className="text-xl text-gray-600">Explore ancient manuscripts, sacred art, and historical artifacts</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by title, theme, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl border border-gray-200 focus:border-purple-300 focus:ring focus:ring-purple-200 focus:ring-opacity-50"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700 font-medium">Filters:</span>
            </div>
            
            {filterOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setSelectedFilter(option.value)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedFilter === option.value
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-purple-50 border border-gray-200'
                }`}
              >
                {option.label} ({option.count})
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 flex justify-between items-center">
          <p className="text-gray-600">
            Showing {filteredArchives.length} of {archives.length} items
          </p>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <div className="w-5 h-5 grid grid-cols-2 gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-current rounded-sm"></div>
                ))}
              </div>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <div className="w-5 h-5 space-y-1">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-0.5 bg-current rounded"></div>
                ))}
              </div>
            </button>
          </div>
        </div>

        {/* Archive Items */}
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {filteredArchives.map((item) => {
            const TypeIcon = getTypeIcon(item.type);
            
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${getRarityBorder(item.rarity)} ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                <div className={`relative ${viewMode === 'list' ? 'w-48 h-32' : 'h-48'} overflow-hidden ${viewMode === 'list' ? 'rounded-l-2xl' : 'rounded-t-2xl'}`}>
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  
                  <div className={`absolute top-3 left-3 px-2 py-1 rounded-full bg-gradient-to-r ${getRarityColor(item.rarity)} text-white text-xs font-semibold`}>
                    {item.rarity}
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(item.id);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors ${
                      favorites.includes(item.id) 
                        ? 'bg-red-500/80 text-white' 
                        : 'bg-white/80 text-gray-600 hover:bg-white'
                    }`}
                  >
                    <Heart className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-3 left-3 flex items-center space-x-2 text-white">
                    <TypeIcon className="w-4 h-4" />
                    <span className="text-xs font-medium capitalize">{item.type}</span>
                  </div>
                </div>

                <div className="p-6 flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 font-serif mb-3">{item.titleLocal}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                    <div>
                      <span className="text-gray-500">Era:</span>
                      <span className="ml-1 font-medium">{item.era}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Theme:</span>
                      <span className="ml-1 font-medium">{item.theme}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-sm mb-4 line-clamp-2">{item.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <ZoomIn className="w-4 h-4 text-purple-500" />
                      <span className="text-xs text-gray-600">{item.resolution}</span>
                    </div>
                    
                    <div className="text-sm text-purple-600 font-medium">
                      View Details →
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredArchives.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-600">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DigitalArchives;