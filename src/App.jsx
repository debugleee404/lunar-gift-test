import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Home from './pages/Home'
import AgeSelect from './pages/AgeSelect'
import Quiz from './pages/Quiz'
import Result from './pages/Result'

const ADS_ENABLED = false

function QuizGuard({ children }) {
  const { ageGroup } = useApp()
  if (!ageGroup) return <Navigate to="/age" replace />
  return children
}

function ResultGuard({ children }) {
  const { ageGroup, answers } = useApp()
  const hasResult = ageGroup && Array.isArray(answers) && answers.length === 9
  if (!hasResult) return <Navigate to="/" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/age" element={<AgeSelect />} />
      <Route
        path="/quiz"
        element={
          <QuizGuard>
            <Quiz />
          </QuizGuard>
        }
      />
      <Route
        path="/result"
        element={
          <ResultGuard>
            <Result />
          </ResultGuard>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  if (!ADS_ENABLED) {
    // 광고를 사용하지 않을 때는 기존 레이아웃 그대로 사용
    return <AppRoutes />
  }

  return (
    <div className="app-shell">
      <div className="ad-slot ad-slot--top" aria-hidden="true" />
      <div className="app-shell-main">
        <div className="ad-slot ad-slot--side ad-slot--left" aria-hidden="true" />
        <div className="app-shell-content">
          <AppRoutes />
        </div>
        <div className="ad-slot ad-slot--side ad-slot--right" aria-hidden="true" />
      </div>
      <div className="ad-slot ad-slot--bottom" aria-hidden="true" />
    </div>
  )
}
