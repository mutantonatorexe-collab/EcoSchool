import { useState } from 'react';
import { MessageSquare, User, Calendar, Plus } from 'lucide-react';
import { forumTopics, topicTypeColors } from '../data/forum';
import type { ForumTopic } from '../data/forum';

const filterTypes = ['Все', 'Обсуждение', 'Вопрос', 'Идея', 'Событие'] as const;

export default function Forum() {
  const [activeFilter, setActiveFilter] = useState<string>('Все');

  const filteredTopics = activeFilter === 'Все'
    ? forumTopics
    : forumTopics.filter((topic) => topic.type === activeFilter);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Форум</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Обсуждай экологические темы, задавай вопросы, делись опытом и предлагай идеи.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {filterTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActiveFilter(type)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === type
                    ? 'bg-green-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-green-50 hover:text-green-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors">
            <Plus className="w-4 h-4" />
            Новая тема
          </button>
        </div>

        {/* Topics List */}
        <div className="space-y-3">
          {filteredTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>

        {filteredTopics.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-400">Темы не найдены</p>
          </div>
        )}
      </div>
    </div>
  );
}

function TopicCard({ topic }: { topic: ForumTopic }) {
  const colors = topicTypeColors[topic.type];

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
          <User className="w-5 h-5 text-green-600" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium"
              style={{ backgroundColor: colors.bg, color: colors.text }}
            >
              {topic.type}
            </span>
          </div>
          <h3 className="text-base font-semibold text-gray-900 mb-2 hover:text-green-600 transition-colors">
            {topic.title}
          </h3>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {topic.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {topic.date}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5" />
              {topic.replies} ответов
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
