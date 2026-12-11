import { useEffect, useRef } from 'react'

const HERO_NODES = [
  { id: 'P1', kind: 'process', x: 0.19, y: 0.28, r: 24, color: '#FB7185', glow: '#E11D48', phase: 0.0, status: 'Deadlocked' },
  { id: 'R1', kind: 'resource', x: 0.47, y: 0.22, r: 23, color: '#38BDF8', glow: '#38BDF8', phase: 1.1, instances: 1 },
  { id: 'P2', kind: 'process', x: 0.50, y: 0.72, r: 24, color: '#FB7185', glow: '#E11D48', phase: 2.2, status: 'Deadlocked' },
  { id: 'R2', kind: 'resource', x: 0.18, y: 0.70, r: 23, color: '#A855F7', glow: '#A855F7', phase: 3.1, instances: 1 },
  { id: 'R3', kind: 'resource', x: 0.80, y: 0.26, r: 23, color: '#38BDF8', glow: '#38BDF8', phase: 1.7, instances: 2 },
  { id: 'P3', kind: 'process', x: 0.81, y: 0.72, r: 24, color: '#34D399', glow: '#34D399', phase: 0.7, status: 'Completed' },
  { id: 'P4', kind: 'process', x: 0.34, y: 0.48, r: 20, color: '#FBBF24', glow: '#F59E0B', phase: 4.0, status: 'Waiting' },
]

const HERO_EDGES = [
  { from: 0, to: 1, color: '#FB7185', dashed: true, label: 'REQ', speed: 0.36 },
  { from: 1, to: 2, color: '#38BDF8', dashed: false, label: 'HELD', speed: 0.28 },
  { from: 2, to: 3, color: '#FB7185', dashed: true, label: 'REQ', speed: 0.34 },
  { from: 3, to: 0, color: '#A855F7', dashed: false, label: 'HELD', speed: 0.28 },
  { from: 4, to: 5, color: '#34D399', dashed: false, label: 'FREE', speed: 0.26 },
  { from: 6, to: 1, color: '#FBBF24', dashed: true, label: 'WAIT', speed: 0.24 },
  { from: 3, to: 6, color: '#A855F7', dashed: false, label: '', speed: 0.22 },
]

