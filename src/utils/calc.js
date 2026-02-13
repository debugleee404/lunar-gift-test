/**
 * 설날 용돈 확률 검사 - 계산·등급·스토리지 유틸 (설정은 config.json 사용)
 */

import config from '../data/config.json'

const STORAGE_KEY = config.storageKey
const AGE_BASE_SCORE = config.ageBaseScore
const AGE_BASE_MONEY = config.ageBaseMoney

export function clamp(value, min, max) {
  if (value < min) return min
  if (value > max) return max
  return value
}

export function roundToNearest1000(value) {
  return Math.round(value / 1000) * 1000
}

/**
 * totalScore = baseScore + sum(answerScores)
 * probability = clamp(round(totalScore), 0, 100)
 */
export function calcProbability(ageGroup, answerScores) {
  const base = AGE_BASE_SCORE[ageGroup] ?? 0
  const sum = (answerScores || []).reduce((acc, s) => acc + (Number(s) || 0), 0)
  const total = base + sum
  return clamp(Math.round(total), 0, 100)
}

/**
 * expectedMoney = roundToNearest1000(baseMoney * probability/100)
 * baseMoney가 0이면 0 반환
 */
export function calcExpectedMoney(ageGroup, probability) {
  const baseMoney = AGE_BASE_MONEY[ageGroup] ?? 0
  if (baseMoney === 0) return 0
  const p = clamp(Number(probability), 0, 100)
  return roundToNearest1000(baseMoney * (p / 100))
}

/**
 * results 배열에서 probability에 해당하는 등급 객체 반환
 */
export function getGrade(probability, results) {
  const p = clamp(Number(probability), 0, 100)
  const found = (results || []).find((r) => p >= r.min && p <= r.max)
  return found || null
}

// --- localStorage helpers ---

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function saveState(state) {
  try {
    if (state == null) {
      localStorage.removeItem(STORAGE_KEY)
      return
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}

/** 한국 원화 포맷 (천 단위 콤마) */
export function formatWon(value) {
  const n = Number(value) || 0
  return `₩${n.toLocaleString('ko-KR')}`
}
