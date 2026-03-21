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

const TOTAL_ROUNDS = 8
const DECOYS_COUNT = 5

const ALL_LETTERS = [...new Set(WORDS.map(w => w.letter))].sort()

interface LetterCardProps {
  letter: string
  isDragging: boolean
  onClick: () => void
}

function DraggableLetter({ letter, isDragging, onClick }: LetterCardProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: letter })

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className={`letter-card w-14 h-14 sm:w-20 sm:h-20 md:w-28 md:h-28
        text-2xl sm:text-game-xl md:text-game-3xl font-extrabold
        ${isDragging ? 'opacity-40' : ''}`}
    >
      {letter}
    </div>
  )
}

interface DropZoneProps {
  droppedLetter: string | null
  status: 'idle' | 'correct' | 'incorrect'
}

function DropZoneTarget({ droppedLetter, status }: DropZoneProps) {
  const { setNodeRef, isOver } = useDroppable({ id: 'drop-zone' })

  const borderColor = status === 'correct'
    ? 'border-success bg-success/10'
    : status === 'incorrect'
      ? 'border-accent bg-accent/10 animate-shake'
      : isOver
        ? 'border-secondary bg-secondary/10 scale-105'
        : 'border-secondary/40 bg-secondary/5'

  return (
    <div
      ref={setNodeRef}
      className={`drop-zone w-20 h-20 sm:w-28 sm:h-28 md:w-40 md:h-40
        text-game-2xl sm:text-game-3xl font-extrabold transition-all duration-200 ${borderColor}`}
    >
      <AnimatePresence mode="wait">
        {droppedLetter ? (
          <motion.span
            key={droppedLetter}
            initial={{ scale: 0, rotate: -15, y: -20 }}
            animate={{ scale: 1, rotate: 0, y: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            className={status === 'correct' ? 'text-success' : 'text-accent'}
          >
            {droppedLetter}
          </motion.span>
        ) : (
          <motion.span
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-300 text-game-xl"
          >
            ?
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}

interface Props {
  game: GameMeta
}

export default function FindLetterGame({ game }: Props) {
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  )

  const rounds = useMemo(() => pickRandom(WORDS, TOTAL_ROUNDS), [])
  const [roundIndex, setRoundIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [droppedLetter, setDroppedLetter] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle')
  const [activeDrag, setActiveDrag] = useState<string | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const currentWord = rounds[roundIndex]

  const letterOptions = useMemo(() => {
    const decoys = shuffle(ALL_LETTERS.filter(l => l !== currentWord.letter)).slice(0, DECOYS_COUNT)
    return shuffle([currentWord.letter, ...decoys])
  }, [currentWord])

  // Shared place logic
  const placeLetter = useCallback((letter: string) => {
    if (droppedLetter) return // already placed
    setDroppedLetter(letter)
    if (letter === currentWord.letter) {
      setStatus('correct')
      setScore(s => s + 10)
      setShowSuccess(true)
    } else {
      setStatus('incorrect')
      setTimeout(() => {
        setDroppedLetter(null)
        setStatus('idle')
      }, 800)
    }
  }, [droppedLetter, currentWord])

  const handleDragStart = (e: DragStartEvent) => setActiveDrag(e.active.id as string)

  const handleDragEnd = useCallback((e: DragEndEvent) => {
    setActiveDrag(null)
    if (!e.over || e.over.id !== 'drop-zone') return
    placeLetter(e.active.id as string)
  }, [placeLetter])

  const nextRound = useCallback(() => {
    setShowSuccess(false)
    setDroppedLetter(null)
    setStatus('idle')
    if (roundIndex + 1 >= TOTAL_ROUNDS) {
      setIsComplete(true)
    } else {
      setRoundIndex(i => i + 1)
    }
  }, [roundIndex])

  const restart = useCallback(() => {
    setRoundIndex(0)
    setScore(0)
    setDroppedLetter(null)
    setStatus('idle')
    setShowSuccess(false)
    setIsComplete(false)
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
      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="flex flex-col items-center gap-5 sm:gap-8 md:gap-10 w-full max-w-3xl">
          <div className="text-sm sm:text-game-base font-bold text-gray-500 text-center">
            Нажми или перетащи букву, с которой начинается слово:
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentWord.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center gap-2 sm:gap-4"
            >
              <div className="text-6xl sm:text-8xl md:text-9xl animate-float">
                {currentWord.image}
              </div>
              <div className="text-game-lg sm:text-game-2xl font-extrabold text-game-text tracking-widest">
                {currentWord.word}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-4 sm:gap-8">
            <div className="text-sm sm:text-game-base font-bold text-gray-400">Первая буква:</div>
            <DropZoneTarget droppedLetter={droppedLetter} status={status} />
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
            {letterOptions.map(letter => (
              <DraggableLetter
                key={letter}
                letter={letter}
                isDragging={activeDrag === letter}
                onClick={() => placeLetter(letter)}
              />
            ))}
          </div>
        </div>

        <DragOverlay>
          {activeDrag && (
            <div className="letter-card w-20 h-20 sm:w-28 sm:h-28 text-game-2xl sm:text-game-3xl
                            font-extrabold shadow-letter-hover scale-110 border-primary border-4">
              {activeDrag}
            </div>
          )}
        </DragOverlay>
      </DndContext>

      <SuccessOverlay
        show={showSuccess}
        message={`✅ ${currentWord.letter} — правильно!`}
        onDone={nextRound}
      />
    </GameLayout>
  )
}
