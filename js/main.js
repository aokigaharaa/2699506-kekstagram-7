const PHOTO_COUNT = 25;
const MIN_LIKES = 15;
const MAX_LIKES = 200;
const MIN_COMMENTS = 0;
const MAX_COMMENTS = 30;

const PHOTO_DESCRIPTIONS = [
  'Утренний свет в городе.',
  'Прогулка у моря.',
  'Тихий вечер дома.',
  'Любимый маршрут на выходных.',
  'Небо перед закатом.',
  'Небольшое путешествие.',
  'Кофе и хороший день.',
  'Солнечный день в парке.',
  'Момент, который хочется запомнить.',
  'Красивый вид из окна.',
  'Новая находка на прогулке.',
  'Время для отдыха.',
  'Уютный уголок.',
  'Цвета этого дня.',
  'Встреча старых друзей.',
  'Дорога к новым впечатлениям.',
  'Немного летнего настроения.',
  'Люблю такие моменты.',
  'После дождя.',
  'Планы на вечер.',
  'Неспешное воскресенье.',
  'Кадр из небольшого путешествия.',
  'Всё самое интересное впереди.',
  'Найденное случайно красивое место.',
  'Один хороший день.'
];

const COMMENT_MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const COMMENTER_NAMES = ['Артём', 'Мария', 'Алексей', 'Ольга', 'Иван', 'Анна', 'Дмитрий', 'Елена'];

const getRandomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const getRandomArrayElement = (elements) => elements[getRandomInteger(0, elements.length - 1)];

const getRandomMessage = () => {
  const sentences = [...COMMENT_MESSAGES];
  const sentenceCount = getRandomInteger(1, 2);
  const message = [];

  while (message.length < sentenceCount) {
    const sentenceIndex = getRandomInteger(0, sentences.length - 1);
    message.push(sentences.splice(sentenceIndex, 1)[0]);
  }

  return message.join(' ');
};

let commentId = 0;

const createComment = () => {
  commentId += 1;

  return {
    id: commentId,
    avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
    message: getRandomMessage(),
    name: getRandomArrayElement(COMMENTER_NAMES)
  };
};

const createPhoto = (index) => ({
  id: index,
  url: `photos/${index}.jpg`,
  description: PHOTO_DESCRIPTIONS[index - 1],
  likes: getRandomInteger(MIN_LIKES, MAX_LIKES),
  comments: Array.from({ length: getRandomInteger(MIN_COMMENTS, MAX_COMMENTS) }, createComment)
});

export const photos = Array.from({ length: PHOTO_COUNT }, (_, index) => createPhoto(index + 1));
