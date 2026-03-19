export interface WordItem {
  id: string
  word: string
  syllables: string[]
  letter: string
  image: string // emoji
  category: string
}

export interface GameMeta {
  id: string
  title: string
  description: string
  icon: string
  color: string
  bgColor: string
  ageMin: number
  ageMax: number
  category: 'letters'
}

export type GameStatus = 'playing' | 'correct' | 'incorrect' | 'complete'
