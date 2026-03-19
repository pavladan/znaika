import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GameMeta } from '@/types/game'

interface GameCardProps {
  game: GameMeta
  index: number
}

export default function GameCard({ game, index }: GameCardProps) {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4, ease: 'easeOut' }}
      className="game-card-menu"
      style={{ backgroundColor: game.bgColor }}
      onClick={() => navigate(`/game/${game.id}`)}
    >
      <div
        className="text-4xl sm:text-6xl animate-float"
        style={{ animationDelay: `${index * 0.3}s` }}
      >
        {game.icon}
      </div>

      <div
        className="text-base sm:text-game-lg font-extrabold text-center leading-tight"
        style={{ color: game.color }}
      >
        {game.title}
      </div>

      <p className="text-sm sm:text-game-sm text-gray-600 text-center font-semibold leading-snug hidden sm:block">
        {game.description}
      </p>

      <div
        className="px-3 py-1 sm:px-4 sm:py-2 rounded-full text-white font-bold text-xs sm:text-game-sm"
        style={{ backgroundColor: game.color }}
      >
        {game.ageMin}–{game.ageMax} лет
      </div>
    </motion.div>
  )
}
