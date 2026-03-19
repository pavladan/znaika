import { useParams, Navigate } from 'react-router-dom'
import { GAMES } from '@/data/games'
import FindLetterGame from '@/games/find-letter/FindLetterGame'
import WordBuilderGame from '@/games/word-builder/WordBuilderGame'
import LetterMatchGame from '@/games/letter-match/LetterMatchGame'
import OddOneOutGame from '@/games/odd-one-out/OddOneOutGame'
import SyllablesGame from '@/games/syllables/SyllablesGame'

export default function GamePage() {
  const { id } = useParams<{ id: string }>()
  const game = GAMES.find(g => g.id === id)

  if (!game) return <Navigate to="/" replace />

  switch (id) {
    case 'find-letter':
      return <FindLetterGame game={game} />
    case 'word-builder':
      return <WordBuilderGame game={game} />
    case 'letter-match':
      return <LetterMatchGame game={game} />
    case 'odd-one-out':
      return <OddOneOutGame game={game} />
    case 'syllables':
      return <SyllablesGame game={game} />
    default:
      return <Navigate to="/" replace />
  }
}
