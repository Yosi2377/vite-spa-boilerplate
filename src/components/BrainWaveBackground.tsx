import { useEffect, useRef } from 'react'

const BrainWaveBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let time = 0

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const drawWave = (
      x: number,
      y: number,
      amplitude: number,
      frequency: number,
      phase: number,
      color: string,
      opacity: number
    ) => {
      ctx.beginPath()
      ctx.strokeStyle = color
      ctx.globalAlpha = opacity
      ctx.lineWidth = 2
      
      for (let i = 0; i < canvas.width; i++) {
        const waveY = y + amplitude * Math.sin((i * frequency) + phase + time)
        if (i === 0) {
          ctx.moveTo(i, waveY)
        } else {
          ctx.lineTo(i, waveY)
        }
      }
      
      ctx.stroke()
      ctx.globalAlpha = 1
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      time += 0.03

      // Create multiple brain wave patterns
      drawWave(0, canvas.height * 0.2, 30, 0.01, 0, '#7c3aed', 0.8)
      drawWave(0, canvas.height * 0.3, 25, 0.015, Math.PI / 4, '#3b82f6', 0.6)
      drawWave(0, canvas.height * 0.4, 35, 0.008, Math.PI / 2, '#06b6d4', 0.7)
      drawWave(0, canvas.height * 0.5, 20, 0.02, Math.PI / 3, '#8b5cf6', 0.5)
      drawWave(0, canvas.height * 0.6, 40, 0.012, Math.PI, '#6366f1', 0.6)
      drawWave(0, canvas.height * 0.7, 28, 0.018, Math.PI * 1.5, '#0ea5e9', 0.4)
      drawWave(0, canvas.height * 0.8, 32, 0.009, Math.PI / 6, '#14b8a6', 0.5)

      animationId = requestAnimationFrame(animate)
    }

    resizeCanvas()
    animate()

    window.addEventListener('resize', resizeCanvas)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-20"
      style={{ background: 'transparent' }}
    />
  )
}

export default BrainWaveBackground