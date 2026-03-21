import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ALPHABET } from '@/data/alphabet'

interface Props {
  letter: string
  onComplete: () => void
}

export default function SentencesActivity({ letter, onComplete }: Props) {
  const data = ALPHABET.find(d => d.letter === letter)!
  const sentences = data.sentences
  const [sentenceIdx, setSentenceIdx] = useState(0)
  const [wordStep, setWordStep] = useState(0)   // how many words of current sentence shown
  const [doneSentences, setDoneSentences] = useState<Set<number>>(new Set())
  const [allDone, setAllDone] = useState(false)

  const current = sentences[sentenceIdx]
  const isFullyShown = wordStep >= current.words.length
  const isLastSentence = sentenceIdx === sentences.length - 1

  function advance() {
    if (!isFullyShown) {
      setWordStep(s => s + 1)
    } else {
      // mark current done
      const next = new Set(doneSentences)
      next.add(sentenceIdx)

      if (isLastSentence) {
        setDoneSentences(next)
        setAllDone(true)
      } else {
        setDoneSentences(next)
        setSentenceIdx(i => i + 1)
        setWordStep(0)
      }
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
        <div className="text-5xl font-extrabold mb-1" style={{ color: data.color }}>
          {data.letter}
        </div>
        <p className="text-game-base font-bold text-gray-500">
          Читаем предложения! Слова появляются по очереди 📚
        </p>
      </motion.div>

      {/* Progress dots */}
      <div className="flex gap-2">
        {sentences.map((_, i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full transition-all duration-300"
            style={{
              background: doneSentences.has(i)
                ? data.color
                : i === sentenceIdx
                  ? '#FFD600'
                  : '#E5E7EB',
              transform: i === sentenceIdx ? 'scale(1.3)' : 'scale(1)',
            }}
          />
        ))}
      </div>

      {/* Sentence card */}
      <AnimatePresence mode="wait">
        {!allDone && (
          <motion.div
            key={sentenceIdx}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ type: 'spring', stiffness: 250, damping: 22 }}
            className="w-full rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-5"
            style={{ background: data.bgColor, border: `3px solid ${data.color}` }}
          >
            {/* Illustration */}
            <motion.span
              key={`emoji-${sentenceIdx}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="text-7xl sm:text-8xl"
            >
              {current.emoji}
            </motion.span>

            {/* Words revealed one by one */}
            <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 min-h-[3rem]">
              {current.words.map((word, wIdx) => {
                const isVisible = wIdx < wordStep
                const isNew = wIdx === wordStep - 1
                const cleanWord = word.replace(/[.,!?]/g, '')
                const hasTarget = cleanWord.toUpperCase().includes(letter.toUpperCase())

                return (
                  <AnimatePresence key={wIdx}>
                    {isVisible && (
                      <motion.span
                        initial={{ opacity: 0, y: -12, scale: 1.2 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                        className="font-extrabold"
                        style={{
                          fontSize: 'clamp(1.4rem, 4vw, 2rem)',
                          color: hasTarget ? data.color : '#374151',
                          textDecoration: isNew && hasTarget ? 'underline' : 'none',
                        }}
                      >
                        {word}
                      </motion.span>
                    )}
                  </AnimatePresence>
                )
              })}
            </div>

            {/* Action button */}
            <motion.button
              key={`btn-${sentenceIdx}-${wordStep}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={advance}
              className="rounded-2xl px-7 py-3 font-extrabold text-white text-game-base active:scale-95 transition-transform"
              style={{ background: data.color }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {wordStep === 0
                ? '▶ Начать читать'
                : !isFullyShown
                  ? `▶ Следующее слово (${wordStep}/${current.words.length})`
                  : isLastSentence
                    ? '🎉 Готово!'
                    : '▶ Следующее предложение'}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* All done */}
      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-6xl">🏆</span>
            <p className="text-game-xl font-extrabold text-green-600">Отлично!</p>
            <p className="text-game-base font-bold text-gray-500 text-center">
              Все предложения прочитаны! Ты настоящий читатель!
            </p>
            <button onClick={onComplete} className="btn-primary text-game-lg px-8 py-3">
              Готово! ✓
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
