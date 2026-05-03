import { useState } from 'react';
import {
  Lightbulb, Home, School, Bus, ShoppingBag,
  Droplets, Waves, Recycle, Thermometer, Plug,
  FileText, CupSoda, Battery, Users, Trash2, Monitor,
  Footprints, Bike, Car, PackageOpen, Apple
} from 'lucide-react';
import { tips } from '../data/tips';

const categories = ['Все категории', 'Дом', 'Школа', 'Транспорт', 'Покупки'] as const;

const categoryIcons: Record<string, React.ElementType> = {
  'Дом': Home,
  'Школа': School,
  'Транспорт': Bus,
  'Покупки': ShoppingBag,
};

const tipIconMap: Record<string, React.ElementType> = {
  Lightbulb, Droplets, Waves, Recycle, Thermometer, Plug,
  FileText, CupSoda, Battery, Users, Trash2, Monitor,
  Footprints, Bike, Bus, Car, ShoppingBag, Apple, PackageOpen
};

export default function Tips() {
  const [activeCategory, setActiveCategory] = useState<string>('Все категории');

  const filteredTips = activeCategory === 'Все категории'
    ? tips
    : tips.filter((tip) => tip.category === activeCategory);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Экологические советы</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Простые шаги для экологичной жизни: дома, в школе, в транспорте и при покупках.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat];
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-green-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-green-50 hover:text-green-700'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Tips Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTips.map((tip) => {
            const IconComponent = tipIconMap[tip.icon] || Lightbulb;
            return (
              <div
                key={tip.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                    {tip.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{tip.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{tip.description}</p>
                <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                  {tip.effect}
                </span>
              </div>
            );
          })}
        </div>

        {filteredTips.length === 0 && (
          <div className="text-center py-12">
            <Lightbulb className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-400">Советы не найдены</p>
          </div>
        )}
      </div>
    </div>
  );
}
