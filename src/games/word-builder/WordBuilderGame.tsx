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
import { SHORT_WORDS, shuffle, pickRandom } from '@/data/words'

const TOTAL_ROUNDS = 6

interface DraggableLetterTileProps {
  id: string
  letter: string
  isDragging: boolean
  isUsed: boolean
  onClick: () => void
}

function DraggableLetterTile({ id, letter, isDragging, isUsed, onClick }: DraggableLetterTileProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id, disabled: isUsed })

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={isUsed ? undefined : onClick}
      className={`letter-card w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24
        text-xl sm:text-game-lg md:text-game-2xl transition-all duration-200
        ${isUsed ? 'opacity-30 cursor-default scale-95 pointer-events-none' : ''}
        ${isDragging ? 'opacity-40' : ''}`}
    >
      {letter}
    </div>
  )
}

interface LetterSlotProps {
  slotId: string
  letter: string | null
  placedKey: string | null
  isCorrect: boolean | null
}

function LetterSlot({ slotId, letter, placedKey, isCorrect }: LetterSlotProps) {
  const { setNodeRef, isOver } = useDroppable({ id: slotId })

  const borderClass = isCorrect === true
    ? 'border-success bg-success/10'
    : isCorrect === false
      ? 'border-accent bg-accent/10'
      : isOver
        ? 'border-secondary bg-secondary/10 scale-105'
        : 'border-secondary/40 bg-secondary/5'

  return (
    <div
      ref={setNodeRef}
      className={`drop-zone w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20
        text-lg sm:text-game-lg md:text-game-xl font-extrabold transition-all duration-200 ${borderClass}`}
    >
      <AnimatePresence mode="wait">
        {letter ? (
          <motion.span
            key={placedKey ?? letter}
            initial={{ scale: 0, rotate: -20, y: -15 }}
            animate={{ scale: 1, rotate: 0, y: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            className={isCorrect === true ? 'text-success' : isCorrect === false ? 'text-accent' : 'text-game-text'}
          >
            {letter}
          </motion.span>
        ) : (
          <span className="text-gray-200">_</span>
        )}
      </AnimatePresence>
    </div>
  )
}

interface Props {
  game: GameMeta
}

export default function WordBuilderGame({ game }: Props) {
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  )

  const rounds = useMemo(() => pickRandom(SHORT_WORDS, TOTAL_ROUNDS), [])
  const [roundIndex, setRoundIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [activeDrag, setActiveDrag] = useState<string | null>(null)

  const currentWord = rounds[roundIndex]
  const letters = currentWord.word.split('')

  const [sourceTiles, setSourceTiles] = useState(() =>
    shuffle(letters.map((l, i) => ({ id: `${l}-${i}`, letter: l })))
  )
  const [slots, setSlots] = useState<Array<{ slotId: string; placedLetter: string | null; placedId: string | null }>>(
    () => letters.map((_, i) => ({ slotId: `slot-${i}`, placedLetter: null, placedId: null }))
  )

  const usedIds = new Set(slots.map(s => s.placedId).filter(Boolean) as string[])
  const isAllCorrect = slots.every((s, i) => s.placedLetter === letters[i])
  const isAnyIncorrect = slots.some((s, i) => s.placedLetter !== null && s.placedLetter !== letters[i])
  const filledSlots = slots.filter(s => s.placedLetter !== null).length
  const allFilled = filledSlots === letters.length

  // Shared place logic — places tile in the given slotId (or first empty)
  const placeTile = useCallback((tileId: string, targetSlotId?: string) => {
    const tile = sourceTiles.find(t => t.id === tileId)
    if (!tile) return

    setSlots(prev => {
      const next = prev.map(s => ({ ...s }))

      // Remove from current slot if already placed
      next.forEach(s => { if (s.placedId === tileId) { s.placedLetter = null; s.placedId = null } })

      // Find target slot
      const slotIndex = targetSlotId
        ? next.findIndex(s => s.slotId === targetSlotId)
        : next.findIndex(s => s.placedLetter === null)

      if (slotIndex === -1) return prev
      next[slotIndex].placedLetter = tile.letter
      next[slotIndex].placedId = tileId
      return next
    })
  }, [sourceTiles])

  const handleDragStart = (e: DragStartEvent) => setActiveDrag(e.active.id as string)

  const handleDragEnd = useCallback((e: DragEndEvent) => {
    setActiveDrag(null)
    if (!e.over) return
    const overId = e.over.id as string
    if (!overId.startsWith('slot-')) return
    placeTile(e.active.id as string, overId)
  }, [placeTile])

  const handleTileClick = useCallback((tileId: string) => {
    placeTile(tileId)
  }, [placeTile])

  const handleCheck = useCallback(() => {
    if (!allFilled || showSuccess) return
    if (isAllCorrect) {
      setScore(s => s + 10)
      setShowSuccess(true)
    }
  }, [allFilled, isAllCorrect, showSuccess])

  const nextRound = useCallback(() => {
    setShowSuccess(false)
    if (roundIndex + 1 >= TOTAL_ROUNDS) {
      setIsComplete(true)
    } else {
      const next = roundIndex + 1
      setRoundIndex(next)
      const nextLetters = rounds[next].word.split('')
      setSourceTiles(shuffle(nextLetters.map((l, i) => ({ id: `${l}-${i}`, letter: l }))))
      setSlots(nextLetters.map((_, i) => ({ slotId: `slot-${i}`, placedLetter: null, placedId: null })))
    }
  }, [roundIndex, rounds])

  const restart = useCallback(() => {
    setRoundIndex(0)
    setScore(0)
    setShowSuccess(false)
    setIsComplete(false)
    const firstLetters = rounds[0].word.split('')
    setSourceTiles(shuffle(firstLetters.map((l, i) => ({ id: `${l}-${i}`, letter: l }))))
    setSlots(firstLetters.map((_, i) => ({ slotId: `slot-${i}`, placedLetter: null, placedId: null })))
  }, [rounds])

  const resetSlots = () =>
    setSlots(letters.map((_, i) => ({ slotId: `slot-${i}`, placedLetter: null, placedId: null })))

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
            Нажми на буквы или перетащи их, чтобы собрать слово:
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentWord.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <div className="text-6xl sm:text-8xl animate-float text-center">{currentWord.image}</div>
            </motion.div>
          </AnimatePresence>

          {/* Slots */}
          <div className="flex gap-2 sm:gap-3 flex-wrap justify-center">
            {slots.map((slot, i) => (
              <LetterSlot
                key={slot.slotId}
                slotId={slot.slotId}
                letter={slot.placedLetter}
                placedKey={slot.placedId}
                isCorrect={slot.placedLetter === null ? null : slot.placedLetter === letters[i] ? true : false}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3 sm:gap-4 flex-wrap justify-center">
            {allFilled && !showSuccess && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                onClick={handleCheck}
                className="btn-primary"
              >
                Проверить ✅
              </motion.button>
            )}
            <button
              onClick={resetSlots}
              className="px-4 py-2 sm:px-6 sm:py-3 rounded-3xl border-2 border-gray-200 text-gray-500
                         font-bold text-sm sm:text-game-sm hover:border-gray-300 transition-all"
            >
              🔄 Сбросить
            </button>
          </div>

          {/* Source tiles */}
          <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
            {sourceTiles.map(tile => (
              <DraggableLetterTile
                key={tile.id}
                id={tile.id}
                letter={tile.letter}
                isDragging={activeDrag === tile.id}
                isUsed={usedIds.has(tile.id)}
                onClick={() => handleTileClick(tile.id)}
              />
            ))}
          </div>

          {isAnyIncorrect && !isAllCorrect && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-accent font-bold text-sm sm:text-game-base"
            >
              Попробуй ещё раз! 💪
            </motion.div>
          )}
        </div>

        <DragOverlay>
          {activeDrag && (
            <div className="letter-card w-16 h-16 sm:w-24 sm:h-24 text-game-lg sm:text-game-2xl
                            shadow-letter-hover scale-110 border-4 border-primary">
              {sourceTiles.find(t => t.id === activeDrag)?.letter}
            </div>
          )}
        </DragOverlay>
      </DndContext>

      <SuccessOverlay show={showSuccess} message={`✅ ${currentWord.word}!`} onDone={nextRound} />
    </GameLayout>
  )
}
