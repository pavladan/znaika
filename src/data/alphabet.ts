export interface LetterSentence {
  text: string
  emoji: string
  words: string[]
}

export interface LetterData {
  letter: string
  letterLower: string
  phonetic: string
  color: string
  bgColor: string
  emoji: string
  syllables: string[]
  sentences: LetterSentence[]
  isSign?: boolean   // true for Ъ and Ь — they have no sound
  signNote?: string  // explanation for sign letters
}

export interface AlphabetProgress {
  [letter: string]: {
    letter: boolean
    syllables: boolean
    words: boolean
    sentences: boolean
  }
}

const PROGRESS_KEY = 'znajka_alphabet_progress'

export function loadProgress(): AlphabetProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function saveProgress(progress: AlphabetProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
  } catch {
    // ignore
  }
}

export function markActivityDone(
  letter: string,
  activity: 'letter' | 'syllables' | 'words' | 'sentences'
): AlphabetProgress {
  const progress = loadProgress()
  if (!progress[letter]) {
    progress[letter] = { letter: false, syllables: false, words: false, sentences: false }
  }
  progress[letter][activity] = true
  saveProgress(progress)
  return progress
}

export function countDone(letter: string): number {
  const progress = loadProgress()
  const p = progress[letter]
  if (!p) return 0
  return [p.letter, p.syllables, p.words, p.sentences].filter(Boolean).length
}

