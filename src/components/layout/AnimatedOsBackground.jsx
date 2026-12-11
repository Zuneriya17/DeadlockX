import { useEffect, useRef } from 'react'

const NODES_SEED = [
  { id: 'P1', kind: 'process', x: 0.14, y: 0.22, r: 17, accent: '#E11D48', phase: 0.0, sx: 14, sy: 10 },
  { id: 'R1', kind: 'resource', x: 0.34, y: 0.16, r: 16, accent: '#38BDF8', phase: 1.2, sx: 10, sy: 14 },
  { id: 'P2', kind: 'process', x: 0.56, y: 0.26, r: 17, accent: '#FB7185', phase: 2.3, sx: 15, sy: 11 },
  { id: 'R2', kind: 'resource', x: 0.26, y: 0.52, r: 16, accent: '#A855F7', phase: 0.8, sx: 12, sy: 13 },
  { id: 'P3', kind: 'process', x: 0.78, y: 0.20, r: 17, accent: '#F59E0B', phase: 3.1, sx: 13, sy: 12 },
  { id: 'R3', kind: 'resource', x: 0.68, y: 0.56, r: 16, accent: '#38BDF8', phase: 1.9, sx: 14, sy: 10 },
  { id: 'P4', kind: 'process', x: 0.44, y: 0.76, r: 16, accent: '#FB7185', phase: 4.0, sx: 11, sy: 15 },
  { id: 'P5', kind: 'process', x: 0.86, y: 0.78, r: 16, accent: '#A855F7', phase: 2.7, sx: 12, sy: 11 },
  { id: 'R4', kind: 'resource', x: 0.12, y: 0.78, r: 15, accent: '#E11D48', phase: 4.8, sx: 10, sy: 12 },
]

const EDGES = [
  { from: 0, to: 1, color: '#FB7185', speed: 0.22 },
  { from: 1, to: 2, color: '#38BDF8', speed: 0.18 },
  { from: 2, to: 3, color: '#E11D48', speed: 0.20 },
  { from: 3, to: 0, color: '#A855F7', speed: 0.17 },
  { from: 2, to: 4, color: '#FB7185', speed: 0.16 },
  { from: 4, to: 5, color: '#38BDF8', speed: 0.21 },
  { from: 5, to: 6, color: '#E11D48', speed: 0.19 },
  { from: 3, to: 6, color: '#A855F7', speed: 0.15 },
  { from: 5, to: 7, color: '#FB7185', speed: 0.18 },
  { from: 8, to: 3, color: '#E11D48', speed: 0.20 },
  { from: 6, to: 8, color: '#A855F7', speed: 0.14 },
]

function drawRoundedRect(ctx, x, y, w, h, radius) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + w - radius, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius)
  ctx.lineTo(x + w, y + h - radius)
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h)
  ctx.lineTo(x + radius, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

export default function AnimatedOsBackground({ subtle = false }) {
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

    const renderFrame = (timeMs) => {
      const t = prefersReducedMotion ? 0 : timeMs * 0.001
      ctx.clearRect(0, 0, width, height)

      const baseOpacity = subtle ? 0.34 : 0.58

      const positions = NODES_SEED.map((node) => ({
        ...node,
        cx: node.x * width + Math.sin(t * 0.45 + node.phase) * node.sx,
        cy: node.y * height + Math.cos(t * 0.38 + node.phase * 1.3) * node.sy,
      }))

      // Draw connecting lines and traveling particles
      EDGES.forEach((edge, idx) => {
        const a = positions[edge.from]
        const b = positions[edge.to]
        if (!a || !b) return

        ctx.save()
        ctx.globalAlpha = baseOpacity * 0.42
        ctx.strokeStyle = edge.color
        ctx.lineWidth = 1.15
        ctx.shadowColor = edge.color
        ctx.shadowBlur = 8
        ctx.beginPath()
        ctx.moveTo(a.cx, a.cy)
        ctx.lineTo(b.cx, b.cy)
        ctx.stroke()
        ctx.restore()

        // Traveling particle along the line
        if (!prefersReducedMotion) {
          const progress = (t * edge.speed + idx * 0.23) % 1
          const px = a.cx + (b.cx - a.cx) * progress
          const py = a.cy + (b.cy - a.cy) * progress

          ctx.save()
          ctx.globalAlpha = baseOpacity * 0.95
          ctx.fillStyle = edge.color
          ctx.shadowColor = edge.color
          ctx.shadowBlur = 10
          ctx.beginPath()
          ctx.arc(px, py, 2.3, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
      })

      // Draw process & resource nodes
      positions.forEach((node) => {
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.4 + node.phase)

        // Outer pulsing halo
        ctx.save()
        ctx.globalAlpha = baseOpacity * (0.14 + pulse * 0.16)
        ctx.strokeStyle = node.accent
        ctx.lineWidth = 1.2
        ctx.shadowColor = node.accent
        ctx.shadowBlur = 12

        if (node.kind === 'process') {
          ctx.beginPath()
          ctx.arc(node.cx, node.cy, node.r + 5 + pulse * 4, 0, Math.PI * 2)
          ctx.stroke()
        } else {
          const size = (node.r + 5 + pulse * 3) * 2
          drawRoundedRect(
            ctx,
            node.cx - size / 2,
            node.cy - size / 2,
            size,
            size,
            9
          )
          ctx.stroke()
        }
        ctx.restore()

        // Node body
        ctx.save()
        ctx.globalAlpha = baseOpacity * 0.85
        ctx.fillStyle = '#160E13'
        ctx.strokeStyle = node.accent
        ctx.lineWidth = 1.4
        ctx.shadowColor = node.accent
        ctx.shadowBlur = 10

        if (node.kind === 'process') {
          ctx.beginPath()
          ctx.arc(node.cx, node.cy, node.r, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
        } else {
          const size = node.r * 1.9
          drawRoundedRect(
            ctx,
            node.cx - size / 2,
            node.cy - size / 2,
            size,
            size,
            7
          )
          ctx.fill()
          ctx.stroke()
        }

        // Node label
        ctx.shadowBlur = 0
        ctx.fillStyle = node.kind === 'resource' ? node.accent : '#FFF1F2'
        ctx.font = '600 10px "JetBrains Mono", monospace'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(node.id, node.cx, node.cy + 0.5)
        ctx.restore()
      })

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame)
      }
    }

    rafId = window.requestAnimationFrame(renderFrame)

    return () => {
      window.cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [subtle])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Ambient crimson, pink & soft plum glows */}
      <div
        className={`absolute -top-28 left-[12%] h-96 w-96 rounded-full bg-[#E11D48] blur-[140px] transition-opacity duration-500 ${
          subtle ? 'opacity-[0.06]' : 'opacity-[0.11]'
        }`}
      />
      <div
        className={`absolute top-[35%] right-[10%] h-80 w-80 rounded-full bg-[#9333EA] blur-[140px] transition-opacity duration-500 ${
          subtle ? 'opacity-[0.05]' : 'opacity-[0.09]'
        }`}
      />
      <div
        className={`absolute -bottom-24 left-[40%] h-80 w-80 rounded-full bg-[#FB7185] blur-[140px] transition-opacity duration-500 ${
          subtle ? 'opacity-[0.04]' : 'opacity-[0.08]'
        }`}
      />

      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  )
}
