import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import results from '../data/results.json'
import {
  calcProbability,
  calcExpectedMoney,
  getGrade,
  formatWon,
} from '../utils/calc'
import { drawShareCard, downloadShareCard } from '../components/ShareCardCanvas'

export default function Result() {
  const navigate = useNavigate()
  const { ageGroup, answers, reset } = useApp()

  const { probability, expectedMoney, grade } = useMemo(() => {
    const p = calcProbability(ageGroup, answers)
    const money = calcExpectedMoney(ageGroup, p)
    const g = getGrade(p, results)
    return { probability: p, expectedMoney: money, grade: g }
  }, [ageGroup, answers])

  const isGiverAge = ageGroup === '50' || ageGroup === '60'
  const displayProbability = isGiverAge ? 100 - probability : probability
  const probabilityLabel = isGiverAge ? '용돈을 줘야 할 확률' : '용돈 받을 확률'
  const moneyLabel = isGiverAge ? '예상 지출 용돈 금액' : '예상 용돈 금액'

  const handleAgain = () => {
    reset()
    navigate('/', { replace: true })
  }

  const handleShareCard = () => {
    try {
      const dataURL = drawShareCard({
        probability: displayProbability,
        expectedMoney,
        label: grade?.label ?? '',
        tagline: grade?.tagline ?? '',
        dateStr: new Date().toLocaleDateString('ko-KR'),
      })
      downloadShareCard(dataURL)
    } catch (e) {
      console.warn('Share card failed', e)
    }
  }

  const handleCopyLink = async () => {
    try {
      const url = window.location.origin + window.location.pathname
      await navigator.clipboard.writeText(url)
      alert('링크가 복사되었어요.')
    } catch {
      alert('복사에 실패했어요. 주소를 직접 복사해 주세요.')
    }
  }

  return (
    <main className="page">
      <div className="result-card">
        <p className="result-percent">
          {probabilityLabel}: {displayProbability}%
        </p>
        <p className="result-money">
          {moneyLabel}: {formatWon(expectedMoney)}
        </p>
        {grade && (
          <>
            <p className="result-grade">{grade.label}</p>
            <p className="result-tagline">{grade.tagline}</p>
          </>
        )}
      </div>

      {grade && (
        <>
          <section className="result-section">
            <h3>확률 올리는 팁 3개</h3>
            <ul>
              {grade.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </section>
          <section className="result-section">
            <h3>금지 멘트</h3>
            <p className="result-banned">{grade.banned}</p>
          </section>
        </>
      )}

      <div className="result-actions">
        <button type="button" className="btn-primary" onClick={handleAgain} aria-label="다시 검사하기">
          다시하기
        </button>
        <button type="button" className="btn-secondary" onClick={handleShareCard} aria-label="공유카드 이미지로 저장">
          공유카드 만들기
        </button>
        <button type="button" className="btn-secondary" onClick={handleCopyLink} aria-label="결과 링크 복사">
          링크 복사
        </button>
      </div>
    </main>
  )
}
