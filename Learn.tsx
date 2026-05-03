import { useState } from 'react';
import { X } from 'lucide-react';
import { articles } from '../data/articles';
import type { Article } from '../data/articles';

const categoryColors: Record<string, { bg: string; text: string }> = {
  'Отходы': { bg: 'bg-green-100', text: 'text-green-700' },
  'Вода': { bg: 'bg-blue-100', text: 'text-blue-700' },
  'Энергия': { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  'Биоразнообразие': { bg: 'bg-purple-100', text: 'text-purple-700' },
};

export default function Learn() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Учимся</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Простые объяснения сложных экологических тем
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-6">
          {articles.map((article) => (
            <div
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${categoryColors[article.category]?.bg} ${categoryColors[article.category]?.text}`}>
                  {article.category}
                </span>
                <h3 className="text-lg font-semibold text-gray-900 mt-3 mb-2">{article.title}</h3>
                <p className="text-gray-500 text-sm">{article.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20 bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${categoryColors[selectedArticle.category]?.bg} ${categoryColors[selectedArticle.category]?.text}`}>
                {selectedArticle.category}
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mt-4 mb-4">{selectedArticle.title}</h2>
              <p className="text-gray-600 leading-relaxed">{selectedArticle.content}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
