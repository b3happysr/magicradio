'use client'

import { useState, useEffect, useRef } from 'react'

interface UseAudioPlayerOptions {
  streamUrl: string
  autoPlay?: boolean
  volume?: number
}

interface UseAudioPlayerReturn {
  isPlaying: boolean
  isLoading: boolean
  error: string | null
  volume: number
  play: () => Promise<void>
  pause: () => void
  toggle: () => Promise<void>
  setVolume: (volume: number) => void
}

export function useAudioPlayer({
  streamUrl,
  autoPlay = false,
  volume = 0.7
}: UseAudioPlayerOptions): UseAudioPlayerReturn {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentVolume, setCurrentVolume] = useState(volume)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Crează elementul audio o singură dată
    if (!audioRef.current) {
      audioRef.current = new Audio()
      
      // Configurări pentru streaming și anti-buffering
      audioRef.current.preload = 'auto'
      audioRef.current.crossOrigin = 'anonymous'
      audioRef.current.volume = currentVolume
      
      // Previne buffering-ul excesiv
      audioRef.current.addEventListener('progress', () => {
        if (audioRef.current) {
          // Buffer management
          const buffered = audioRef.current.buffered
          if (buffered.length > 0) {
            const end = buffered.end(buffered.length - 1)
            const duration = audioRef.current.duration
            if (duration && end / duration > 0.5) {
              // Avem suficient buffer
              setIsLoading(false)
            }
          }
        }
      })
      
      audioRef.current.addEventListener('loadstart', () => {
        setIsLoading(true)
        setError(null)
      })
      
      audioRef.current.addEventListener('canplay', () => {
        setIsLoading(false)
      })
      
      audioRef.current.addEventListener('error', (e) => {
        setIsLoading(false)
        setError('Eroare la conectarea la radio')
        console.error('Audio error:', e)
      })
      
      audioRef.current.addEventListener('stalled', () => {
        // Reîncearcă redarea dacă se blochează
        setTimeout(() => {
          if (audioRef.current && isPlaying) {
            audioRef.current.play().catch(console.error)
          }
        }, 1000)
      })
      
      audioRef.current.addEventListener('playing', () => {
        setIsLoading(false)
        setIsPlaying(true)
      })
      
      audioRef.current.addEventListener('pause', () => {
        setIsPlaying(false)
      })
      
      // Pentru a preveni buffering-ul pe mobil
      audioRef.current.addEventListener('waiting', () => {
        setIsLoading(true)
      })
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = currentVolume
    }
  }, [currentVolume])

  const play = async () => {
    if (!audioRef.current) return

    try {
      setIsLoading(true)
      setError(null)
      
      // Resetează sursa pentru a evita cache-ul vechi
      audioRef.current.src = streamUrl + '?t=' + Date.now()
      
      // Încearcă redarea
      await audioRef.current.play()
      
    } catch (error) {
      setIsLoading(false)
      setError('Nu s-a putut porni redarea')
      console.error('Play error:', error)
    }
  }

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }

  const toggle = async () => {
    if (isPlaying) {
      pause()
    } else {
      await play()
    }
  }

  const setVolume = (volume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, volume))
    setCurrentVolume(clampedVolume)
  }

  return {
    isPlaying,
    isLoading,
    error,
    volume: currentVolume,
    play,
    pause,
    toggle,
    setVolume
  }
}