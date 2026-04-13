import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '@/components/Logo'
import GameCard from '@/components/GameCard'
import { GAMES } from '@/data/games'
import { ALPHABET, loadProgress, countDone, AlphabetProgress } from '@/data/alphabet'

type Tab = 'games' | 'alphabet'

export default function HomePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const activeTab: Tab = location.pathname === '/learn-alphabet' ? 'alphabet' : 'games'
  const [progress, setProgress] = useState<AlphabetProgress>({})

  useEffect(() => {
    setProgress(loadProgress())
  }, [])

  const handleTabChange = (tab: Tab) => {
    navigate(tab === 'alphabet' ? '/learn-alphabet' : '/')
  }

  return (
    <div className="min-h-screen bg-game-bg flex flex-col">
      {/* Header */}
      <header className="py-6 sm:py-10 px-8 flex flex-col items-center gap-3 sm:gap-4">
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

      {/* Tab bar */}
      <div className="bg-white shadow-sm sticky top-0 z-10 px-4 sm:px-8">
        <div className="flex max-w-5xl mx-auto">
          {[
            { id: 'games' as Tab, label: 'Игры', emoji: '🎮' },
            { id: 'alphabet' as Tab, label: 'Учим алфавит', emoji: '🔤' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className="relative flex-1 flex items-center justify-center gap-2 py-3 sm:py-4
                         font-extrabold text-sm sm:text-game-base transition-all duration-200"
              style={{
                color: activeTab === tab.id ? '#1E88E5' : '#9CA3AF',
                borderBottom: activeTab === tab.id ? '3px solid #1E88E5' : '3px solid transparent',
              }}
            >
              <span className="text-xl sm:text-2xl">{tab.emoji}</span>
              <span>{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 px-4 sm:px-8 pb-12 pt-6">
        <AnimatePresence mode="wait">
          {activeTab === 'games' ? (
            <motion.div
              key="games"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="text-game-xl font-extrabold text-center text-game-text mb-8">
                Выбери игру:
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {GAMES.map((game, index) => (
                  <GameCard key={game.id} game={game} index={index} />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="alphabet"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="text-game-xl font-extrabold text-center text-game-text mb-2">
                Алфавит
              </h2>
              <p className="text-center text-gray-500 font-semibold mb-8 text-game-base">
                Выбери букву, чтобы начать учиться 👆
              </p>
              <AlphabetGrid progress={progress} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-gray-400 font-semibold text-game-sm">
        Знайка — образовательная платформа для детей 🦉
      </footer>
    </div>
  )
}

function AlphabetGrid({ }: { progress: AlphabetProgress }) {
  const navigate = useNavigate()

  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 sm:gap-3 max-w-4xl mx-auto">
      {ALPHABET.map((item, idx) => {
        const done = countDone(item.letter)
        const isDone = done === 4
        const hasProgress = done > 0

        return (
          <motion.button
            key={item.letter}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.02, type: 'spring', stiffness: 300 }}
            onClick={() => navigate(`/alphabet/${item.letter}`)}
            className="relative flex flex-col items-center justify-center rounded-2xl p-2 sm:p-3
                       aspect-square cursor-pointer select-none transition-transform
                       active:scale-95"
            style={{
              background: isDone ? item.bgColor : hasProgress ? item.bgColor + 'AA' : item.bgColor + '66',
              border: `2px solid ${hasProgress ? item.color : item.color + '88'}`,
              boxShadow: hasProgress
                ? `0 3px 12px ${item.color}44`
                : '0 1px 4px #0001',
            }}
            whileHover={{ scale: 1.08, boxShadow: `0 5px 16px ${item.color}55` }}
            whileTap={{ scale: 0.92 }}
          >
            {/* Letter */}
            <span
              className="font-extrabold leading-none"
              style={{
                fontSize: 'clamp(1.5rem, 5vw, 2.2rem)',
                color: hasProgress ? item.color : item.color + 'BB',
              }}
            >
              {item.letter}
            </span>

            {/* Emoji */}
            <span className="text-sm sm:text-base mt-0.5">{item.emoji}</span>

            {/* Progress pip */}
            {hasProgress && !isDone && (
              <div className="absolute bottom-1 right-1 flex gap-0.5">
                {[0, 1, 2, 3].map(i => (
                  <div
                    key={i}
                    className="w-1 h-1 rounded-full"
                    style={{ background: i < done ? item.color : '#E5E7EB' }}
                  />
                ))}
              </div>
            )}

            {/* Done badge */}
            {isDone && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1.5 -right-1.5 text-base"
              >
                ⭐
              </motion.span>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}
