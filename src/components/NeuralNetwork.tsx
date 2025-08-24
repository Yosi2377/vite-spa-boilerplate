import { useEffect, useRef } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  connections: number[]
}

const NeuralNetwork = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    const nodes: Node[] = []
    const numNodes = 50

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initNodes()
    }

    const initNodes = () => {
      nodes.length = 0
      for (let i = 0; i < numNodes; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          connections: []
        })
      }
    }

    const updateNodes = () => {
      nodes.forEach(node => {
        node.x += node.vx
        node.y += node.vy

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1

        node.x = Math.max(0, Math.min(canvas.width, node.x))
        node.y = Math.max(0, Math.min(canvas.height, node.y))
      })
    }

    const drawConnections = () => {
      const maxDistance = 150
      
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            const opacity = 1 - (distance / maxDistance)
            const gradient = ctx.createLinearGradient(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y)
            gradient.addColorStop(0, `rgba(124, 58, 237, ${opacity * 0.3})`)
            gradient.addColorStop(1, `rgba(59, 130, 246, ${opacity * 0.3})`)
            
            ctx.beginPath()
            ctx.strokeStyle = gradient
            ctx.lineWidth = 1
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.stroke()
          }
        }
      }
    }

    const drawNodes = () => {
      nodes.forEach((node, index) => {
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 8)
        gradient.addColorStop(0, `rgba(124, 58, 237, 0.8)`)
        gradient.addColorStop(1, `rgba(59, 130, 246, 0.3)`)
        
        ctx.beginPath()
        ctx.fillStyle = gradient
        ctx.arc(node.x, node.y, 4, 0, Math.PI * 2)
        ctx.fill()
        
        // Add pulsing effect to some nodes
        if (index % 10 === 0) {
          const pulse = Math.sin(Date.now() * 0.003 + index) * 0.5 + 0.5
          ctx.beginPath()
          ctx.strokeStyle = `rgba(124, 58, 237, ${pulse * 0.5})`
          ctx.lineWidth = 2
          ctx.arc(node.x, node.y, 6 + pulse * 4, 0, Math.PI * 2)
          ctx.stroke()
        }
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      updateNodes()
      drawConnections()
      drawNodes()
      
      animationId = requestAnimationFrame(animate)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-10"
      style={{ background: 'transparent' }}
    />
  )
}

export default NeuralNetwork