function drawRoundedBox(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function drawArrowHead(ctx, fromX, fromY, toX, toY, color) {
  const angle = Math.atan2(toY - fromY, toX - fromX)
  const size = 7
  ctx.save()
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(toX, toY)
  ctx.lineTo(
    toX - size * Math.cos(angle - Math.PI / 6),
    toY - size * Math.sin(angle - Math.PI / 6)
  )
  ctx.lineTo(
    toX - size * Math.cos(angle + Math.PI / 6),
    toY - size * Math.sin(angle + Math.PI / 6)
  )
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

export default function DeadlockVisual() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let width = 0
    let height = 0
    let rafId = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = parent.clientWidth
      height = parent.clientHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const observer = new ResizeObserver(resize)
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement)
    }

    const draw = (timeMs) => {
      const t = prefersReducedMotion ? 0 : timeMs * 0.001
      ctx.clearRect(0, 0, width, height)

      // Ambient cycle glow
      const grad = ctx.createRadialGradient(
        width * 0.34,
        height * 0.48,
        12,
        width * 0.34,
        height * 0.48,
        Math.min(width, height) * 0.44
      )
      grad.addColorStop(0, 'rgba(225, 29, 72, 0.18)')
      grad.addColorStop(0.6, 'rgba(168, 85, 247, 0.07)')
      grad.addColorStop(1, 'rgba(16, 10, 13, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // Compute gently floating positions
      const nodes = HERO_NODES.map((n) => ({
        ...n,
        cx: n.x * width + Math.sin(t * 0.85 + n.phase) * 5,
        cy: n.y * height + Math.cos(t * 0.72 + n.phase * 1.2) * 5,
      }))

      // Draw edges + moving particles
      HERO_EDGES.forEach((edge, idx) => {
        const a = nodes[edge.from]
        const b = nodes[edge.to]
        if (!a || !b) return

        const dx = b.cx - a.cx
        const dy = b.cy - a.cy
        const dist = Math.hypot(dx, dy) || 1
        const ux = dx / dist
        const uy = dy / dist

        const startX = a.cx + ux * (a.r + 3)
        const startY = a.cy + uy * (a.r + 3)
        const endX = b.cx - ux * (b.r + 5)
        const endY = b.cy - uy * (b.r + 5)

        ctx.save()
        ctx.strokeStyle = edge.color
        ctx.globalAlpha = 0.72
        ctx.lineWidth = 1.75
        ctx.shadowColor = edge.color
        ctx.shadowBlur = 8
        if (edge.dashed) {
          ctx.setLineDash([6, 5])
          ctx.lineDashOffset = -t * 18
        }
        ctx.beginPath()
        ctx.moveTo(startX, startY)
        ctx.lineTo(endX, endY)
        ctx.stroke()
        ctx.restore()

        drawArrowHead(ctx, startX, startY, endX, endY, edge.color)

        // Edge label
        if (edge.label) {
          const mx = (startX + endX) / 2 - uy * 12
          const my = (startY + endY) / 2 + ux * 12
          ctx.save()
          ctx.fillStyle = edge.color
          ctx.font = '600 9.5px "JetBrains Mono", monospace'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(edge.label, mx, my)
          ctx.restore()
        }

        // Animated particle along the edge
        if (!prefersReducedMotion) {
          const p = (t * edge.speed + idx * 0.19) % 1
          const px = startX + (endX - startX) * p
          const py = startY + (endY - startY) * p

          ctx.save()
          ctx.fillStyle = '#FFF1F2'
          ctx.shadowColor = edge.color
          ctx.shadowBlur = 12
          ctx.beginPath()
          ctx.arc(px, py, 3, 0, Math.PI * 2)
          ctx.fill()

          ctx.fillStyle = edge.color
          ctx.globalAlpha = 0.45
          ctx.beginPath()
          ctx.arc(px, py, 6, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
      })

      // Draw nodes
      nodes.forEach((n) => {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2 + n.phase)

        // Outer pulse ring
        ctx.save()
        ctx.strokeStyle = n.glow
        ctx.globalAlpha = 0.18 + pulse * 0.24
        ctx.lineWidth = 1.5
        ctx.shadowColor = n.glow
        ctx.shadowBlur = 14
        if (n.kind === 'process') {
          ctx.beginPath()
          ctx.arc(n.cx, n.cy, n.r + 5 + pulse * 4, 0, Math.PI * 2)
          ctx.stroke()
        } else {
          const s = (n.r + 5 + pulse * 3) * 2
          drawRoundedBox(ctx, n.cx - s / 2, n.cy - s / 2, s, s, 12)
          ctx.stroke()
        }
        ctx.restore()

        // Node card body
        ctx.save()
        ctx.fillStyle = n.kind === 'process' ? '#24151C' : '#160E13'
        ctx.strokeStyle = n.color
        ctx.lineWidth = 2
        ctx.shadowColor = n.glow
        ctx.shadowBlur = 12

        if (n.kind === 'process') {
          ctx.beginPath()
          ctx.arc(n.cx, n.cy, n.r, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
        } else {
          const w = n.r * 2.15
          const h = n.r * 1.85
          drawRoundedBox(ctx, n.cx - w / 2, n.cy - h / 2, w, h, 10)
          ctx.fill()
          ctx.stroke()
        }

        // Node text
        ctx.shadowBlur = 0
        ctx.fillStyle = n.kind === 'resource' ? n.color : '#FFF1F2'
        ctx.font = '700 12px "JetBrains Mono", monospace'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        const textY = n.kind === 'resource' ? n.cy - 5 : n.cy
        ctx.fillText(n.id, n.cx, textY)

        // Resource instance dots
        if (n.kind === 'resource') {
          if (n.instances === 2) {
            ctx.fillStyle = n.color
            ctx.beginPath()
            ctx.arc(n.cx - 6, n.cy + 10, 3.2, 0, Math.PI * 2)
            ctx.fill()
            ctx.strokeStyle = n.color
            ctx.lineWidth = 1.2
            ctx.beginPath()
            ctx.arc(n.cx + 6, n.cy + 10, 3.2, 0, Math.PI * 2)
            ctx.stroke()
          } else {
            ctx.fillStyle = n.color
            ctx.beginPath()
            ctx.arc(n.cx, n.cy + 10, 3.4, 0, Math.PI * 2)
            ctx.fill()
          }
        }
        ctx.restore()
      })

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    rafId = window.requestAnimationFrame(draw)

    return () => {
      window.cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#48232F] bg-[#24151C]/95 shadow-2xl shadow-black/50">
      {/* Subtle top highlight accent */}
      <div className="h-0.5 w-full bg-gradient-to-r from-[#E11D48] via-[#FB7185] to-[#A855F7]/70" />

      {/* Schematic Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#48232F] bg-[#160E13]/85 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FB7185]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
          <span className="ml-2 font-mono text-[11px] font-medium text-[#A99AA0]">
            Process &amp; Resource Network
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FB7185]/35 bg-[#FB7185]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#FB7185]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FB7185]" />
          Cycle: P1 ↔ P2
        </span>
      </div>

      {/* Animated Network Canvas */}
      <div className="bg-crimson-dots relative p-4 sm:p-5">
        <div className="relative h-[280px] w-full sm:h-[320px]">
          <canvas
            ref={canvasRef}
            className="h-full w-full"
            aria-label="Animated process and resource allocation network showing P1, P2, P3, P4 and resources R1, R2, R3"
          />
        </div>

        {/* Bottom Legend */}
        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#48232F] pt-3 sm:grid-cols-4">
          <div className="flex items-center gap-2 rounded-lg bg-[#160E13]/80 px-2.5 py-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-xs bg-[#38BDF8]" />
            <span className="font-mono text-[11px] text-[#A99AA0]">Resource</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#160E13]/80 px-2.5 py-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FB7185]" />
            <span className="font-mono text-[11px] text-[#A99AA0]">Deadlocked</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#160E13]/80 px-2.5 py-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FBBF24]" />
            <span className="font-mono text-[11px] text-[#A99AA0]">Waiting</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#160E13]/80 px-2.5 py-1.5">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#34D399]" />
            <span className="font-mono text-[11px] text-[#A99AA0]">Completed</span>
          </div>
        </div>
      </div>
    </div>
  )
}
