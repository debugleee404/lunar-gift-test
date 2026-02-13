import React, { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import questions from '../data/questions.json'
import ProgressBar from '../components/ProgressBar'
import OptionCard from '../components/OptionCard'
import Loader from '../components/Loader'

const TOTAL = questions.length

export default function Quiz() {
  const navigate = useNavigate()
  const { answers, setAnswer } = useApp()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const question = questions[currentIndex]
  const currentAnswer = answers[currentIndex]
  const isLast = currentIndex === TOTAL - 1

  const handleSelect = useCallback(
    (score) => {
      setAnswer(currentIndex, score)
      if (isLast) {
        setIsSubmitting(true)
        setTimeout(() => navigate('/result'), 2000)
      } else {
        setCurrentIndex((i) => i + 1)
      }
    },
    [currentIndex, isLast, setAnswer, navigate]
  )

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1)
  }

  const handleNext = () => {
    if (currentIndex < TOTAL - 1) setCurrentIndex((i) => i + 1)
  }

  if (isSubmitting) {
    return (
      <main className="page">
        <Loader message="결과를 계산하고 있어요..." />
      </main>
    )
  }

  return (
    <main className="page">
      <div className="quiz-header">
        <ProgressBar current={currentIndex + 1} total={TOTAL} ariaLabel={`퀴즈 진행 ${currentIndex + 1} of ${TOTAL}`} />
        <h2 className="quiz-title">{question.title}</h2>
      </div>
      <div className="quiz-options" role="radiogroup" aria-label={question.title}>
        {question.options.map((opt, i) => (
          <OptionCard
            key={i}
            text={opt.text}
            selected={currentAnswer === opt.score}
            onClick={() => handleSelect(opt.score)}
            ariaLabel={`${opt.text}, 선택`}
          />
        ))}
      </div>
      <nav className="quiz-nav" aria-label="퀴즈 이전/다음">
        <button
          type="button"
          className="btn-secondary"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          aria-label="이전 문항"
        >
          이전
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={handleNext}
          disabled={currentIndex === TOTAL - 1}
          aria-label="다음 문항"
        >
          다음
        </button>
      </nav>
    </main>
  )
}
