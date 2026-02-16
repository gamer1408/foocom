'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import * as Slider from '@radix-ui/react-slider'
import { cn } from '@/lib/utils'

export function AudioDemoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)
  // Dummy data for visualizer
  const [visualizerData, setVisualizerData] = useState<number[]>(new Array(40).fill(10))

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
    }
  }

  const handleEnded = () => {
    setIsPlaying(false)
    setProgress(0)
  }

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0]
      setProgress(value[0])
    }
  }

  const handleVolumeChange = (value: number[]) => {
    const newVol = value[0]
    setVolume(newVol)
    if (audioRef.current) {
      audioRef.current.volume = newVol
    }
    setIsMuted(newVol === 0)
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const formatTime = (time: number) => {
    if (!time || !isFinite(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  // Visualizer Animation Loop
  useEffect(() => {
    const animate = () => {
      if (isPlaying) {
        setVisualizerData(prev => prev.map(() => Math.random() * 50 + 10))
      } else {
        setVisualizerData(prev => prev.map(h => Math.max(h * 0.9, 5)))
      }
      animationRef.current = requestAnimationFrame(animate)
    }
    const id = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(id)
  }, [isPlaying])


  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 tracking-tight">
            Listen to the <span className="text-accent">Future</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Experience the crystal-clear quality and emotion of our AI commentary.
          </p>
        </div>

        <Card className="bg-black/40 backdrop-blur-xl border-white/10 p-8 sm:p-12 overflow-hidden relative shadow-2xl shadow-black/50 rounded-3xl">
          <audio
            ref={audioRef}
            src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
            crossOrigin="anonymous"
          />

          {/* Visualizer Background */}
          <div className="absolute inset-0 flex items-center justify-center gap-[2px] opacity-20 pointer-events-none">
            {visualizerData.map((h, i) => (
              <div
                key={i}
                className="w-2 bg-accent rounded-full transition-all duration-100 ease-out"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Play Button */}
            <div className="mb-10 relative group">
              <div className="absolute inset-0 bg-accent blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-300 rounded-full" />
              <Button
                onClick={togglePlay}
                className="relative w-24 h-24 rounded-full bg-accent hover:bg-accent/90 text-background flex items-center justify-center shadow-xl shadow-accent/20 hover:scale-105 transition-all duration-300"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <Pause className="w-10 h-10 fill-current" />
                ) : (
                  <Play className="w-10 h-10 fill-current ml-1" />
                )}
              </Button>
            </div>

            {/* Controls */}
            <div className="w-full space-y-6">
              {/* Progress */}
              <div className="space-y-2">
                <Slider.Root
                  className="relative flex items-center select-none touch-none w-full h-5 cursor-pointer group"
                  value={[progress]}
                  max={duration}
                  step={0.1}
                  onValueChange={handleSeek}
                >
                  <Slider.Track className="bg-white/10 relative grow rounded-full h-[3px] group-hover:h-[5px] transition-all">
                    <Slider.Range className="absolute bg-accent rounded-full h-full" />
                  </Slider.Track>
                  <Slider.Thumb className="block w-0 h-0 group-hover:w-4 group-hover:h-4 bg-white shadow-md rounded-full hover:bg-gray-50 focus:outline-none transition-all" />
                </Slider.Root>
                <div className="flex justify-between text-xs font-mono text-muted-foreground">
                  <span>{formatTime(progress)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Secondary Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-accent" onClick={toggleMute}>
                    {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </Button>
                  <Slider.Root
                    className="relative flex items-center select-none touch-none w-24 h-5 cursor-pointer"
                    value={[isMuted ? 0 : volume]}
                    max={1}
                    step={0.01}
                    onValueChange={handleVolumeChange}
                  >
                    <Slider.Track className="bg-white/10 relative grow rounded-full h-[3px]">
                      <Slider.Range className="absolute bg-accent/50 rounded-full h-full" />
                    </Slider.Track>
                    <Slider.Thumb className="block w-3 h-3 bg-white shadow-md rounded-full hover:bg-gray-50 focus:outline-none" />
                  </Slider.Root>
                </div>

                <div className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono text-accent/80 border border-white/5">
                  HI-RES AUDIO
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
