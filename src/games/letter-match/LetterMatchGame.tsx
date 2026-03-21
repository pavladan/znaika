import { useState, useCallback, useMemo } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  useDraggable,
  useDroppable,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { motion, AnimatePresence } from 'framer-motion'
import GameLayout from '@/components/GameLayout'
import SuccessOverlay from '@/components/SuccessOverlay'
import { GameMeta } from '@/types/game'
import { WORDS, shuffle, pickRandom } from '@/data/words'

const TOTAL_ROUNDS = 5
const PAIRS_PER_ROUND = 4

interface LetterCardDraggableProps {
  id: string
  letter: string
  isDragging: boolean
  isMatched: boolean
  isSelected: boolean
  onClick: () => void
}

function DraggableLetterCard({ id, letter, isDragging, isMatched, isSelected, onClick }: LetterCardDraggableProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id, disabled: isMatched })

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={isMatched ? undefined : onClick}
      animate={isSelected ? { scale: 1.15 } : { scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`letter-card w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24
        text-xl sm:text-game-lg md:text-game-xl
        ${isMatched ? 'bg-success/20 border-success border-4 cursor-default opacity-70' : ''}
        ${isSelected ? 'border-secondary border-4 shadow-letter-hover bg-secondary/10' : ''}
        ${isDragging && !isMatched ? 'opacity-40' : ''}`}
    >
      {letter}
    </motion.div>
  )
}

interface ImageDropZoneProps {
  id: string
  image: string
  word: string
  isMatched: boolean
  isOver: boolean
  isError: boolean
  isHighlighted: boolean
  onClick: () => void
}

function ImageDropZone({ id, image, word, isMatched, isOver, isError, isHighlighted, onClick }: ImageDropZoneProps) {
  const { setNodeRef } = useDroppable({ id })

  return (
    <motion.div
      ref={setNodeRef}
      onClick={isMatched ? undefined : onClick}
      animate={isHighlighted ? { scale: 1.05 } : { scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`
        flex flex-col items-center gap-1 sm:gap-2 p-2 sm:p-4 rounded-2xl sm:rounded-3xl
        border-4 transition-all duration-200 cursor-pointer
        ${isMatched ? 'border-success bg-success/10 cursor-default' : ''}
        ${isError ? 'border-accent bg-accent/10 animate-shake' : ''}
        ${isOver && !isMatched ? 'border-secondary bg-secondary/10 scale-105' : ''}
        ${isHighlighted && !isMatched ? 'border-secondary/60 bg-secondary/5' : ''}
        ${!isMatched && !isError && !isOver && !isHighlighted ? 'border-dashed border-gray-200 bg-white hover:border-gray-300' : ''}
      `}
      style={{ minWidth: 80 }}
    >
      <div className="text-4xl sm:text-5xl md:text-6xl">{image}</div>
      <div className="text-xs sm:text-game-sm font-bold text-gray-500">{word}</div>
      {isMatched && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500 }}
          className="text-success text-xl sm:text-2xl font-bold"
        >
          ✓
        </motion.div>
      )}
    </motion.div>
  )
}

interface Props {
  game: GameMeta
}

