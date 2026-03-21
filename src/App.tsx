import { Routes, Route } from 'react-router-dom'
import HomePage from '@/pages/HomePage'
import GamePage from '@/pages/GamePage'
import LetterPage from '@/pages/LetterPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/learn-alphabet" element={<HomePage />} />
      <Route path="/game/:id" element={<GamePage />} />
      <Route path="/alphabet/:letter" element={<LetterPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}
