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
import { WORDS, shuffle } from '@/data/words'

const TOTAL_ROUNDS = 7

interface Round {
  items: WordItem[]
  oddOne: WordItem
  targetLetter: string
}

function buildRounds(count: number): Round[] {
  const byLetter: Record<string, WordItem[]> = {}
  for (const w of WORDS) {
    if (!byLetter[w.letter]) byLetter[w.letter] = []
    byLetter[w.letter].push(w)
  }
  const rounds: Round[] = []
  const letters = shuffle(Object.keys(byLetter).filter(l => byLetter[l].length >= 3))

  for (let i = 0; i < count && i < letters.length; i++) {
    const mainLetter = letters[i]
    const mainWords = shuffle(byLetter[mainLetter]).slice(0, 3)
    const otherLetters = letters.filter(l => l !== mainLetter)
    const oddLetter = otherLetters[Math.floor(Math.random() * otherLetters.length)]
    const oddWord = byLetter[oddLetter][0]
    rounds.push({ items: shuffle([...mainWords, oddWord]), oddOne: oddWord, targetLetter: mainLetter })
  }
  return rounds
}

interface DraggableItemProps {
  item: WordItem
  isDragging: boolean
  isRemoved: boolean
  onClick: () => void
}

function DraggableItem({ item, isDragging, isRemoved, onClick }: DraggableItemProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: item.id, disabled: isRemoved })

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={isRemoved ? undefined : onClick}
      className={`
        flex flex-col items-center gap-2 sm:gap-3 p-3 sm:p-6 rounded-3xl sm:rounded-4xl
        bg-white shadow-card border-4 border-transparent cursor-grab
        transition-all duration-200
        ${!isRemoved ? 'hover:border-primary hover:scale-105 hover:shadow-card-hover active:scale-95' : ''}
        ${isDragging ? 'opacity-40' : ''}
        ${isRemoved ? 'opacity-20 scale-90 cursor-default pointer-events-none' : ''}
      `}
    >
      <div className="text-4xl sm:text-5xl md:text-6xl">{item.image}</div>
      <div className="text-sm sm:text-game-base font-extrabold text-game-text">{item.word}</div>
      <div className="text-xs sm:text-game-sm font-bold text-gray-400">
        Буква: <span className="text-primary-dark">{item.letter}</span>
      </div>
    </div>
  )
}

interface TrashDropZoneProps {
  hasItem: boolean
  isCorrect: boolean | null
}

function TrashDropZone({ hasItem, isCorrect }: TrashDropZoneProps) {
  const { setNodeRef, isOver } = useDroppable({ id: 'trash' })

  return (
    <div
      ref={setNodeRef}
      className={`
        drop-zone w-32 h-24 sm:w-48 sm:h-36 flex-col gap-1 sm:gap-2 transition-all duration-200
        ${isOver ? 'border-accent bg-accent/10 scale-110' : ''}
        ${isCorrect === true ? 'border-success bg-success/10' : ''}
        ${isCorrect === false ? 'border-accent bg-accent/10' : ''}
        ${!isOver && isCorrect === null ? 'border-gray-200 bg-white' : ''}
      `}
    >
      <div className="text-3xl sm:text-4xl">{isCorrect === true ? '✅' : isCorrect === false ? '❌' : '🗑️'}</div>
      {!hasItem && (
        <div className="text-xs sm:text-game-sm font-bold text-gray-400 text-center px-1">
          Перетащи или нажми
        </div>
      )}
    </div>
  )
}

interface Props {
  game: GameMeta
}

export default function OddOneOutGame({ game }: Props) {
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  )

  const rounds = useMemo(() => buildRounds(TOTAL_ROUNDS), [])
  const [roundIndex, setRoundIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [activeDrag, setActiveDrag] = useState<string | null>(null)
  const [removedId, setRemovedId] = useState<string | null>(null)
  const [trashState, setTrashState] = useState<boolean | null>(null)

  const currentRound = rounds[roundIndex]

  const tryRemove = useCallback((droppedId: string) => {
    const item = currentRound.items.find(i => i.id === droppedId)
    if (!item) return

    if (item.id === currentRound.oddOne.id) {
      setRemovedId(droppedId)
      setTrashState(true)
      setScore(s => s + 10)
      setTimeout(() => setShowSuccess(true), 500)
    } else {
      setTrashState(false)
      setTimeout(() => setTrashState(null), 800)
    }
  }, [currentRound])

  const handleDragStart = (e: DragStartEvent) => setActiveDrag(e.active.id as string)

  const handleDragEnd = useCallback((e: DragEndEvent) => {
    setActiveDrag(null)
    if (!e.over || e.over.id !== 'trash') return
    tryRemove(e.active.id as string)
  }, [tryRemove])

  const nextRound = useCallback(() => {
    setShowSuccess(false)
    setRemovedId(null)
    setTrashState(null)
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
    setRemovedId(null)
    setTrashState(null)
  }, [])

  const activeDragItem = currentRound.items.find(i => i.id === activeDrag)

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
        <div className="flex flex-col items-center gap-4 sm:gap-8 w-full max-w-4xl">
          <div className="text-sm sm:text-game-base font-bold text-gray-500 text-center">
            Три слова начинаются на одну букву. Нажми или перетащи лишнее в корзину!
          </div>

          <div className="bg-primary/20 rounded-3xl px-5 py-3 sm:px-8 sm:py-4 text-sm sm:text-game-base font-bold text-center">
            Буква раунда: <span className="text-primary-dark text-game-lg sm:text-game-xl">{currentRound.targetLetter}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={roundIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex gap-3 sm:gap-6 flex-wrap justify-center"
            >
              {currentRound.items.map(item => (
                <DraggableItem
                  key={item.id}
                  item={item}
                  isDragging={activeDrag === item.id}
                  isRemoved={removedId === item.id}
                  onClick={() => tryRemove(item.id)}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          <TrashDropZone hasItem={!!removedId} isCorrect={trashState} />

          {trashState === false && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-accent font-bold text-sm sm:text-game-base"
            >
              Не то! Найди слово на другую букву 💪
            </motion.div>
          )}
        </div>

        <DragOverlay>
          {activeDragItem && (
            <div className="flex flex-col items-center gap-2 p-4 sm:p-6 rounded-3xl bg-white
                            shadow-card-hover border-4 border-primary scale-110">
              <div className="text-4xl sm:text-6xl">{activeDragItem.image}</div>
              <div className="text-sm sm:text-game-base font-extrabold">{activeDragItem.word}</div>
            </div>
          )}
        </DragOverlay>
      </DndContext>

      <SuccessOverlay
        show={showSuccess}
        message={`✅ Правильно! Лишнее — ${currentRound.oddOne.word} (${currentRound.oddOne.letter})`}
        onDone={nextRound}
        delay={1800}
      />
    </GameLayout>
  )
}
