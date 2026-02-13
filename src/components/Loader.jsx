import React from 'react'

/**
 * 제출 후 2초 로딩 화면
 */
export default function Loader({ message = '결과를 계산하고 있어요...' }) {
  return (
    <div className="loader-wrap" role="status" aria-live="polite" aria-label="로딩 중">
      <div className="loader-spinner" aria-hidden />
      <p className="loader-message">{message}</p>
    </div>
  )
}
