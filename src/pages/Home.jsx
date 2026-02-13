import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Home() {
  const navigate = useNavigate()
  const { reset } = useApp()

  return (
    <main className="page landing">
      <span className="landing-icon" aria-hidden>🧧</span>
      <h1>설날 용돈 받을 확률 검사</h1>
      <p>연령대와 행동 패턴으로 확률과 예상 용돈 금액을 계산해요.</p>
      <button
        type="button"
        className="btn-primary"
        onClick={() => {
          reset()
          navigate('/age')
        }}
        aria-label="검사 시작하기"
      >
        시작하기
      </button>
    </main>
  )
}
