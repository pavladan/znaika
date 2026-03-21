import { WordItem } from '@/types/game'

export const WORDS: WordItem[] = [
  // А
  { id: 'a1', word: 'АРБУЗ', syllables: ['АР', 'БУЗ'], letter: 'А', image: '🍉', category: 'food' },
  { id: 'a2', word: 'АИСТ', syllables: ['А', 'ИСТ'], letter: 'А', image: '🦢', category: 'animals' },
  { id: 'a3', word: 'АПЕЛЬСИН', syllables: ['А', 'ПЕЛ', 'СИН'], letter: 'А', image: '🍊', category: 'food' },

  // Б
  { id: 'b1', word: 'БАНАН', syllables: ['БА', 'НАН'], letter: 'Б', image: '🍌', category: 'food' },
  { id: 'b2', word: 'БАБОЧКА', syllables: ['БА', 'БОЧ', 'КА'], letter: 'Б', image: '🦋', category: 'animals' },
  { id: 'b3', word: 'БЕЛКА', syllables: ['БЕЛ', 'КА'], letter: 'Б', image: '🐿️', category: 'animals' },

  // В
  { id: 'v1', word: 'ВОЛК', syllables: ['ВОЛК'], letter: 'В', image: '🐺', category: 'animals' },
  { id: 'v2', word: 'ВОРОНА', syllables: ['ВО', 'РО', 'НА'], letter: 'В', image: '🐦‍⬛', category: 'animals' },
  { id: 'v3', word: 'ВИЛКА', syllables: ['ВИЛ', 'КА'], letter: 'В', image: '🍴', category: 'objects' },

  // Г
  { id: 'g1', word: 'ГРИБ', syllables: ['ГРИБ'], letter: 'Г', image: '🍄', category: 'nature' },
  { id: 'g2', word: 'ГРУША', syllables: ['ГРУ', 'ША'], letter: 'Г', image: '🍐', category: 'food' },
  { id: 'g3', word: 'ГУСЬ', syllables: ['ГУСЬ'], letter: 'Г', image: '🪿', category: 'animals' },

  // Д
  { id: 'd1', word: 'ДОМ', syllables: ['ДОМ'], letter: 'Д', image: '🏠', category: 'objects' },
  { id: 'd2', word: 'ДЕРЕВО', syllables: ['ДЕ', 'РЕ', 'ВО'], letter: 'Д', image: '🌳', category: 'nature' },
  { id: 'd3', word: 'ДЫНЯ', syllables: ['ДЫ', 'НЯ'], letter: 'Д', image: '🍈', category: 'food' },

  // Е
  { id: 'e1', word: 'ЕЛЬ', syllables: ['ЕЛЬ'], letter: 'Е', image: '🌲', category: 'nature' },
  { id: 'e2', word: 'ЕНОТ', syllables: ['Е', 'НОТ'], letter: 'Е', image: '🦝', category: 'animals' },
  { id: 'e3', word: 'ЕЖЕВИКА', syllables: ['Е', 'ЖЕ', 'ВИ', 'КА'], letter: 'Е', image: '🫐', category: 'food' },

  // Ё
  { id: 'yo1', word: 'ЁЖ', syllables: ['ЁЖ'], letter: 'Ё', image: '🦔', category: 'animals' },
  { id: 'yo2', word: 'ЁЛКА', syllables: ['ЁЛ', 'КА'], letter: 'Ё', image: '🎄', category: 'nature' },
  { id: 'yo3', word: 'ЁРШ', syllables: ['ЁРШ'], letter: 'Ё', image: '🐟', category: 'animals' },

  // Ж
  { id: 'zh1', word: 'ЖУК', syllables: ['ЖУК'], letter: 'Ж', image: '🐞', category: 'animals' },
  { id: 'zh2', word: 'ЖИРАФ', syllables: ['ЖИ', 'РАФ'], letter: 'Ж', image: '🦒', category: 'animals' },
  { id: 'zh3', word: 'ЖЕЛУДЬ', syllables: ['ЖЕ', 'ЛУДЬ'], letter: 'Ж', image: '🌰', category: 'nature' },

  // З
  { id: 'z1', word: 'ЗАЯЦ', syllables: ['ЗА', 'ЯЦ'], letter: 'З', image: '🐇', category: 'animals' },
  { id: 'z2', word: 'ЗЕБРА', syllables: ['ЗЕБ', 'РА'], letter: 'З', image: '🦓', category: 'animals' },
  { id: 'z3', word: 'ЗВЕЗДА', syllables: ['ЗВЕЗ', 'ДА'], letter: 'З', image: '⭐', category: 'nature' },

  // И
  { id: 'i1', word: 'ИГЛА', syllables: ['ИГ', 'ЛА'], letter: 'И', image: '🧵', category: 'objects' },
  { id: 'i2', word: 'ИНДЮК', syllables: ['ИН', 'ДЮК'], letter: 'И', image: '🦃', category: 'animals' },
  { id: 'i3', word: 'ИРИС', syllables: ['И', 'РИС'], letter: 'И', image: '🌸', category: 'nature' },

  // Й
  { id: 'jj1', word: 'ЙОГУРТ', syllables: ['ЙО', 'ГУРТ'], letter: 'Й', image: '🥛', category: 'food' },
  { id: 'jj2', word: 'МАЙКА', syllables: ['МАЙ', 'КА'], letter: 'Й', image: '👕', category: 'objects' },
  { id: 'jj3', word: 'ЗАЙКА', syllables: ['ЗАЙ', 'КА'], letter: 'Й', image: '🐇', category: 'animals' },

  // К
  { id: 'k1', word: 'КОТ', syllables: ['КОТ'], letter: 'К', image: '🐱', category: 'animals' },
  { id: 'k2', word: 'КОРОВА', syllables: ['КО', 'РО', 'ВА'], letter: 'К', image: '🐄', category: 'animals' },
  { id: 'k3', word: 'КЛУБНИКА', syllables: ['КЛУБ', 'НИ', 'КА'], letter: 'К', image: '🍓', category: 'food' },

  // Л
  { id: 'l1', word: 'ЛЕВ', syllables: ['ЛЕВ'], letter: 'Л', image: '🦁', category: 'animals' },
  { id: 'l2', word: 'ЛИСА', syllables: ['ЛИ', 'СА'], letter: 'Л', image: '🦊', category: 'animals' },
  { id: 'l3', word: 'ЛИМОН', syllables: ['ЛИ', 'МОН'], letter: 'Л', image: '🍋', category: 'food' },

  // М
  { id: 'm1', word: 'МАК', syllables: ['МАК'], letter: 'М', image: '🌺', category: 'nature' },
  { id: 'm2', word: 'МИШКА', syllables: ['МИШ', 'КА'], letter: 'М', image: '🐻', category: 'animals' },
  { id: 'm3', word: 'МАШИНА', syllables: ['МА', 'ШИ', 'НА'], letter: 'М', image: '🚗', category: 'objects' },

  // Н
  { id: 'n1', word: 'НОРКА', syllables: ['НОР', 'КА'], letter: 'Н', image: '🦦', category: 'animals' },
  { id: 'n2', word: 'НОЧЬ', syllables: ['НОЧЬ'], letter: 'Н', image: '🌙', category: 'nature' },
  { id: 'n3', word: 'НИТКА', syllables: ['НИТ', 'КА'], letter: 'Н', image: '🧵', category: 'objects' },

  // О
  { id: 'o1', word: 'ОБЕЗЬЯНА', syllables: ['О', 'БЕЗ', 'ЬЯ', 'НА'], letter: 'О', image: '🐒', category: 'animals' },
  { id: 'o2', word: 'ОБЛАКО', syllables: ['ОБ', 'ЛА', 'КО'], letter: 'О', image: '☁️', category: 'nature' },
  { id: 'o3', word: 'ОСЁЛ', syllables: ['О', 'СЁЛ'], letter: 'О', image: '🫏', category: 'animals' },

  // П
  { id: 'p1', word: 'ПЕТУХ', syllables: ['ПЕ', 'ТУХ'], letter: 'П', image: '🐓', category: 'animals' },
  { id: 'p2', word: 'ПЧЕЛА', syllables: ['ПЧЕ', 'ЛА'], letter: 'П', image: '🐝', category: 'animals' },
  { id: 'p3', word: 'ПОМИДОР', syllables: ['ПО', 'МИ', 'ДОР'], letter: 'П', image: '🍅', category: 'food' },

  // Р
  { id: 'r1', word: 'РЫБА', syllables: ['РЫ', 'БА'], letter: 'Р', image: '🐟', category: 'animals' },
  { id: 'r2', word: 'РОЗА', syllables: ['РО', 'ЗА'], letter: 'Р', image: '🌹', category: 'nature' },
  { id: 'r3', word: 'РАКЕТА', syllables: ['РА', 'КЕ', 'ТА'], letter: 'Р', image: '🚀', category: 'objects' },

  // С
  { id: 's1', word: 'СЛОН', syllables: ['СЛОН'], letter: 'С', image: '🐘', category: 'animals' },
  { id: 's2', word: 'СОБАКА', syllables: ['СО', 'БА', 'КА'], letter: 'С', image: '🐶', category: 'animals' },
  { id: 's3', word: 'СОЛНЦЕ', syllables: ['СОЛН', 'ЦЕ'], letter: 'С', image: '☀️', category: 'nature' },

  // Т
  { id: 't1', word: 'ТИГР', syllables: ['ТИГР'], letter: 'Т', image: '🐯', category: 'animals' },
  { id: 't2', word: 'ТЕЛЕФОН', syllables: ['ТЕ', 'ЛЕ', 'ФОН'], letter: 'Т', image: '📱', category: 'objects' },
  { id: 't3', word: 'ТОРТ', syllables: ['ТОРТ'], letter: 'Т', image: '🎂', category: 'food' },

  // У
  { id: 'u1', word: 'УТКА', syllables: ['УТ', 'КА'], letter: 'У', image: '🦆', category: 'animals' },
  { id: 'u2', word: 'УЛИТКА', syllables: ['У', 'ЛИТ', 'КА'], letter: 'У', image: '🐌', category: 'animals' },
  { id: 'u3', word: 'УШИ', syllables: ['У', 'ШИ'], letter: 'У', image: '👂', category: 'objects' },

  // Ф
  { id: 'f1', word: 'ФЛАМИНГО', syllables: ['ФЛА', 'МИН', 'ГО'], letter: 'Ф', image: '🦩', category: 'animals' },
  { id: 'f2', word: 'ФОНТАН', syllables: ['ФОН', 'ТАН'], letter: 'Ф', image: '⛲', category: 'objects' },
  { id: 'f3', word: 'ФЛАГ', syllables: ['ФЛАГ'], letter: 'Ф', image: '🚩', category: 'objects' },

  // Х
  { id: 'h1', word: 'ХОМЯК', syllables: ['ХО', 'МЯК'], letter: 'Х', image: '🐹', category: 'animals' },
  { id: 'h2', word: 'ХЛЕБ', syllables: ['ХЛЕБ'], letter: 'Х', image: '🍞', category: 'food' },
  { id: 'h3', word: 'ХВОСТ', syllables: ['ХВОСТ'], letter: 'Х', image: '🦊', category: 'animals' },

  // Ц
  { id: 'ts1', word: 'ЦЫПЛЁНОК', syllables: ['ЦЫП', 'ЛЁ', 'НОК'], letter: 'Ц', image: '🐥', category: 'animals' },
  { id: 'ts2', word: 'ЦВЕТОК', syllables: ['ЦВЕ', 'ТОК'], letter: 'Ц', image: '🌸', category: 'nature' },
  { id: 'ts3', word: 'ЦАПЛЯ', syllables: ['ЦАП', 'ЛЯ'], letter: 'Ц', image: '🦢', category: 'animals' },

  // Ч
  { id: 'ch1', word: 'ЧЕРЕПАХА', syllables: ['ЧЕ', 'РЕ', 'ПА', 'ХА'], letter: 'Ч', image: '🐢', category: 'animals' },
  { id: 'ch2', word: 'ЧАШКА', syllables: ['ЧАШ', 'КА'], letter: 'Ч', image: '☕', category: 'objects' },

  // Ш
  { id: 'sh1', word: 'ШАПКА', syllables: ['ШАП', 'КА'], letter: 'Ш', image: '🧢', category: 'objects' },
  { id: 'sh2', word: 'ШАРИК', syllables: ['ША', 'РИК'], letter: 'Ш', image: '🎈', category: 'objects' },

  // Щ
  { id: 'shh1', word: 'ЩУКА', syllables: ['ЩУ', 'КА'], letter: 'Щ', image: '🐠', category: 'animals' },
  { id: 'shh2', word: 'ЩЕНОК', syllables: ['ЩЕ', 'НОК'], letter: 'Щ', image: '🐶', category: 'animals' },
  { id: 'shh3', word: 'ЩЁКИ', syllables: ['ЩЁ', 'КИ'], letter: 'Щ', image: '😊', category: 'objects' },

  // Ъ (слова с твёрдым знаком — буква стоит в середине)
  { id: 'hrd1', word: 'ПОДЪЕЗД', syllables: ['ПОДЪ', 'ЕЗД'], letter: 'Ъ', image: '🏠', category: 'objects' },
  { id: 'hrd2', word: 'ОБЪЕКТ', syllables: ['ОБЪ', 'ЕКТ'], letter: 'Ъ', image: '🏗️', category: 'objects' },
  { id: 'hrd3', word: 'СЪЕЗД', syllables: ['СЪЕЗД'], letter: 'Ъ', image: '🎉', category: 'objects' },

  // Ы (буква стоит в середине/конце)
  { id: 'yy1', word: 'СЫР', syllables: ['СЫР'], letter: 'Ы', image: '🧀', category: 'food' },
  { id: 'yy2', word: 'РЫБ', syllables: ['РЫБ'], letter: 'Ы', image: '🐟', category: 'animals' },
  { id: 'yy3', word: 'ДЫМ', syllables: ['ДЫМ'], letter: 'Ы', image: '🏭', category: 'objects' },

  // Ь (слова с мягким знаком — буква стоит в середине/конце)
  { id: 'sft1', word: 'КОНЬ', syllables: ['КОНЬ'], letter: 'Ь', image: '🐎', category: 'animals' },
  { id: 'sft2', word: 'МЕДВЕДЬ', syllables: ['МЕД', 'ВЕДЬ'], letter: 'Ь', image: '🐻', category: 'animals' },
  { id: 'sft3', word: 'ПАЛЬТО', syllables: ['ПАЛЬ', 'ТО'], letter: 'Ь', image: '🧥', category: 'objects' },

  // Э
  { id: 'eh1', word: 'ЭКСКАВАТОР', syllables: ['ЭКС', 'КА', 'ВА', 'ТОР'], letter: 'Э', image: '🚜', category: 'objects' },
  { id: 'eh2', word: 'ЭМУ', syllables: ['Э', 'МУ'], letter: 'Э', image: '🦤', category: 'animals' },
  { id: 'eh3', word: 'ЭТАЖ', syllables: ['Э', 'ТАЖ'], letter: 'Э', image: '🏢', category: 'objects' },

  // Ю
  { id: 'yu1', word: 'ЮЛА', syllables: ['Ю', 'ЛА'], letter: 'Ю', image: '🌀', category: 'objects' },
  { id: 'yu2', word: 'ЮГ', syllables: ['ЮГ'], letter: 'Ю', image: '☀️', category: 'nature' },
  { id: 'yu3', word: 'ЮБКА', syllables: ['ЮБ', 'КА'], letter: 'Ю', image: '👗', category: 'objects' },

  // Я
  { id: 'ya1', word: 'ЯБЛОКО', syllables: ['ЯБ', 'ЛО', 'КО'], letter: 'Я', image: '🍎', category: 'food' },
  { id: 'ya2', word: 'ЯГОДА', syllables: ['Я', 'ГО', 'ДА'], letter: 'Я', image: '🫐', category: 'food' },
  { id: 'ya3', word: 'ЯЩЕРИЦА', syllables: ['Я', 'ЩЕ', 'РИ', 'ЦА'], letter: 'Я', image: '🦎', category: 'animals' },
]

// Short words (3-4 letters) for word-builder game
export const SHORT_WORDS = WORDS.filter(w => w.word.length <= 4)

// Words by letter
export const wordsByLetter = (letter: string) => WORDS.filter(w => w.letter === letter)

// Get random items from array
export function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

export function pickRandom<T>(arr: T[], count: number): T[] {
  return shuffle(arr).slice(0, count)
}
