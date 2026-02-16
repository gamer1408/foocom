'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Play, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SoundWaveVisualization } from './sound-wave-visualization'
import React, { useEffect, useState } from 'react'

const AnimatedCounter = ({ value, duration = 2 }: { value: number | string, duration?: number }) => {
  const [count, setCount] = useState(0)
  const numericValue = typeof value === 'string' ? parseFloat(value) : value
  const suffix = typeof value === 'string' ? value.replace(/[\d\.]/g, '') : ''

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (time: number) => {
      if (!startTime) startTime = time
      const progress = (time - startTime) / (duration * 1000)

      if (progress < 1) {
        setCount(Math.floor(numericValue * progress))
        animationFrame = requestAnimationFrame(animate)
      } else {
        setCount(numericValue)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [numericValue, duration])

  return <span>{count}{suffix}</span>
}

export function HeroSection() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 200])
  const y2 = useTransform(scrollY, [0, 500], [0, -100])

  const handleDemoClick = () => {
    const demoSection = document.getElementById('demo-section')
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeInOut" as const }
    }
  }

  return (
    <section className="relative min-h-screen bg-background flex items-center overflow-hidden pt-20 sm:pt-0">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-accent/20 opacity-20 blur-[100px]"></div>
        <div className="absolute right-0 bottom-0 -z-10 h-[310px] w-[310px] rounded-full bg-cyan-400/20 opacity-20 blur-[100px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div
            className="flex flex-col justify-center space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="space-y-4">
              <motion.div variants={itemVariants} className="inline-block">
                <span className="text-xs font-mono font-bold text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20 backdrop-blur-sm">
                  🚀 AI-POWERED COMMENTARY
                </span>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tight"
              >
                The Future of{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-cyan-400">
                  Football Commentary
                </span>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-lg"
              >
                Experience intelligent, real-time sports analysis powered by cutting-edge AI.
                FooCom brings the passion, expertise, and emotion to every match.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={handleDemoClick}
                className="group relative overflow-hidden bg-accent hover:bg-accent/90 text-background font-bold text-lg px-8 py-6 rounded-xl shadow-lg shadow-accent/25 transition-all flex items-center justify-center gap-2"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Play className="w-5 h-5 fill-current" />
                  Listen to Demo
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              </Button>

              <Button
                variant="outline"
                className="group font-bold text-lg px-8 py-6 rounded-xl border-accent/50 hover:border-accent text-foreground hover:bg-accent/5 transition-all flex items-center justify-center gap-2 bg-transparent backdrop-blur-sm"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border/30"
            >
              {[
                { value: '50+', label: 'Languages' },
                { value: '0ms', label: 'Latency' }, // Changed "Real-time" to 0ms for number effect
                { value: '99.9%', label: 'Uptime' },
                { value: '24/7', label: 'Support' }
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-2xl font-bold text-accent font-mono">
                    <AnimatedCounter value={stat.value === 'Real-time' ? 100 : stat.value} />
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative h-96 sm:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden border border-accent/20 bg-black/80 shadow-2xl shadow-accent/10 backdrop-blur-xl"
          >
            <SoundWaveVisualization />

            {/* Floating elements */}
            <div className="absolute top-6 right-6 flex gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 border border-white/10 text-xs font-mono text-accent">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_10px_rgba(190,255,0,0.5)]" />
                LIVE PROCESSING
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-background pointer-events-none"
        aria-hidden
      />
    </section>
  )
}
