'use client'

import React, { useRef, useEffect } from 'react'

export function SoundWaveVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)
  const timeRef = useRef<number>(0)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let pixelRatio = 1

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: contentWidth, height: contentHeight } = entry.contentRect
        pixelRatio = window.devicePixelRatio || 1
        width = contentWidth
        height = contentHeight
        canvas.width = Math.floor(width * pixelRatio)
        canvas.height = Math.floor(height * pixelRatio)
        ctx.scale(pixelRatio, pixelRatio)
      }
    })

    resizeObserver.observe(canvas)

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    window.addEventListener('mousemove', handleMouseMove)

    const animate = (timestamp: number) => {
      if (!timeRef.current) timeRef.current = timestamp
      const deltaTime = (timestamp - timeRef.current) / 1000
      timeRef.current = timestamp

      // Clear canvas with trail effect
      ctx.fillStyle = 'rgba(8, 8, 15, 0.2)'
      ctx.fillRect(0, 0, width, height)

      const centerX = width / 2
      const centerY = height / 2
      
      // Neon green & cyan palette
      const neonGreen = 'rgb(190, 255, 0)'
      const cyan = 'rgb(0, 255, 255)'

      // Draw expanding waves
      for (let i = 0; i < 5; i++) {
        const waveProgress = ((timestamp / 2000) + (i * 0.2)) % 1
        const maxRadius = Math.min(width, height) * 0.45
        const currentRadius = waveProgress * maxRadius
        
        ctx.beginPath()
        ctx.arc(centerX, centerY, currentRadius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(190, 255, 0, ${1 - waveProgress})`
        ctx.lineWidth = 2
        ctx.stroke()
      }

      // Draw football shape (ellipse) base
      ctx.save()
      ctx.translate(centerX, centerY)
      
      // Rotate slightly based on mouse position
      const mouseX = (mouseRef.current.x - centerX) / width
      const mouseY = (mouseRef.current.y - centerY) / height
      ctx.rotate(mouseX * 0.2)

      // Main football glow
      ctx.beginPath()
      ctx.ellipse(0, 0, 70, 45, 0, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(190, 255, 0, 0.1)'
      ctx.fill()
      ctx.strokeStyle = neonGreen
      ctx.lineWidth = 3
      ctx.stroke()

      // Inner details
      ctx.beginPath()
      ctx.moveTo(-70, 0)
      ctx.quadraticCurveTo(0, -25, 70, 0)
      ctx.moveTo(-70, 0)
      ctx.quadraticCurveTo(0, 25, 70, 0)
      ctx.strokeStyle = `rgba(190, 255, 0, 0.5)`
      ctx.lineWidth = 2
      ctx.stroke()

      // Frequency bars
      const barCount = 16
      const barWidth = 6
      const spacing = 4
      const totalWidth = (barCount * (barWidth + spacing)) - spacing
      const startX = -totalWidth / 2

      for (let i = 0; i < barCount; i++) {
        const x = startX + i * (barWidth + spacing)
        const normalizedX = Math.abs(x) / (totalWidth / 2)
        
        // Simulating audio frequency data
        const frequency = Math.sin((timestamp / 200) + (i * 0.5)) * 0.5 + 0.5
        const barHeight = 20 + (frequency * 40 * (1 - normalizedX * 0.5))
        
        // Reactive to mouse
        const distToMouse = Math.hypot(mouseRef.current.x - (centerX + x), mouseRef.current.y - centerY)
        const hoverEffect = Math.max(0, 1 - distToMouse / 200) * 20

        ctx.fillStyle = i % 2 === 0 ? neonGreen : cyan
        ctx.globalAlpha = 0.6 + (frequency * 0.4)
        
        // Top bar
        ctx.fillRect(x, -55 - barHeight - hoverEffect, barWidth, barHeight + hoverEffect)
        
        // Bottom bar (mirrored)
        ctx.fillRect(x, 55, barWidth, barHeight + hoverEffect)
      }

      ctx.restore()

      // Particles
      for (let i = 0; i < 20; i++) {
        const angle = (timestamp / 1000) + (i * ((Math.PI * 2) / 20))
        const radius = 100 + Math.sin((timestamp / 500) + i) * 20
        const px = centerX + Math.cos(angle) * radius
        const py = centerY + Math.sin(angle) * radius
        
        ctx.beginPath()
        ctx.arc(px, py, 2, 0, Math.PI * 2)
        ctx.fillStyle = i % 2 === 0 ? neonGreen : cyan
        ctx.fill()
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      resizeObserver.disconnect()
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block touch-none"
      style={{ background: 'transparent' }}
    />
  )
}
