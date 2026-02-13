import React from 'react'

/**
 * 4지선다 / 연령 선택용 카드형 버튼
 */
export default function OptionCard({ text, selected, onClick, ariaLabel, icon }) {
  return (
    <button
      type="button"
      className={`option-card ${selected ? 'option-card--selected' : ''}`}
      onClick={onClick}
      aria-pressed={selected}
      aria-label={ariaLabel || text}
    >
      {icon && <span className="option-card-icon" aria-hidden>{icon}</span>}
      <span className="option-card-text">{text}</span>
    </button>
  )
}
