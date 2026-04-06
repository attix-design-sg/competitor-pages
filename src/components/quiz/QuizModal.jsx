import { useEffect } from 'react'
import TradingQuiz from '../guides/TradingQuiz.jsx'

export default function QuizModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div className="quiz-modal-backdrop" onClick={onClose}>
      <div className="quiz-modal" onClick={e => e.stopPropagation()}>
        <button className="quiz-modal-close" onClick={onClose} aria-label="Close">✕</button>
        <TradingQuiz skipWelcome />
      </div>
    </div>
  )
}
