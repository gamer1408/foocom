'use client'

import { Zap, Globe, Heart, Brain, Radio, Shield } from 'lucide-react'
import { Card } from '@/components/ui/card'
import React, { useRef, useState, useEffect } from 'react'

const features = [
  {
    icon: Zap,
    title: 'Real-time Analysis',
    description: 'Instant insights into every play, every goal, every moment on the pitch',
    className: "lg:col-span-2 lg:row-span-2",
    featured: true
  },
  {
    icon: Globe,
    title: 'Multi-language Support',
    description: 'Commentary in 50+ languages to reach audiences worldwide',
    className: "lg:col-span-1 lg:row-span-1"
  },
  {
    icon: Heart,
    title: 'Emotion Detection',
    description: 'AI-powered emotional intelligence that captures the drama of the game',
    className: "lg:col-span-1 lg:row-span-1"
  },
  {
    icon: Brain,
    title: 'Tactical Insights',
    description: 'Deep analysis of formations, strategies, and player movements',
    className: "lg:col-span-1 lg:row-span-1"
  },
  {
    icon: Radio,
    title: 'Natural Voice Synthesis',
    description: 'Crystal-clear, expressive commentary that sounds completely human',
    className: "lg:col-span-1 lg:row-span-1"
  },
  {
    icon: Shield,
    title: 'Zero Latency',
    description: 'Commentary synchronized perfectly with live broadcast feeds',
    className: "lg:col-span-1 lg:row-span-1 lg:col-start-3 lg:row-start-2" // Positioning fix if needed
  },
]

// Re-ordering for better bento fill
const bentoFeatures = [
  {
    icon: Zap,
    title: 'Real-time Analysis',
    description: 'Instant insights into every play, every goal, every moment on the pitch',
    className: "md:col-span-2 md:row-span-2",
    featured: true
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: '50+ languages supported instantly.',
    className: "md:col-span-1 md:row-span-1"
  },
  {
    icon: Shield,
    title: 'Zero Latency',
    description: 'Synchronized perfectly with live feeds.',
    className: "md:col-span-1 md:row-span-1"
  },
  {
    icon: Heart,
    title: 'Emotion Detection',
    description: 'AI-powered emotional intelligence capturing the drama.',
    className: "md:col-span-1 md:row-span-1"
  },
  {
    icon: Brain,
    title: 'Tactical Insights',
    description: 'Deep analysis of strategies.',
    className: "md:col-span-1 md:row-span-1"
  },
  {
    icon: Radio,
    title: 'Natural Voice',
    description: 'Human-like expressive commentary.',
    className: "md:col-span-2 md:row-span-1",
    featured: true // secondary feature
  },
]

function FeatureCard({ feature }: { feature: typeof bentoFeatures[0] }) {
  const divRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return

    const rect = divRef.current.getBoundingClientRect()
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    setOpacity(1)
  }

  const handleMouseLeave = () => {
    setOpacity(0)
  }

  const Icon = feature.icon

  return (
    <Card
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden bg-card/30 border-white/5 hover:border-accent/30 transition-all duration-500 ${feature.className} backdrop-blur-sm`}
    >
      {/* Spotlight Effect */}
      <div
        className="pointer-events-none absolute -inset-px rounded-xl transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(190, 255, 0, 0.1), transparent 40%)`,
        }}
      />
      <div
        className="pointer-events-none absolute -inset-px rounded-xl transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(190, 255, 0, 0.4), transparent 40%)`,
          maskImage: 'linear-gradient(black, black)',
          WebkitMaskImage: 'linear-gradient(black, black)',
          border: '1px solid transparent',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
        }}
      />

      <div className="relative p-6 sm:p-8 h-full flex flex-col">
        <div className="mb-auto">
          <div className={`mb-6 inline-flex p-3 rounded-xl ${feature.featured ? 'bg-accent text-black' : 'bg-white/5 text-accent'} group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-3">
            {feature.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {feature.description}
          </p>
        </div>

        {feature.featured && (
          <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs font-mono text-accent/80 tracking-widest uppercase">
              Core Technology
            </span>
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          </div>
        )}
      </div>
    </Card>
  )
}

export function FeaturesGrid() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 tracking-tight">
            Powered by <span className="text-accent">Intelligence</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our proprietary AI engine processes millions of data points per second to deliver the most accurate and engaging commentary in history.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {bentoFeatures.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
