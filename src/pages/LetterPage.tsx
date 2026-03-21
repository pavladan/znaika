import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '@/components/Logo'
import { ALPHABET, loadProgress, markActivityDone, AlphabetProgress } from '@/data/alphabet'
import LearnLetterActivity from '@/games/learn-alphabet/LearnLetterActivity'
import SyllablesActivity from '@/games/learn-alphabet/SyllablesActivity'
import WordsActivity from '@/games/learn-alphabet/WordsActivity'
import SentencesActivity from '@/games/learn-alphabet/SentencesActivity'

type Tab = 'letter' | 'syllables' | 'words' | 'sentences'

const TABS: { id: Tab; label: string; emoji: string }[] = [
  { id: 'letter', label: 'Буква', emoji: '🔤' },
  { id: 'syllables', label: 'Слоги', emoji: '🔡' },
  { id: 'words', label: 'Слова', emoji: '📝' },
  { id: 'sentences', label: 'Предложения', emoji: '📖' },
]

export default function LetterPage() {
  const { letter } = useParams<{ letter: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<Tab>('letter')
  const [progress, setProgress] = useState<AlphabetProgress>({})

  const data = ALPHABET.find(d => d.letter === letter)

  useEffect(() => {
    setProgress(loadProgress())
  }, [])

  if (!data) {
    navigate('/')
    return null
  }

  const letterProgress = progress[data.letter] ?? {
    letter: false, syllables: false, words: false, sentences: false,
  }

  function handleComplete(tab: Tab) {
    const updated = markActivityDone(data!.letter, tab)
    setProgress(updated)
    // advance to next tab automatically
    const idx = TABS.findIndex(t => t.id === tab)
    if (idx < TABS.length - 1) {
      setTimeout(() => setActiveTab(TABS[idx + 1].id), 600)
    }
  }

  return (
    <div className="min-h-screen bg-game-bg flex flex-col">
      {/* Header */}
      <header
        className="bg-white shadow-card px-3 sm:px-8 py-3 sm:py-4 flex items-center justify-between gap-2"
      >
        <button
          onClick={() => navigate('/?tab=alphabet')}
          className="flex items-center gap-1 sm:gap-2 text-secondary font-bold
                     hover:text-secondary-dark transition-colors shrink-0"
        >
          <span className="text-xl sm:text-2xl">←</span>
          <Logo size="sm" showText={false} />
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          <span
            className="text-5xl sm:text-6xl font-extrabold leading-none"
            style={{ color: data.color }}
          >
            {data.letter}{data.letterLower}
          </span>
          <div className="flex flex-col">
            <span className="font-extrabold text-sm sm:text-game-base text-gray-500">
              Буква {data.phonetic !== '—' ? `· звук ${data.phonetic}` : '· знак'}
            </span>
            <ProgressBadge done={Object.values(letterProgress).filter(Boolean).length} total={4} color={data.color} />
          </div>
        </div>

        <span className="text-3xl sm:text-4xl">{data.emoji}</span>
      </header>

      {/* Tab bar */}
      <div className="bg-white border-b border-gray-100 px-2 sm:px-6 pt-1">
        <div className="flex gap-1 sm:gap-2 max-w-2xl mx-auto">
          {TABS.map(tab => {
            const isDone = letterProgress[tab.id]
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex-1 flex flex-col items-center py-2 sm:py-3 rounded-t-xl
                           font-bold text-xs sm:text-game-sm transition-all duration-200"
                style={{
                  background: isActive ? data.bgColor : 'transparent',
                  color: isActive ? data.color : '#9CA3AF',
                  borderBottom: isActive ? `3px solid ${data.color}` : '3px solid transparent',
                }}
              >
                <span className="text-lg sm:text-xl">{tab.emoji}</span>
                <span className="hidden sm:block mt-0.5">{tab.label}</span>
                {isDone && (
                  <span className="absolute top-1 right-1 text-xs">✅</span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Activity content */}
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full flex flex-col items-center p-3 sm:p-6 py-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-2xl"
            >
              {activeTab === 'letter' && (
                <LearnLetterActivity
                  letter={data.letter}
                  onComplete={() => handleComplete('letter')}
                />
              )}
              {activeTab === 'syllables' && (
                <SyllablesActivity
                  letter={data.letter}
                  onComplete={() => handleComplete('syllables')}
                />
              )}
              {activeTab === 'words' && (
                <WordsActivity
                  letter={data.letter}
                  onComplete={() => handleComplete('words')}
                />
              )}
              {activeTab === 'sentences' && (
                <SentencesActivity
                  letter={data.letter}
                  onComplete={() => handleComplete('sentences')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

function ProgressBadge({ done, total, color }: { done: number; total: number; color: string }) {
  if (done === 0) return null
  return (
    <span
      className="text-xs font-extrabold rounded-full px-2 py-0.5 mt-0.5"
      style={{ background: color + '22', color }}
    >
      {done}/{total} ✓
    </span>
  )
}
