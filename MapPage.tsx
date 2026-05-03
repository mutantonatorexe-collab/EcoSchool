import { useState, useMemo } from 'react';
import { Search, Filter, Plus, MapPin } from 'lucide-react';
import { mapPoints, categoryColors } from '../data/mapPoints';
import type { MapCategory } from '../data/mapPoints';

const allCategories = Object.keys(categoryColors) as MapCategory[];

export default function MapPage() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<MapCategory | null>(null);
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredPoints = useMemo(() => {
    return mapPoints.filter((point) => {
      const matchesSearch =
        search === '' ||
        point.name.toLowerCase().includes(search.toLowerCase()) ||
        point.address.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = activeFilter === null || point.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  const handlePointClick = (pointId: number) => {
    setSelectedPoint(pointId);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Карта пунктов приёма</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Найди ближайший пункт приёма вторсырья, батареек, одежды и других материалов.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Поиск по названию или адресу..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="w-4 h-4" />
              Фильтры
            </button>
            {showFilters && (
              <div className="absolute top-full mt-2 right-0 bg-white rounded-xl shadow-lg border border-gray-100 p-3 z-20 min-w-[200px]">
                <div className="space-y-1">
                  <button
                    onClick={() => { setActiveFilter(null); setShowFilters(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeFilter === null ? 'bg-green-50 text-green-700 font-medium' : 'hover:bg-gray-50'
                    }`}
                  >
                    Все категории
                  </button>
                  {allCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setActiveFilter(cat); setShowFilters(false); }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${
                        activeFilter === cat ? 'bg-green-50 text-green-700 font-medium' : 'hover:bg-gray-50'
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: categoryColors[cat] }} />
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors">
            <Plus className="w-4 h-4" />
            Добавить точку
          </button>
        </div>

        {/* Map + List */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* SVG Map */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-4">
            <div className="relative w-full aspect-square max-h-[500px]">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Background */}
                <rect x="0" y="0" width="100" height="100" fill="#F0FDF4" rx="8" />

                {/* District labels */}
                <text x="15" y="15" fontSize="3" fill="#15803D" fontWeight="600">р-н Северный</text>
                <text x="45" y="50" fontSize="3" fill="#15803D" fontWeight="600">Центр</text>
                <text x="15" y="75" fontSize="3" fill="#15803D" fontWeight="600">Заводской р-н</text>
                <text x="65" y="55" fontSize="3" fill="#3B82F6" fontWeight="600">р. Сухона</text>

                {/* River */}
                <rect x="60" y="35" width="35" height="6" fill="#BFDBFE" rx="3" opacity="0.6" />
                <rect x="55" y="65" width="40" height="6" fill="#BFDBFE" rx="3" opacity="0.6" />

                {/* Streets (simplified grid) */}
                <line x1="20" y1="30" x2="80" y2="30" stroke="#E5E7EB" strokeWidth="0.5" />
                <line x1="20" y1="45" x2="60" y2="45" stroke="#E5E7EB" strokeWidth="0.5" />
                <line x1="20" y1="60" x2="80" y2="60" stroke="#E5E7EB" strokeWidth="0.5" />
                <line x1="20" y1="75" x2="80" y2="75" stroke="#E5E7EB" strokeWidth="0.5" />
                <line x1="25" y1="20" x2="25" y2="85" stroke="#E5E7EB" strokeWidth="0.5" />
                <line x1="40" y1="20" x2="40" y2="85" stroke="#E5E7EB" strokeWidth="0.5" />
                <line x1="55" y1="20" x2="55" y2="85" stroke="#E5E7EB" strokeWidth="0.5" />
                <line x1="70" y1="20" x2="70" y2="85" stroke="#E5E7EB" strokeWidth="0.5" />

                {/* Points */}
                {filteredPoints.map((point) => (
                  <g
                    key={point.id}
                    onClick={() => handlePointClick(point.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={selectedPoint === point.id ? 4 : 3}
                      fill={categoryColors[point.category]}
                      stroke="white"
                      strokeWidth="1"
                      opacity={selectedPoint && selectedPoint !== point.id ? 0.4 : 1}
                    >
                      <animate
                        attributeName="r"
                        values={`${selectedPoint === point.id ? 4 : 3};${selectedPoint === point.id ? 5 : 4};${selectedPoint === point.id ? 4 : 3}`}
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                ))}
              </svg>
            </div>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap gap-3">
              <span className="text-sm text-gray-500 font-medium">Легенда:</span>
              {allCategories.map((cat) => (
                <div key={cat} className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: categoryColors[cat] }} />
                  <span className="text-xs text-gray-600">{cat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Points List */}
          <div className="space-y-3 max-h-[560px] overflow-y-auto pr-1">
            {filteredPoints.map((point) => (
              <div
                key={point.id}
                onClick={() => handlePointClick(point.id)}
                className={`bg-white rounded-xl p-4 shadow-sm cursor-pointer transition-all ${
                  selectedPoint === point.id ? 'ring-2 ring-green-500 shadow-md' : 'hover:shadow-md'
                }`}
              >
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 shrink-0 mt-0.5"
                    style={{ color: categoryColors[point.category] }}
                  />
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-gray-900 truncate">{point.name}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{point.address}</p>
                    <span
                      className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-medium text-white"
                      style={{ backgroundColor: categoryColors[point.category] }}
                    >
                      {point.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {filteredPoints.length === 0 && (
              <div className="text-center py-8 text-gray-400">
                <MapPin className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Пункты не найдены</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
