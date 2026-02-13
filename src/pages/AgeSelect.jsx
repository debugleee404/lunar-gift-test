import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import OptionCard from '../components/OptionCard'
import config from '../data/config.json'

const AGE_OPTIONS = config.ageOptions

export default function AgeSelect() {
  const navigate = useNavigate()
  const { ageGroup, setAgeGroup } = useApp()

  const handleSelect = (id) => {
    setAgeGroup(id)
    navigate('/quiz')
  }

  return (
    <main className="page">
      <h2 className="age-title">연령대를 선택해 주세요</h2>
      <p className="age-sub">결과에 반영됩니다</p>
      <div className="age-grid" role="group" aria-label="연령대 선택">
        {AGE_OPTIONS.map(({ id, label, icon }) => (
          <OptionCard
            key={id}
            text={label}
            icon={icon}
            selected={ageGroup === id}
            onClick={() => handleSelect(id)}
            ariaLabel={`${label} 선택`}
          />
        ))}
      </div>
    </main>
  )
}
