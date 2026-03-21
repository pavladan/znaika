import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ALPHABET } from '@/data/alphabet'
import { wordsByLetter } from '@/data/words'

interface Props {
  letter: string
  onComplete: () => void
}

export default function WordsActivity({ letter, onComplete }: Props) {
  const data = ALPHABET.find(d => d.letter === letter)!
  const words = wordsByLetter(letter).slice(0, 5)
  const [activeIdx, setActiveIdx] = useState<number | null>(null)
  const [sylStep, setSylStep] = useState(0)  // how many syllables revealed
  const [done, setDoneSet] = useState<Set<number>>(new Set())
  const [allDone, setAllDone] = useState(false)

  function openCard(idx: number) {
    if (activeIdx === idx) return
    setActiveIdx(idx)
    setSylStep(0)
  }

  function nextSyllable() {
    const word = words[activeIdx!]
    const totalSyls = word.syllables.length
    if (sylStep < totalSyls) {
      setSylStep(s => s + 1)
    } else {
      // fully revealed — mark done
      const next = new Set(done)
      next.add(activeIdx!)
      setDoneSet(next)
      setActiveIdx(null)
      setSylStep(0)
      if (next.size >= words.length) {
        setTimeout(() => setAllDone(true), 400)
      }
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="text-5xl font-extrabold mb-1" style={{ color: data.color }}>
          {data.letter}
        </div>
        <p className="text-game-base font-bold text-gray-500">
          Нажимай на слова и читай по слогам! 📖
        </p>
      </motion.div>

      {/* Word cards */}
      <div className="flex flex-col gap-3 w-full">
        {words.map((word, idx) => {
          const isActive = activeIdx === idx
          const isDone = done.has(idx)

          return (
            <motion.div
              key={word.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl overflow-hidden cursor-pointer select-none"
              style={{
                background: isDone ? data.bgColor : isActive ? '#FFFDE7' : '#F9FAFB',
                border: `3px solid ${isDone ? data.color : isActive ? '#FFD600' : '#E5E7EB'}`,
                boxShadow: isActive ? '0 4px 20px #FFD60055' : '0 1px 4px #0001',
              }}
              onClick={() => !isDone && openCard(idx)}
            >
              <div className="flex items-center gap-4 p-3 sm:p-4">
                {/* Emoji */}
                <motion.span
                  className="text-5xl sm:text-6xl shrink-0"
                  animate={isActive ? { scale: [1, 1.15, 1] } : {}}
                  transition={{ duration: 0.4, repeat: isActive ? Infinity : 0, repeatDelay: 1.5 }}
                >
                  {word.image}
                </motion.span>

                {/* Syllable display */}
                <div className="flex-1 min-w-0">
                  {!isActive && !isDone && (
                    <div className="flex flex-wrap gap-1">
                      <span className="text-game-lg sm:text-game-xl font-extrabold" style={{ color: data.color }}>
                        {word.word.charAt(0)}
                      </span>
                      <span className="text-game-lg sm:text-game-xl font-bold text-gray-300">
                        {'_'.repeat(word.word.length - 1)}
                      </span>
                    </div>
                  )}
                  {(isActive || isDone) && (
                    <SyllableReveal
                      syllables={word.syllables}
                      target={letter}
                      color={data.color}
                      revealed={isDone ? word.syllables.length : sylStep}
                    />
                  )}
                  {isDone && (
                    <p className="text-game-sm text-gray-400 font-semibold mt-1">
                      {word.word}
                    </p>
                  )}
                </div>

                {/* Status icon */}
                {isDone && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-2xl shrink-0"
                  >
                    ✅
                  </motion.span>
                )}
                {!isDone && !isActive && (
                  <span className="text-2xl text-gray-300 shrink-0">▶</span>
                )}
              </div>

              {/* Syllable step buttons */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-yellow-200 px-4 py-3 flex justify-center"
                  >
                    <button
                      onClick={e => { e.stopPropagation(); nextSyllable() }}
                      className="rounded-xl px-6 py-2 font-extrabold text-white text-game-base"
                      style={{ background: data.color }}
                    >
                      {sylStep === 0
                        ? '▶ Начать читать'
                        : sylStep < word.syllables.length
                          ? `▶ Следующий слог (${sylStep + 1}/${word.syllables.length})`
                          : '✓ Прочитано!'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>

      {/* All done */}
      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-3"
          >
            <span className="text-5xl">🏆</span>
            <p className="text-game-lg font-extrabold text-green-600">Все слова прочитаны!</p>
            <button onClick={onComplete} className="btn-primary text-game-lg px-8 py-3">
              Дальше →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function SyllableReveal({
  syllables, target, color, revealed,
}: {
  syllables: string[]
  target: string
  color: string
  revealed: number
}) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      {syllables.map((syl, i) => {
        const isRevealed = i < revealed
        const hasTarget = syl.toUpperCase().includes(target.toUpperCase())
        return (
          <span key={i}>
            {i > 0 && isRevealed && (
              <span className="text-gray-300 font-bold mx-0.5">·</span>
            )}
            <motion.span
              initial={isRevealed && i === revealed - 1 ? { scale: 1.4, color } : {}}
              animate={{ scale: 1 }}
              className="font-extrabold text-game-lg sm:text-game-xl"
              style={{
                color: isRevealed ? (hasTarget ? color : '#374151') : '#E5E7EB',
              }}
            >
              {syl}
            </motion.span>
          </span>
        )
      })}
    </div>
  )
}
