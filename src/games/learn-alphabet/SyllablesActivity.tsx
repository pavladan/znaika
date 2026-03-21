import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ALPHABET } from '@/data/alphabet'

interface Props {
  letter: string
  onComplete: () => void
}

const TILE_COLORS = [
  '#FF6B6B', '#FFB347', '#FFD700', '#87E37D', '#56C6F5',
  '#B39DDB', '#F06292', '#4DB6AC', '#FF8A65', '#AED581',
]

export default function SyllablesActivity({ letter, onComplete }: Props) {
  const data = ALPHABET.find(d => d.letter === letter)!
  const [clicked, setClickedSet] = useState<Set<number>>(new Set())
  const [done, setDone] = useState(false)

  if (data.isSign) {
    return <SignActivity letter={letter} onComplete={onComplete} />
  }

  function clickTile(idx: number) {
    const next = new Set(clicked)
    next.add(idx)
    setClickedSet(next)
    if (next.size >= data.syllables.length && !done) {
      setTimeout(() => setDone(true), 500)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="text-5xl sm:text-6xl font-extrabold mb-1" style={{ color: data.color }}>
          {data.letter}
        </div>
        <p className="text-game-base font-bold text-gray-500">
          Нажимай на слоги и читай их вслух! 🗣️
        </p>
      </motion.div>

      {/* Progress */}
      <div className="flex items-center gap-2 text-game-sm font-bold text-gray-400">
        <span>Прочитано:</span>
        <span style={{ color: data.color }} className="text-game-base font-extrabold">
          {clicked.size}/{data.syllables.length}
        </span>
      </div>

      {/* Syllable tiles */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
        {data.syllables.map((syl, idx) => {
          const isClicked = clicked.has(idx)
          const tileColor = TILE_COLORS[idx % TILE_COLORS.length]
          return (
            <motion.button
              key={syl}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.06, type: 'spring', stiffness: 300 }}
              onClick={() => clickTile(idx)}
              className="relative rounded-2xl font-extrabold select-none cursor-pointer"
              style={{
                background: isClicked ? tileColor : '#F3F4F6',
                color: isClicked ? '#fff' : '#374151',
                border: `3px solid ${isClicked ? tileColor : '#E5E7EB'}`,
                boxShadow: isClicked ? `0 6px 20px ${tileColor}66` : '0 2px 8px #0001',
                fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
                padding: '0.6em 1.1em',
                minWidth: '5rem',
              }}
              whileHover={{ scale: isClicked ? 1 : 1.08 }}
              whileTap={{ scale: 0.88 }}
            >
              {syl}
              {isClicked && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 text-lg"
                >
                  ✓
                </motion.span>
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Hint row */}
      {!done && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col items-center gap-1 text-gray-400 text-game-sm font-semibold"
        >
          <span>💡 Совет: читай каждый слог — сначала тихо, потом громче!</span>
        </motion.div>
      )}

      {/* Complete */}
      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-3"
          >
            <span className="text-5xl">🌟</span>
            <p className="text-game-lg font-extrabold text-green-600">Все слоги прочитаны!</p>
            <button onClick={onComplete} className="btn-primary text-game-lg px-8 py-3">
              Дальше →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function SignActivity({ letter, onComplete }: { letter: string; onComplete: () => void }) {
  const data = ALPHABET.find(d => d.letter === letter)!
  const [read, setRead] = useState(false)

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center gap-6 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 280 }}
        className="text-[8rem] font-extrabold"
        style={{ color: data.color }}
      >
        {data.letter}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-3xl p-5 sm:p-7 text-left"
        style={{ background: data.bgColor, border: `3px solid ${data.color}` }}
      >
        <p className="text-game-base sm:text-game-lg font-bold text-gray-700 leading-relaxed">
          {data.signNote}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col gap-3 w-full"
      >
        <p className="text-game-base font-bold text-gray-500">Примеры слов:</p>
        <div className="flex flex-wrap justify-center gap-3">
          {data.sentences.map((s, i) => (
            <span
              key={i}
              className="rounded-xl px-4 py-2 font-extrabold text-game-lg"
              style={{ background: data.bgColor, color: data.color, border: `2px solid ${data.color}` }}
            >
              {s.words[0]}
            </span>
          ))}
        </div>
      </motion.div>

      {!read ? (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={() => setRead(true)}
          className="btn-primary text-game-lg px-8 py-3"
        >
          Я прочитал(а)! ✓
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-5xl">🌟</span>
          <button onClick={onComplete} className="btn-primary text-game-lg px-8 py-3">
            Дальше →
          </button>
        </motion.div>
      )}
    </div>
  )
}