export default function LetterMatchGame({ game }: Props) {
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  )

  const allRounds = useMemo(() => {
    const byLetter: Record<string, typeof WORDS[0]> = {}
    for (const w of shuffle(WORDS)) {
      if (!byLetter[w.letter]) byLetter[w.letter] = w
    }
    const pool = Object.values(byLetter)
    return Array.from({ length: TOTAL_ROUNDS }, () => pickRandom(pool, PAIRS_PER_ROUND))
  }, [])

  const [roundIndex, setRoundIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [activeDrag, setActiveDrag] = useState<string | null>(null)
  const [matched, setMatched] = useState<Set<string>>(new Set())
  const [errorId, setErrorId] = useState<string | null>(null)
  const [overIds, setOverIds] = useState<Set<string>>(new Set())
  // Click mode: which letter is selected
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null)

  const currentPairs = allRounds[roundIndex]
  const leftLetters = useMemo(() => shuffle(currentPairs), [currentPairs])
  const rightImages = useMemo(() => shuffle(currentPairs), [currentPairs])

  const tryMatch = useCallback((letter: string, wordId: string) => {
    const targetWord = currentPairs.find(p => p.id === wordId)
    if (!targetWord) return

    if (targetWord.letter === letter) {
      const newMatched = new Set([...matched, letter])
      setMatched(newMatched)
      setScore(s => s + 5)
      setSelectedLetter(null)
      if (newMatched.size === PAIRS_PER_ROUND) {
        setTimeout(() => setShowSuccess(true), 300)
      }
    } else {
      setErrorId(wordId)
      setSelectedLetter(null)
      setTimeout(() => setErrorId(null), 600)
    }
  }, [currentPairs, matched])

  const handleLetterClick = useCallback((letter: string) => {
    if (matched.has(letter)) return
    setSelectedLetter(prev => prev === letter ? null : letter)
  }, [matched])

  const handleImageClick = useCallback((wordId: string) => {
    if (!selectedLetter) return
    tryMatch(selectedLetter, wordId)
  }, [selectedLetter, tryMatch])

  const handleDragStart = (e: DragStartEvent) => {
    setActiveDrag(e.active.id as string)
    setSelectedLetter(null)
  }

  const handleDragOver = useCallback((e: { over: { id: string } | null }) => {
    setOverIds(e.over ? new Set([e.over.id]) : new Set())
  }, [])

  const handleDragEnd = useCallback((e: DragEndEvent) => {
    setActiveDrag(null)
    setOverIds(new Set())
    if (!e.over) return
    tryMatch(e.active.id as string, e.over.id as string)
  }, [tryMatch])

  const nextRound = useCallback(() => {
    setShowSuccess(false)
    setMatched(new Set())
    setSelectedLetter(null)
    if (roundIndex + 1 >= TOTAL_ROUNDS) {
      setIsComplete(true)
    } else {
      setRoundIndex(i => i + 1)
    }
  }, [roundIndex])

  const restart = useCallback(() => {
    setRoundIndex(0)
    setScore(0)
    setShowSuccess(false)
    setIsComplete(false)
    setMatched(new Set())
    setSelectedLetter(null)
  }, [])

  return (
    <GameLayout
      title={game.title}
      icon={game.icon}
      color={game.color}
      round={roundIndex + 1}
      totalRounds={TOTAL_ROUNDS}
      score={score}
      isComplete={isComplete}
      onRestart={restart}
    >
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver as never}
        onDragEnd={handleDragEnd}
      >
        <div className="flex flex-col items-center gap-5 sm:gap-8 w-full max-w-4xl">
          <div className="text-sm sm:text-game-base font-bold text-gray-500 text-center">
            {selectedLetter
              ? `Буква «${selectedLetter}» выбрана — нажми на подходящую картинку!`
              : 'Нажми на букву, потом на картинку — или перетащи:'}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={roundIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex gap-6 sm:gap-10 md:gap-16 items-center justify-center w-full"
            >
              {/* Left: letters */}
              <div className="flex flex-col gap-2 sm:gap-4">
                {leftLetters.map(item => (
                  <DraggableLetterCard
                    key={item.letter}
                    id={item.letter}
                    letter={item.letter}
                    isDragging={activeDrag === item.letter}
                    isMatched={matched.has(item.letter)}
                    isSelected={selectedLetter === item.letter}
                    onClick={() => handleLetterClick(item.letter)}
                  />
                ))}
              </div>

              <div className="text-3xl sm:text-5xl text-gray-200 font-black">→</div>

              {/* Right: images */}
              <div className="flex flex-col gap-2 sm:gap-4">
                {rightImages.map(item => (
                  <ImageDropZone
                    key={item.id}
                    id={item.id}
                    image={item.image}
                    word={item.word}
                    isMatched={matched.has(item.letter)}
                    isOver={overIds.has(item.id)}
                    isError={errorId === item.id}
                    isHighlighted={!!selectedLetter && !matched.has(item.letter)}
                    onClick={() => handleImageClick(item.id)}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress dots */}
          <div className="flex gap-3">
            {Array.from({ length: PAIRS_PER_ROUND }).map((_, i) => (
              <motion.div
                key={i}
                animate={i < matched.size ? { scale: [1, 1.4, 1] } : {}}
                className={`w-4 h-4 sm:w-6 sm:h-6 rounded-full transition-all duration-300
                  ${i < matched.size ? 'bg-success' : 'bg-gray-200'}`}
              />
            ))}
          </div>
        </div>

        <DragOverlay>
          {activeDrag && (
            <div className="letter-card w-16 h-16 sm:w-24 sm:h-24 text-game-lg sm:text-game-xl
                            shadow-letter-hover scale-110 border-4 border-primary">
              {activeDrag}
            </div>
          )}
        </DragOverlay>
      </DndContext>

      <SuccessOverlay show={showSuccess} message="✅ Все совпадения найдены!" onDone={nextRound} />
    </GameLayout>
  )
}
