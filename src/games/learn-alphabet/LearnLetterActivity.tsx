import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ALPHABET } from '@/data/alphabet'
import { wordsByLetter } from '@/data/words'

interface Props {
  letter: string
  onComplete: () => void
}

export default function LearnLetterActivity({ letter, onComplete }: Props) {
  const data = ALPHABET.find(d => d.letter === letter)!
  const words = wordsByLetter(letter).slice(0, 3)
  const [revealed, setRevealedSet] = useState<Set<number>>(new Set())
  const [done, setDone] = useState(false)

  function revealCard(idx: number) {
    const next = new Set(revealed)
    next.add(idx)
    setRevealedSet(next)
    if (next.size >= words.length && !done) {
      setTimeout(() => setDone(true), 400)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-6">
      {/* Letter display */}
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        className="flex flex-col items-center"
      >
        <div
          className="text-[9rem] sm:text-[11rem] font-extrabold leading-none select-none drop-shadow-lg"
          style={{ color: data.color }}
        >
          {data.letter}{data.letterLower}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-1 text-game-lg font-bold text-gray-500"
        >
          Буква говорит <span className="font-extrabold" style={{ color: data.color }}>{data.phonetic}</span>
        </motion.div>
      </motion.div>

      {/* Instruction */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-game-base font-bold text-gray-600 text-center"
      >
        Нажми на каждую картинку, чтобы узнать слово 👆
      </motion.p>

      {/* Word cards */}
      <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full">
        {words.map((word, idx) => {
          const isRevealed = revealed.has(idx)
          return (
            <motion.button
              key={word.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + idx * 0.15 }}
              onClick={() => revealCard(idx)}
              className="relative flex flex-col items-center justify-center rounded-2xl p-3 sm:p-5 cursor-pointer select-none transition-transform active:scale-95"
              style={{
                background: isRevealed ? data.bgColor : '#F8F9FA',
                border: `3px solid ${isRevealed ? data.color : '#E0E0E0'}`,
                boxShadow: isRevealed ? `0 4px 16px ${data.color}44` : '0 2px 8px #0001',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-5xl sm:text-6xl mb-2">{word.image}</span>
              <AnimatePresence>
                {isRevealed && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center"
                  >
                    <WordWithHighlight word={word.word} target={letter} color={data.color} />
                  </motion.div>
                )}
              </AnimatePresence>
              {!isRevealed && (
                <span className="text-2xl mt-1">❓</span>
              )}
              {isRevealed && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 text-xl"
                >
                  ✅
                </motion.span>
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Complete button */}
      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-3"
          >
            <span className="text-5xl">🎉</span>
            <p className="text-game-lg font-extrabold text-green-600">Молодец! Ты узнал букву!</p>
            <button
              onClick={onComplete}
              className="btn-primary text-game-lg px-8 py-3"
            >
              Дальше →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function WordWithHighlight({ word, target, color }: { word: string; target: string; color: string }) {
  return (
    <div className="flex flex-wrap justify-center gap-0 text-game-base sm:text-game-lg font-extrabold">
      {word.split('').map((ch, i) => (
        <span
          key={i}
          style={ch.toUpperCase() === target.toUpperCase() ? { color, textDecoration: 'underline' } : { color: '#374151' }}
        >
          {ch}
        </span>
      ))}
    </div>
  )
}
