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
import { GameMeta, WordItem } from '@/types/game'
import { WORDS, shuffle, pickRandom } from '@/data/words'

const TOTAL_ROUNDS = 6
const DECOY_COUNT = 2

const TWO_SYLLABLE_WORDS = WORDS.filter(w => w.syllables.length === 2)

interface SyllableTileProps {
  id: string
  syllable: string
  isDragging: boolean
  isUsed: boolean
  onClick: () => void
}

function DraggableSyllable({ id, syllable, isDragging, isUsed, onClick }: SyllableTileProps) {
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
      className={`
        bg-white rounded-2xl sm:rounded-3xl shadow-letter border-4 border-transparent
        px-4 py-3 sm:px-8 sm:py-5 text-base sm:text-game-lg md:text-game-xl font-extrabold cursor-grab
        transition-all duration-150 select-none
        ${!isUsed ? 'hover:border-primary hover:scale-105 hover:shadow-letter-hover active:scale-95' : 'opacity-30 scale-95 cursor-default pointer-events-none'}
        ${isDragging ? 'opacity-40' : ''}
      `}
    >
      {syllable}
    </div>
  )
}

interface SyllableSlotProps {
  id: string
  syllable: string | null
  placedKey: string | null
  isCorrect: boolean | null
  position: number
}