export const ALPHABET: LetterData[] = [
  {
    letter: 'А', letterLower: 'а', phonetic: '[А]',
    color: '#E53935', bgColor: '#FFEBEE', emoji: '🍎',
    syllables: ['АУ', 'АИ', 'АО', 'АЭ', 'АЯ', 'АЁ'],
    sentences: [
      { text: 'Аня ест арбуз.', emoji: '🍉', words: ['Аня', 'ест', 'арбуз.'] },
      { text: 'Аист летит высоко.', emoji: '🦢', words: ['Аист', 'летит', 'высоко.'] },
      { text: 'У Ани апельсин.', emoji: '🍊', words: ['У', 'Ани', 'апельсин.'] },
    ],
  },
  {
    letter: 'Б', letterLower: 'б', phonetic: '[Б]',
    color: '#8E24AA', bgColor: '#F3E5F5', emoji: '🍌',
    syllables: ['БА', 'БО', 'БУ', 'БЫ', 'БИ', 'БЕ', 'БЁ', 'БЮ', 'БЯ', 'АБ', 'ОБ'],
    sentences: [
      { text: 'Бабочка села на цветок.', emoji: '🦋', words: ['Бабочка', 'села', 'на', 'цветок.'] },
      { text: 'Белка ест орех.', emoji: '🐿️', words: ['Белка', 'ест', 'орех.'] },
      { text: 'Банан жёлтый и вкусный.', emoji: '🍌', words: ['Банан', 'жёлтый', 'и', 'вкусный.'] },
    ],
  },
  {
    letter: 'В', letterLower: 'в', phonetic: '[В]',
    color: '#1E88E5', bgColor: '#E3F2FD', emoji: '🐺',
    syllables: ['ВА', 'ВО', 'ВУ', 'ВЫ', 'ВИ', 'ВЕ', 'ВЁ', 'ВЮ', 'ВЯ', 'АВ', 'ОВ'],
    sentences: [
      { text: 'Волк воет в лесу.', emoji: '🐺', words: ['Волк', 'воет', 'в', 'лесу.'] },
      { text: 'Ворона кричит громко.', emoji: '🐦‍⬛', words: ['Ворона', 'кричит', 'громко.'] },
      { text: 'Вилка лежит на столе.', emoji: '🍴', words: ['Вилка', 'лежит', 'на', 'столе.'] },
    ],
  },
  {
    letter: 'Г', letterLower: 'г', phonetic: '[Г]',
    color: '#43A047', bgColor: '#E8F5E9', emoji: '🍄',
    syllables: ['ГА', 'ГО', 'ГУ', 'ГЫ', 'ГИ', 'ГЕ', 'ГЁ', 'ГЮ', 'ГЯ', 'АГ', 'ОГ'],
    sentences: [
      { text: 'Гриб растёт в лесу.', emoji: '🍄', words: ['Гриб', 'растёт', 'в', 'лесу.'] },
      { text: 'Груша зелёная и сладкая.', emoji: '🍐', words: ['Груша', 'зелёная', 'и', 'сладкая.'] },
      { text: 'Гусь плывёт по реке.', emoji: '🪿', words: ['Гусь', 'плывёт', 'по', 'реке.'] },
    ],
  },
  {
    letter: 'Д', letterLower: 'д', phonetic: '[Д]',
    color: '#FB8C00', bgColor: '#FFF3E0', emoji: '🏠',
    syllables: ['ДА', 'ДО', 'ДУ', 'ДЫ', 'ДИ', 'ДЕ', 'ДЁ', 'ДЮ', 'ДЯ', 'АД', 'ОД'],
    sentences: [
      { text: 'Дом стоит у реки.', emoji: '🏠', words: ['Дом', 'стоит', 'у', 'реки.'] },
      { text: 'Дерево большое и высокое.', emoji: '🌳', words: ['Дерево', 'большое', 'и', 'высокое.'] },
      { text: 'Дыня жёлтая и сладкая.', emoji: '🍈', words: ['Дыня', 'жёлтая', 'и', 'сладкая.'] },
    ],
  },
  {
    letter: 'Е', letterLower: 'е', phonetic: '[ЙЭ]',
    color: '#00897B', bgColor: '#E0F2F1', emoji: '🌲',
    syllables: ['ЕА', 'ЕУ', 'ЕО', 'ЕИ', 'ЕЯ', 'ЕЮ'],
    sentences: [
      { text: 'Ель стоит в лесу.', emoji: '🌲', words: ['Ель', 'стоит', 'в', 'лесу.'] },
      { text: 'Ёж нашёл гриб.', emoji: '🦔', words: ['Ёж', 'нашёл', 'гриб.'] },
      { text: 'Ена ест ягоды.', emoji: '🫐', words: ['Ена', 'ест', 'ягоды.'] },
    ],
  },
  {
    letter: 'Ё', letterLower: 'ё', phonetic: '[ЙО]',
    color: '#5E35B1', bgColor: '#EDE7F6', emoji: '🦔',
    syllables: ['ЁЖ', 'ЁЛ', 'ЁА', 'ЁУ', 'ЁИ'],
    sentences: [
      { text: 'Ёжик нашёл грибок.', emoji: '🦔', words: ['Ёжик', 'нашёл', 'грибок.'] },
      { text: 'Ёлка зелёная и пышная.', emoji: '🎄', words: ['Ёлка', 'зелёная', 'и', 'пышная.'] },
      { text: 'Ёрш живёт в реке.', emoji: '🐟', words: ['Ёрш', 'живёт', 'в', 'реке.'] },
    ],
  },
  {
    letter: 'Ж', letterLower: 'ж', phonetic: '[Ж]',
    color: '#F4511E', bgColor: '#FBE9E7', emoji: '🐞',
    syllables: ['ЖА', 'ЖО', 'ЖУ', 'ЖИ', 'ЖЕ', 'АЖ', 'ОЖ', 'УЖ'],
    sentences: [
      { text: 'Жук летит над цветком.', emoji: '🐞', words: ['Жук', 'летит', 'над', 'цветком.'] },
      { text: 'Жираф ест листья.', emoji: '🦒', words: ['Жираф', 'ест', 'листья.'] },
      { text: 'Желудь упал с дуба.', emoji: '🌰', words: ['Желудь', 'упал', 'с', 'дуба.'] },
    ],
  },
  {
    letter: 'З', letterLower: 'з', phonetic: '[З]',
    color: '#039BE5', bgColor: '#E1F5FE', emoji: '🐇',
    syllables: ['ЗА', 'ЗО', 'ЗУ', 'ЗЫ', 'ЗИ', 'ЗЕ', 'ЗЁ', 'ЗЮ', 'ЗЯ', 'АЗ', 'ОЗ'],
    sentences: [
      { text: 'Заяц бежит по лесу.', emoji: '🐇', words: ['Заяц', 'бежит', 'по', 'лесу.'] },
      { text: 'Зебра пьёт воду.', emoji: '🦓', words: ['Зебра', 'пьёт', 'воду.'] },
      { text: 'Звезда светит ночью.', emoji: '⭐', words: ['Звезда', 'светит', 'ночью.'] },
    ],
  },
  {
    letter: 'И', letterLower: 'и', phonetic: '[И]',
    color: '#3949AB', bgColor: '#E8EAF6', emoji: '🧵',
    syllables: ['ИА', 'ИУ', 'ИО', 'ИЭ', 'ИЯ', 'ИЮ'],
    sentences: [
      { text: 'Игла острая и тонкая.', emoji: '🧵', words: ['Игла', 'острая', 'и', 'тонкая.'] },
      { text: 'Индюк гуляет во дворе.', emoji: '🦃', words: ['Индюк', 'гуляет', 'во', 'дворе.'] },
      { text: 'Иван играет в мяч.', emoji: '⚽', words: ['Иван', 'играет', 'в', 'мяч.'] },
    ],
  },
  {
    letter: 'Й', letterLower: 'й', phonetic: '[Й]',
    color: '#00ACC1', bgColor: '#E0F7FA', emoji: '🥛',
    syllables: ['ЙА', 'ЙО', 'ЙУ', 'ЙИ', 'ЙЭ', 'АЙ', 'ОЙ', 'УЙ'],
    sentences: [
      { text: 'Йогурт вкусный и полезный.', emoji: '🥛', words: ['Йогурт', 'вкусный', 'и', 'полезный.'] },
      { text: 'Майка синяя с полоской.', emoji: '👕', words: ['Майка', 'синяя', 'с', 'полоской.'] },
      { text: 'Зайка прыгнул в норку.', emoji: '🐇', words: ['Зайка', 'прыгнул', 'в', 'норку.'] },
    ],
  },
  {
    letter: 'К', letterLower: 'к', phonetic: '[К]',
    color: '#E91E63', bgColor: '#FCE4EC', emoji: '🐱',
    syllables: ['КА', 'КО', 'КУ', 'КЫ', 'КИ', 'КЕ', 'КЁ', 'КЮ', 'КЯ', 'АК', 'ОК'],
    sentences: [
      { text: 'Кот спит на диване.', emoji: '🐱', words: ['Кот', 'спит', 'на', 'диване.'] },
      { text: 'Корова даёт молоко.', emoji: '🐄', words: ['Корова', 'даёт', 'молоко.'] },
      { text: 'Клубника красная и сладкая.', emoji: '🍓', words: ['Клубника', 'красная', 'и', 'сладкая.'] },
    ],
  },
  {
    letter: 'Л', letterLower: 'л', phonetic: '[Л]',
    color: '#7CB342', bgColor: '#F1F8E9', emoji: '🦁',
    syllables: ['ЛА', 'ЛО', 'ЛУ', 'ЛЫ', 'ЛИ', 'ЛЕ', 'ЛЁ', 'ЛЮ', 'ЛЯ', 'АЛ', 'ОЛ'],
    sentences: [
      { text: 'Лев рычит в зоопарке.', emoji: '🦁', words: ['Лев', 'рычит', 'в', 'зоопарке.'] },
      { text: 'Лиса рыжая и хитрая.', emoji: '🦊', words: ['Лиса', 'рыжая', 'и', 'хитрая.'] },
      { text: 'Лимон кислый и жёлтый.', emoji: '🍋', words: ['Лимон', 'кислый', 'и', 'жёлтый.'] },
    ],
  },
  {
    letter: 'М', letterLower: 'м', phonetic: '[М]',
    color: '#6D4C41', bgColor: '#EFEBE9', emoji: '🐻',
    syllables: ['МА', 'МО', 'МУ', 'МЫ', 'МИ', 'МЕ', 'МЁ', 'МЮ', 'МЯ', 'АМ', 'ОМ'],
    sentences: [
      { text: 'Мишка любит мёд.', emoji: '🐻', words: ['Мишка', 'любит', 'мёд.'] },
      { text: 'Машина едет по дороге.', emoji: '🚗', words: ['Машина', 'едет', 'по', 'дороге.'] },
      { text: 'Мак растёт на поле.', emoji: '🌺', words: ['Мак', 'растёт', 'на', 'поле.'] },
    ],
  },
  {
    letter: 'Н', letterLower: 'н', phonetic: '[Н]',
    color: '#546E7A', bgColor: '#ECEFF1', emoji: '🦦',
    syllables: ['НА', 'НО', 'НУ', 'НЫ', 'НИ', 'НЕ', 'НЁ', 'НЮ', 'НЯ', 'АН', 'ОН'],
    sentences: [
      { text: 'Норка живёт у воды.', emoji: '🦦', words: ['Норка', 'живёт', 'у', 'воды.'] },
      { text: 'Ночь тёмная и тихая.', emoji: '🌙', words: ['Ночь', 'тёмная', 'и', 'тихая.'] },
      { text: 'Нитка длинная и белая.', emoji: '🧵', words: ['Нитка', 'длинная', 'и', 'белая.'] },
    ],
  },
  {
    letter: 'О', letterLower: 'о', phonetic: '[О]',
    color: '#FF6F00', bgColor: '#FFF8E1', emoji: '🐒',
    syllables: ['ОА', 'ОУ', 'ОИ', 'ОЭ', 'ОЯ', 'ОЮ'],
    sentences: [
      { text: 'Обезьяна ест банан.', emoji: '🐒', words: ['Обезьяна', 'ест', 'банан.'] },
      { text: 'Облако плывёт по небу.', emoji: '☁️', words: ['Облако', 'плывёт', 'по', 'небу.'] },
      { text: 'Осёл идёт по дороге.', emoji: '🫏', words: ['Осёл', 'идёт', 'по', 'дороге.'] },
    ],
  },
  {
    letter: 'П', letterLower: 'п', phonetic: '[П]',
    color: '#D81B60', bgColor: '#FCE4EC', emoji: '🐓',
    syllables: ['ПА', 'ПО', 'ПУ', 'ПЫ', 'ПИ', 'ПЕ', 'ПЁ', 'ПЮ', 'ПЯ', 'АП', 'ОП'],
    sentences: [
      { text: 'Петух кричит утром.', emoji: '🐓', words: ['Петух', 'кричит', 'утром.'] },
      { text: 'Пчела собирает мёд.', emoji: '🐝', words: ['Пчела', 'собирает', 'мёд.'] },
      { text: 'Помидор красный и сочный.', emoji: '🍅', words: ['Помидор', 'красный', 'и', 'сочный.'] },
    ],
  },
  {
    letter: 'Р', letterLower: 'р', phonetic: '[Р]',
    color: '#C62828', bgColor: '#FFEBEE', emoji: '🐟',
    syllables: ['РА', 'РО', 'РУ', 'РЫ', 'РИ', 'РЕ', 'РЁ', 'РЮ', 'РЯ', 'АР', 'ОР'],
    sentences: [
      { text: 'Рыба плавает в реке.', emoji: '🐟', words: ['Рыба', 'плавает', 'в', 'реке.'] },
      { text: 'Роза красивая и душистая.', emoji: '🌹', words: ['Роза', 'красивая', 'и', 'душистая.'] },
      { text: 'Ракета летит к звёздам.', emoji: '🚀', words: ['Ракета', 'летит', 'к', 'звёздам.'] },
    ],
  },
  {
    letter: 'С', letterLower: 'с', phonetic: '[С]',
    color: '#00838F', bgColor: '#E0F7FA', emoji: '🐘',
    syllables: ['СА', 'СО', 'СУ', 'СЫ', 'СИ', 'СЕ', 'СЁ', 'СЮ', 'СЯ', 'АС', 'ОС'],
    sentences: [
      { text: 'Слон большой и добрый.', emoji: '🐘', words: ['Слон', 'большой', 'и', 'добрый.'] },
      { text: 'Собака бежит за мячом.', emoji: '🐶', words: ['Собака', 'бежит', 'за', 'мячом.'] },
      { text: 'Солнце светит и греет.', emoji: '☀️', words: ['Солнце', 'светит', 'и', 'греет.'] },
    ],
  },
  {
    letter: 'Т', letterLower: 'т', phonetic: '[Т]',
    color: '#1565C0', bgColor: '#E3F2FD', emoji: '🐯',
    syllables: ['ТА', 'ТО', 'ТУ', 'ТЫ', 'ТИ', 'ТЕ', 'ТЁ', 'ТЮ', 'ТЯ', 'АТ', 'ОТ'],
    sentences: [
      { text: 'Тигр быстро бежит.', emoji: '🐯', words: ['Тигр', 'быстро', 'бежит.'] },
      { text: 'Торт вкусный и сладкий.', emoji: '🎂', words: ['Торт', 'вкусный', 'и', 'сладкий.'] },
      { text: 'Телефон лежит на столе.', emoji: '📱', words: ['Телефон', 'лежит', 'на', 'столе.'] },
    ],
  },
  {
    letter: 'У', letterLower: 'у', phonetic: '[У]',
    color: '#AD1457', bgColor: '#FCE4EC', emoji: '🦆',
    syllables: ['УА', 'УИ', 'УО', 'УЭ', 'УЯ', 'УЮ'],
    sentences: [
      { text: 'Утка плывёт по пруду.', emoji: '🦆', words: ['Утка', 'плывёт', 'по', 'пруду.'] },
      { text: 'Улитка ползёт по листу.', emoji: '🐌', words: ['Улитка', 'ползёт', 'по', 'листу.'] },
      { text: 'Уши слышат всё вокруг.', emoji: '👂', words: ['Уши', 'слышат', 'всё', 'вокруг.'] },
    ],
  },
  {
    letter: 'Ф', letterLower: 'ф', phonetic: '[Ф]',
    color: '#6A1B9A', bgColor: '#F3E5F5', emoji: '🦩',
    syllables: ['ФА', 'ФО', 'ФУ', 'ФЫ', 'ФИ', 'ФЕ', 'АФ', 'ОФ', 'УФ'],
    sentences: [
      { text: 'Фламинго стоит на одной ноге.', emoji: '🦩', words: ['Фламинго', 'стоит', 'на', 'одной', 'ноге.'] },
      { text: 'Фонтан бьёт в парке.', emoji: '⛲', words: ['Фонтан', 'бьёт', 'в', 'парке.'] },
      { text: 'Флаг развевается на ветру.', emoji: '🚩', words: ['Флаг', 'развевается', 'на', 'ветру.'] },
    ],
  },
  {
    letter: 'Х', letterLower: 'х', phonetic: '[Х]',
    color: '#558B2F', bgColor: '#F1F8E9', emoji: '🐹',
    syllables: ['ХА', 'ХО', 'ХУ', 'ХЫ', 'ХИ', 'ХЕ', 'АХ', 'ОХ', 'УХ'],
    sentences: [
      { text: 'Хомяк прячет зерно.', emoji: '🐹', words: ['Хомяк', 'прячет', 'зерно.'] },
      { text: 'Хлеб вкусный и мягкий.', emoji: '🍞', words: ['Хлеб', 'вкусный', 'и', 'мягкий.'] },
      { text: 'Хвост у лисы пушистый.', emoji: '🦊', words: ['Хвост', 'у', 'лисы', 'пушистый.'] },
    ],
  },
  {
    letter: 'Ц', letterLower: 'ц', phonetic: '[Ц]',
    color: '#00695C', bgColor: '#E0F2F1', emoji: '🐥',
    syllables: ['ЦА', 'ЦО', 'ЦУ', 'ЦЫ', 'ЦЕ', 'АЦ', 'ОЦ', 'УЦ'],
    sentences: [
      { text: 'Цыплёнок вышел из яйца.', emoji: '🐥', words: ['Цыплёнок', 'вышел', 'из', 'яйца.'] },
      { text: 'Цветок растёт у дороги.', emoji: '🌸', words: ['Цветок', 'растёт', 'у', 'дороги.'] },
      { text: 'Цапля стоит в воде.', emoji: '🦢', words: ['Цапля', 'стоит', 'в', 'воде.'] },
    ],
  },
  {
    letter: 'Ч', letterLower: 'ч', phonetic: '[Ч]',
    color: '#4527A0', bgColor: '#EDE7F6', emoji: '🐢',
    syllables: ['ЧА', 'ЧО', 'ЧУ', 'ЧИ', 'ЧЕ', 'АЧ', 'ОЧ', 'УЧ'],
    sentences: [
      { text: 'Черепаха ползёт медленно.', emoji: '🐢', words: ['Черепаха', 'ползёт', 'медленно.'] },
      { text: 'Чашка стоит на столе.', emoji: '☕', words: ['Чашка', 'стоит', 'на', 'столе.'] },
      { text: 'Чайка летит над морем.', emoji: '🐦', words: ['Чайка', 'летит', 'над', 'морем.'] },
    ],
  },
  {
    letter: 'Ш', letterLower: 'ш', phonetic: '[Ш]',
    color: '#E65100', bgColor: '#FBE9E7', emoji: '🧢',
    syllables: ['ША', 'ШО', 'ШУ', 'ШИ', 'ШЕ', 'АШ', 'ОШ', 'УШ'],
    sentences: [
      { text: 'Шапка лежит на полке.', emoji: '🧢', words: ['Шапка', 'лежит', 'на', 'полке.'] },
      { text: 'Шарик летит в небо.', emoji: '🎈', words: ['Шарик', 'летит', 'в', 'небо.'] },
      { text: 'Шмель жужжит над цветком.', emoji: '🐝', words: ['Шмель', 'жужжит', 'над', 'цветком.'] },
    ],
  },
  {
    letter: 'Щ', letterLower: 'щ', phonetic: '[Щ]',
    color: '#2E7D32', bgColor: '#E8F5E9', emoji: '🐠',
    syllables: ['ЩА', 'ЩО', 'ЩУ', 'ЩИ', 'ЩЕ', 'АЩ', 'ОЩ', 'УЩ'],
    sentences: [
      { text: 'Щука плавает в реке.', emoji: '🐠', words: ['Щука', 'плавает', 'в', 'реке.'] },
      { text: 'Щенок играет с мячом.', emoji: '🐶', words: ['Щенок', 'играет', 'с', 'мячом.'] },
      { text: 'Щёки у малыша румяные.', emoji: '😊', words: ['Щёки', 'у', 'малыша', 'румяные.'] },
    ],
  },
  {
    letter: 'Ъ', letterLower: 'ъ', phonetic: '—',
    color: '#757575', bgColor: '#F5F5F5', emoji: '📖',
    syllables: [],
    sentences: [
      { text: 'Подъезд дома чистый.', emoji: '🏠', words: ['Подъезд', 'дома', 'чистый.'] },
      { text: 'Объект находится далеко.', emoji: '🏗️', words: ['Объект', 'находится', 'далеко.'] },
      { text: 'Съезд был весёлым.', emoji: '🎉', words: ['Съезд', 'был', 'весёлым.'] },
    ],
    isSign: true,
    signNote: 'Твёрдый знак (Ъ) не обозначает звука. Он разделяет согласную и гласную: подъезд, объект, съезд.',
  },
  {
    letter: 'Ы', letterLower: 'ы', phonetic: '[Ы]',
    color: '#455A64', bgColor: '#ECEFF1', emoji: '🧀',
    syllables: ['ЫА', 'ЫО', 'ЫУ', 'ЫИ', 'ЫЭ'],
    sentences: [
      { text: 'Сыр жёлтый и вкусный.', emoji: '🧀', words: ['Сыр', 'жёлтый', 'и', 'вкусный.'] },
      { text: 'Рыба живёт в воде.', emoji: '🐟', words: ['Рыба', 'живёт', 'в', 'воде.'] },
      { text: 'Дым идёт из трубы.', emoji: '🏭', words: ['Дым', 'идёт', 'из', 'трубы.'] },
    ],
  },
  {
    letter: 'Ь', letterLower: 'ь', phonetic: '—',
    color: '#8D6E63', bgColor: '#EFEBE9', emoji: '📝',
    syllables: [],
    sentences: [
      { text: 'Конь бежит по полю.', emoji: '🐎', words: ['Конь', 'бежит', 'по', 'полю.'] },
      { text: 'Медведь ест малину.', emoji: '🐻', words: ['Медведь', 'ест', 'малину.'] },
      { text: 'Пальто висит на вешалке.', emoji: '🧥', words: ['Пальто', 'висит', 'на', 'вешалке.'] },
    ],
    isSign: true,
    signNote: 'Мягкий знак (Ь) не обозначает звука. Он делает согласную мягкой: конь, медведь, пальто.',
  },
  {
    letter: 'Э', letterLower: 'э', phonetic: '[Э]',
    color: '#F57F17', bgColor: '#FFFDE7', emoji: '🚜',
    syllables: ['ЭА', 'ЭУ', 'ЭО', 'ЭИ', 'ЭЯ'],
    sentences: [
      { text: 'Экскаватор роет яму.', emoji: '🚜', words: ['Экскаватор', 'роет', 'яму.'] },
      { text: 'Этот мяч синий.', emoji: '🔵', words: ['Этот', 'мяч', 'синий.'] },
      { text: 'Эму — большая птица.', emoji: '🦤', words: ['Эму', '—', 'большая', 'птица.'] },
    ],
  },
  {
    letter: 'Ю', letterLower: 'ю', phonetic: '[ЙУ]',
    color: '#0097A7', bgColor: '#E0F7FA', emoji: '🌀',
    syllables: ['ЮА', 'ЮО', 'ЮИ', 'ЮЭ', 'ЮЯ'],
    sentences: [
      { text: 'Юла крутится быстро.', emoji: '🌀', words: ['Юла', 'крутится', 'быстро.'] },
      { text: 'Юля любит рисовать.', emoji: '🎨', words: ['Юля', 'любит', 'рисовать.'] },
      { text: 'Юг тёплый и солнечный.', emoji: '☀️', words: ['Юг', 'тёплый', 'и', 'солнечный.'] },
    ],
  },
  {
    letter: 'Я', letterLower: 'я', phonetic: '[ЙА]',
    color: '#B71C1C', bgColor: '#FFEBEE', emoji: '🍎',
    syllables: ['ЯА', 'ЯО', 'ЯУ', 'ЯИ', 'ЯЭ'],
    sentences: [
      { text: 'Яблоко красное и сладкое.', emoji: '🍎', words: ['Яблоко', 'красное', 'и', 'сладкое.'] },
      { text: 'Ягода растёт в лесу.', emoji: '🫐', words: ['Ягода', 'растёт', 'в', 'лесу.'] },
      { text: 'Ящерица греется на солнце.', emoji: '🦎', words: ['Ящерица', 'греется', 'на', 'солнце.'] },
    ],
  },
]
