export type TopicType = 'Обсуждение' | 'Вопрос' | 'Идея' | 'Событие';

export interface ForumTopic {
  id: number;
  title: string;
  type: TopicType;
  author: string;
  date: string;
  replies: number;
}

export const topicTypeColors: Record<TopicType, { bg: string; text: string }> = {
  'Обсуждение': { bg: '#DCFCE7', text: '#15803D' },
  'Вопрос': { bg: '#DBEAFE', text: '#1D4ED8' },
  'Идея': { bg: '#FEF3C7', text: '#B45309' },
  'Событие': { bg: '#F3E8FF', text: '#7C3AED' }
};

export const forumTopics: ForumTopic[] = [
  {
    id: 1,
    title: 'Как убедить родителей начать сортировать мусор?',
    type: 'Вопрос',
    author: 'ЭкоФан_13',
    date: '20.04.2025',
    replies: 2
  },
  {
    id: 2,
    title: 'Идея: школьный экомарафон',
    type: 'Идея',
    author: 'КлассныйРуководитель',
    date: '18.04.2025',
    replies: 2
  },
  {
    id: 3,
    title: 'Субботник «Чистый берег» — 10 мая',
    type: 'Событие',
    author: 'АктивистВУ',
    date: '15.04.2025',
    replies: 3
  },
  {
    id: 4,
    title: 'Почему переработка пластика такая сложная?',
    type: 'Обсуждение',
    author: 'ЛюбопытныйНовичок',
    date: '22.04.2025',
    replies: 2
  },
  {
    id: 5,
    title: 'Как выбрать экошампунь?',
    type: 'Вопрос',
    author: 'ЗабочусьОПрироде',
    date: '23.04.2025',
    replies: 1
  },
  {
    id: 6,
    title: 'Мой переход на Zero Waste — опыт за полгода',
    type: 'Обсуждение',
    author: 'ZeroWasteДевушка',
    date: '10.04.2025',
    replies: 4
  }
];
