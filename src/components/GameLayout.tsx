import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Logo from './Logo'

interface GameLayoutProps {
  title: string
  icon: string
  color: string
  round?: number
  totalRounds?: number
  score?: number
  children: React.ReactNode
  onRestart?: () => void
  isComplete?: boolean
}

export default function GameLayout({
  title,
  icon,
  color,
  round,
  totalRounds,
  score,
  children,
  onRestart,
  isComplete,
}: GameLayoutProps) {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-game-bg flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-card px-3 sm:px-8 py-3 sm:py-4 flex items-center justify-between gap-2">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1 sm:gap-2 text-secondary font-bold
                     hover:text-secondary-dark transition-colors shrink-0"
        >
          <span className="text-xl sm:text-2xl">←</span>
          <Logo size="sm" showText={false} />
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <span className="text-2xl sm:text-3xl shrink-0">{icon}</span>
          <span
            className="font-extrabold text-base sm:text-game-lg truncate"
            style={{ color }}
          >
            {title}
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-6 shrink-0">
          {round !== undefined && totalRounds !== undefined && (
            <div className="text-sm sm:text-game-base font-bold text-gray-500">
              {round}/{totalRounds}
            </div>
          )}
          {score !== undefined && (
            <div className="flex items-center gap-1">
              <span className="text-lg sm:text-2xl">⭐</span>
              <span className="font-extrabold text-base sm:text-game-lg text-primary-dark">{score}</span>
            </div>
          )}
        </div>
      </header>

      {/* Progress bar */}
      {round !== undefined && totalRounds !== undefined && (
        <div className="h-2 sm:h-3 bg-gray-100">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: color }}
            initial={{ width: 0 }}
            animate={{ width: `${(round / totalRounds) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      )}

      {/* Content — centered on desktop, scrollable column on mobile */}
      <main className="flex-1 overflow-y-auto min-h-0">
        <div className="min-h-full flex flex-col items-center justify-center p-3 sm:p-8 py-4">
        {isComplete ? (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="text-7xl sm:text-9xl mb-4 sm:mb-6">🎉</div>
            <h2 className="text-game-2xl sm:text-game-3xl font-extrabold text-game-text mb-3 sm:mb-4">
              Молодец!
            </h2>
            {score !== undefined && (
              <div className="text-game-lg sm:text-game-xl text-primary-dark font-extrabold mb-6 sm:mb-8">
                ⭐ {score} очков!
              </div>
            )}
            <div className="flex gap-4 sm:gap-6 justify-center flex-wrap">
              {onRestart && (
                <button onClick={onRestart} className="btn-primary">
                  🔄 Ещё раз
                </button>
              )}
              <button onClick={() => navigate('/')} className="btn-secondary">
                🏠 В меню
              </button>
            </div>
          </motion.div>
        ) : (
          children
        )}
        </div>
      </main>
    </div>
  )
}
