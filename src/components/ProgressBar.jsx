import React from 'react'

/**
 * 퀴즈 진행률 바 (예: 3/9)
 */
export default function ProgressBar({ current, total, ariaLabel }) {
  const value = Math.min(Math.max(Number(current) || 0, 0), Number(total) || 1)
  const totalNum = Math.max(Number(total) || 1, 1)
  const percent = (value / totalNum) * 100

  return (
    <div className="progress-bar-wrap" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={totalNum} aria-label={ariaLabel || `진행률 ${value} of ${totalNum}`}>
      <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
      <span className="progress-bar-text">
        {value}/{totalNum}
      </span>
    </div>
  )
}