function SyllableSlot({ id, syllable, placedKey, isCorrect, position }: SyllableSlotProps) {
  const { setNodeRef, isOver } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      className={`
        drop-zone min-w-[72px] sm:min-w-[100px] px-3 sm:px-6 h-14 sm:h-20
        text-base sm:text-game-xl font-extrabold transition-all duration-200
        ${isCorrect === true ? 'border-success bg-success/10' : ''}
        ${isCorrect === false ? 'border-accent bg-accent/10' : ''}
        ${isOver && isCorrect === null ? 'border-secondary bg-secondary/10 scale-105' : ''}
        ${isCorrect === null && !isOver ? 'border-secondary/40 bg-secondary/5' : ''}
      `}
    >
      <AnimatePresence mode="wait">
        {syllable ? (
          <motion.span
            key={placedKey ?? syllable}
            initial={{ scale: 0, rotate: -20, y: -15 }}
            animate={{ scale: 1, rotate: 0, y: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            className={
              isCorrect === true ? 'text-success' : isCorrect === false ? 'text-accent' : 'text-game-text'
            }
          >
            {syllable}
          </motion.span>
        ) : (
          <span className="text-gray-200 text-sm sm:text-game-base">{position + 1}</span>
        )}
      </AnimatePresence>
    </div>
  )
}

interface Props {
  game: GameMeta
}

export default function SyllablesGame({ game }: Props) {
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  )

  const rounds = useMemo(() => pickRandom(TWO_SYLLABLE_WORDS, TOTAL_ROUNDS), [])

  const [roundIndex, setRoundIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [activeDrag, setActiveDrag] = useState<string | null>(null)

  const currentWord = rounds[roundIndex]

  const buildTiles = useCallback((word: WordItem) => {
    const correctSyllables = word.syllables.map((s, i) => ({ id: `correct-${i}-${s}`, syllable: s, isDecoy: false }))
    const allSyllables = WORDS.filter(w => w.id !== word.id).flatMap(w => w.syllables)
    const decoyPool = [...new Set(allSyllables)].filter(s => !word.syllables.includes(s))
    const decoys = shuffle(decoyPool).slice(0, DECOY_COUNT).map((s, i) => ({ id: `decoy-${i}-${s}`, syllable: s, isDecoy: true }))
    return shuffle([...correctSyllables, ...decoys])
  }, [])

  const [sourceTiles, setSourceTiles] = useState(() => buildTiles(currentWord))
  const [slots, setSlots] = useState<Array<{ id: string; syllable: string | null; tileId: string | null }>>(
    () => currentWord.syllables.map((_, i) => ({ id: `slot-${i}`, syllable: null, tileId: null }))
  )

  const usedTileIds = new Set(slots.map(s => s.tileId).filter(Boolean) as string[])

  // Shared place logic
  const placeTile = useCallback((tileId: string, targetSlotId?: string) => {
    const tile = sourceTiles.find(t => t.id === tileId)
    if (!tile) return

    setSlots(prev => {
      const next = prev.map(s => ({ ...s }))
      // Remove from current slot if already placed
      next.forEach(s => { if (s.tileId === tileId) { s.syllable = null; s.tileId = null } })

      const slotIndex = targetSlotId
        ? next.findIndex(s => s.id === targetSlotId)
        : next.findIndex(s => s.syllable === null)

      if (slotIndex === -1) return prev
      next[slotIndex].syllable = tile.syllable
      next[slotIndex].tileId = tileId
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

  const allFilled = slots.every(s => s.syllable !== null)
  const isAllCorrect = slots.every((s, i) => s.syllable === currentWord.syllables[i])
  const isAnyWrong = allFilled && !isAllCorrect

  const handleCheck = useCallback(() => {
    if (!allFilled || showSuccess) return
    if (isAllCorrect) {
      setScore(sc => sc + 10)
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
      const nextWord = rounds[next]
      setSourceTiles(buildTiles(nextWord))
      setSlots(nextWord.syllables.map((_, i) => ({ id: `slot-${i}`, syllable: null, tileId: null })))
    }
  }, [roundIndex, rounds, buildTiles])

  const restart = useCallback(() => {
    setRoundIndex(0)
    setScore(0)
    setShowSuccess(false)
    setIsComplete(false)
    const firstWord = rounds[0]
    setSourceTiles(buildTiles(firstWord))
    setSlots(firstWord.syllables.map((_, i) => ({ id: `slot-${i}`, syllable: null, tileId: null })))
  }, [rounds, buildTiles])

  const resetSlots = () =>
    setSlots(currentWord.syllables.map((_, i) => ({ id: `slot-${i}`, syllable: null, tileId: null })))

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
        <div className="flex flex-col items-center gap-4 sm:gap-8 md:gap-10 w-full max-w-3xl">
          <div className="text-sm sm:text-game-base font-bold text-gray-500 text-center">
            Нажми на слоги или перетащи их в правильном порядке:
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentWord.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center gap-2 sm:gap-4"
            >
              <div className="text-6xl sm:text-8xl animate-float">{currentWord.image}</div>
              <div className="flex gap-2 items-center">
                {currentWord.syllables.map((syl, i) => (
                  <span key={i} className="text-sm sm:text-game-base font-bold text-gray-300">
                    {i > 0 && <span className="mr-2 text-gray-200">·</span>}
                    {Array(syl.length).fill('_').join('')}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slots */}
          <div className="flex gap-2 sm:gap-4 items-center flex-wrap justify-center">
            {slots.map((slot, i) => (
              <SyllableSlot
                key={slot.id}
                id={slot.id}
                syllable={slot.syllable}
                placedKey={slot.tileId}
                position={i}
                isCorrect={slot.syllable === null ? null : slot.syllable === currentWord.syllables[i] ? true : false}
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

          {isAnyWrong && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-accent font-bold text-sm sm:text-game-base"
            >
              Не так! Попробуй другой порядок 💪
            </motion.div>
          )}

          {/* Source syllables */}
          <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
            {sourceTiles.map(tile => (
              <DraggableSyllable
                key={tile.id}
                id={tile.id}
                syllable={tile.syllable}
                isDragging={activeDrag === tile.id}
                isUsed={usedTileIds.has(tile.id)}
                onClick={() => placeTile(tile.id)}
              />
            ))}
          </div>
        </div>

        <DragOverlay>
          {activeDrag && (
            <div className="bg-white rounded-3xl shadow-letter-hover border-4 border-primary
                            px-6 py-4 sm:px-8 sm:py-5 text-base sm:text-game-xl font-extrabold scale-110">
              {sourceTiles.find(t => t.id === activeDrag)?.syllable}
            </div>
          )}
        </DragOverlay>
      </DndContext>

      <SuccessOverlay
        show={showSuccess}
        message={`✅ ${currentWord.syllables.join(' · ')} = ${currentWord.word}!`}
        onDone={nextRound}
        delay={1500}
      />
    </GameLayout>
  )
}
