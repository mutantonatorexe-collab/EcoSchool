import { Link } from 'react-router-dom';
import {
  BookOpen, HelpCircle, MapPin, Lightbulb, MessageCircle,
  Leaf, Users, GraduationCap, ArrowRight, ArrowUpRight
} from 'lucide-react';

const stats = [
  { icon: BookOpen, value: '15+', label: 'Обучающих статей' },
  { icon: HelpCircle, value: '60', label: 'Вопросов в викторинах' },
  { icon: MapPin, value: '12+', label: 'Пунктов приёма' },
  { icon: Lightbulb, value: '30', label: 'Экологических советов' },
];

const features = [
  {
    icon: BookOpen,
    title: 'Учимся',
    description: 'Обучающие статьи по климату, отходам, воде, энергии и биоразнообразию',
    link: '/learn',
  },
  {
    icon: HelpCircle,
    title: 'Викторины',
    description: 'Интерактивные тесты для проверки знаний и заработка баллов',
    link: '/quizzes',
  },
  {
    icon: MapPin,
    title: 'Карта',
    description: 'Интерактивная карта пунктов приёма вторсырья в вашем городе',
    link: '/map',
  },
  {
    icon: Lightbulb,
    title: 'Советы',
    description: 'Практические рекомендации по экологичному образу жизни',
    link: '/tips',
  },
  {
    icon: MessageCircle,
    title: 'Форум',
    description: 'Обсуждения, вопросы и идеи от сообщества экологов',
    link: '/forum',
  },
  {
    icon: Leaf,
    title: 'О проекте',
    description: 'Информация о создателях и целях проекта',
    link: '#about',
  },
];

const team = [
  { initial: 'Р', name: 'Рассохин Денис', role: 'контент, HTML/CSS' },
  { initial: 'М', name: 'Марков Марат', role: 'статьи, инфографика' },
  { initial: 'П', name: 'Попов Дмитрий', role: 'проект-менеджмент, JS' },
  { initial: 'З', name: 'Замараев Кирилл', role: 'дизайн, Figma' },
];

export default function Home() {
  const scrollToAbout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-800 to-green-700 overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full border-2 border-white" />
          <div className="absolute top-20 right-20 w-60 h-60 rounded-full border-2 border-white" />
          <div className="absolute bottom-10 left-1/3 w-32 h-32 rounded-full border-2 border-white" />
          <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full border-2 border-white" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="relative z-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-white/90 text-sm font-medium border border-white/20 mb-6">
                Образовательный портал для подростков
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-2">
                Изучай экологию
              </h1>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-6" style={{ color: '#D9F99D' }}>
                интерактивно
              </h1>
              <p className="text-lg text-white/90 mb-8 max-w-lg leading-relaxed">
                Обучающие статьи, викторины, карта пунктов приёма вторсырья и полезные советы — всё в одном месте.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors"
                >
                  Начать учиться
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/quizzes"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                >
                  Пройти викторину
                </Link>
              </div>
            </div>

            {/* Right image */}
            <div className="relative hidden lg:block">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/hero-illustration.jpg"
                  alt="Экологическая иллюстрация"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-8 h-8 text-green-500 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Что есть на портале?</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Всё для изучения экологии в игровой и интерактивной форме
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <feature.icon className="w-10 h-10 text-green-500 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">{feature.description}</p>
                {feature.link.startsWith('#') ? (
                  <a
                    href={feature.link}
                    onClick={scrollToAbout}
                    className="inline-flex items-center gap-1 text-green-600 font-medium text-sm hover:text-green-700"
                  >
                    Перейти <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    to={feature.link}
                    className="inline-flex items-center gap-1 text-green-600 font-medium text-sm hover:text-green-700"
                  >
                    Перейти <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left content */}
            <div className="lg:col-span-3">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">О проекте</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                ЭкоШкола — это образовательный веб-портал, созданный группой учащихся 9А класса МБОУ СОШ №4 г. Великий Устюг под руководством учителя ОБЖ Березиной Ларисы Владимировны.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Проект нацелен на продвижение экологического образования среди подростков в игровой и интерактивной форме. Сайт содержит обучающие материалы, викторины с системой баллов, интерактивную карту пунктов приёма вторсырья, практические советы и форум для обсуждения экологических проблем.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                В ходе бета-тестирования 76% участников оценили контент как понятный и интересный, а 64% прошли хотя бы одну викторину.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                  <Users className="w-4 h-4" />
                  4 участника проекта
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                  <GraduationCap className="w-4 h-4" />
                  ОБЖ 9 класс
                </span>
              </div>
            </div>

            {/* Right team card */}
            <div className="lg:col-span-2">
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Команда проекта</h3>
                <div className="space-y-3">
                  {team.map((member, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-semibold shrink-0">
                        {member.initial}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{member.name}</div>
                        <div className="text-xs text-gray-500">{member.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Руководитель:</span> Березина Лариса Владимировна, учитель ОБЖ
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    МБОУ СОШ №4, г. Великий Устюг, 2025
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
