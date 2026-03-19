import { motion } from 'framer-motion'
import Logo from '@/components/Logo'
import GameCard from '@/components/GameCard'
import { GAMES } from '@/data/games'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-game-bg flex flex-col">
      {/* Header */}
      <header className="py-10 px-8 flex flex-col items-center gap-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Logo size="lg" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <span className="text-3xl">📚</span>
          <span className="text-game-base font-bold text-gray-500">
            Буквы и чтение · 5–8 лет
          </span>
          <span className="text-3xl">✏️</span>
        </motion.div>
      </header>

      {/* Games Grid */}
      <main className="flex-1 px-8 pb-12">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-game-xl font-extrabold text-center text-game-text mb-8"
        >
          Выбери игру:
        </motion.h2>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {GAMES.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-gray-400 font-semibold text-game-sm">
        Знайка — образовательная платформа для детей 🦉
      </footer>
    </div>
  )
}
