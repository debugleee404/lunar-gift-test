/**
 * 1080x1080 공유카드 캔버스 생성 및 PNG 다운로드
 * 폰트: 시스템 기본
 */
const W = 1080
const H = 1080
const CREAM = '#FDF6E8'
const RED = '#C41E3A'
const GOLD = '#B8860B'

/**
 * @param {Object} opts
 * @param {number} opts.probability
 * @param {number} opts.expectedMoney
 * @param {string} opts.label
 * @param {string} opts.tagline
 * @param {string} [opts.dateStr]
 * @returns {string} dataURL (image/png)
 */
export function drawShareCard(opts) {
  const {
    probability = 0,
    expectedMoney = 0,
    label = '',
    tagline = '',
    dateStr = new Date().toLocaleDateString('ko-KR'),
  } = opts

  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  // 배경
  ctx.fillStyle = CREAM
  ctx.fillRect(0, 0, W, H)

  // 상단 장식 라인
  ctx.fillStyle = RED
  ctx.fillRect(0, 0, W, 8)
  ctx.fillStyle = GOLD
  ctx.fillRect(0, 8, W, 4)

  const pad = 60
  let y = 120

  // 타이틀
  ctx.fillStyle = '#333'
  ctx.font = 'bold 42px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('설날 용돈 받을 확률 검사', W / 2, y)
  y += 80

  // 확률
  ctx.fillStyle = RED
  ctx.font = 'bold 56px sans-serif'
  ctx.fillText(`용돈 받을 확률: ${probability}%`, W / 2, y)
  y += 70

  // 예상 금액
  const moneyStr = `₩${Number(expectedMoney).toLocaleString('ko-KR')}`
  ctx.fillStyle = GOLD
  ctx.font = 'bold 48px sans-serif'
  ctx.fillText(`예상 용돈: ${moneyStr}`, W / 2, y)
  y += 90

  // 등급명
  ctx.fillStyle = '#333'
  ctx.font = 'bold 44px sans-serif'
  ctx.fillText(label, W / 2, y)
  y += 55

  // 한 줄 멘트
  ctx.fillStyle = '#555'
  ctx.font = '28px sans-serif'
  const taglineLines = wrapText(ctx, tagline, W - pad * 2)
  taglineLines.forEach((line) => {
    ctx.fillText(line, W / 2, y)
    y += 38
  })
  y += 40

  // 하단 안내
  ctx.fillStyle = '#888'
  ctx.font = '24px sans-serif'
  ctx.fillText('설날 용돈 받을 확률 검사', W / 2, H - 50)
  ctx.fillText(dateStr, W / 2, H - 20)

  return canvas.toDataURL('image/png')
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split('')
  const lines = []
  let line = ''
  for (let i = 0; i < words.length; i++) {
    const test = line + words[i]
    const m = ctx.measureText(test)
    if (m.width > maxWidth && line) {
      lines.push(line)
      line = words[i]
    } else {
      line = test
    }
  }
  if (line) lines.push(line)
  return lines
}

/**
 * dataURL을 파일로 다운로드
 */
export function downloadShareCard(dataURL, filename = 'lunar-gift-share.png') {
  if (!dataURL) return
  try {
    const a = document.createElement('a')
    a.href = dataURL
    a.download = filename
    a.click()
  } catch (e) {
    console.warn('Share card download failed', e)
  }
}
