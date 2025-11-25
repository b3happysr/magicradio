'use client'

import React, { useEffect } from 'react'
import { Play, Pause, Volume2, Radio } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { useAudioPlayer } from '@/hooks/useAudioPlayer'

interface RadioPlayerProps {
  streamUrl?: string
  stationName?: string
}

export default function RadioPlayer({ 
  streamUrl = 'https://eu4.fastcast4u.com/proxy/tsaradio/stream',
  stationName = 'Magic Radio'
}: RadioPlayerProps) {
  const {
    isPlaying,
    isLoading,
    error,
    volume,
    play,
    pause,
    toggle,
    setVolume
  } = useAudioPlayer({
    streamUrl,
    autoPlay: false,
    volume: 0.7
  })

  useEffect(() => {
    // Configurare Media Session API pentru controale în fundal
    if (typeof window !== 'undefined' && 'mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: stationName,
        artist: 'Live Radio Stream',
        album: 'Magic Radio',
        artwork: [
          { src: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512x512.png', sizes: '512x512', type: 'image/png' }
        ]
      })
      
      navigator.mediaSession.setActionHandler('play', () => play())
      navigator.mediaSession.setActionHandler('pause', () => pause())
    }

    // Service Worker registration pentru PWA
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then((registration) => {
            console.log('SW registered: ', registration)
          })
          .catch((registrationError) => {
            console.log('SW registration failed: ', registrationError)
          })
      })
    }
  }, [stationName, play, pause])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-gray-800/50 backdrop-blur-xl border-gray-700 shadow-2xl">
        <div className="p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="flex justify-center">
              <div className="p-4 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full shadow-lg">
                <Radio className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white">{stationName}</h1>
            <p className="text-gray-400 text-sm">Live Radio Stream</p>
          </div>

          {/* Status Display */}
          <div className="text-center">
            {isLoading && (
              <div className="flex items-center justify-center space-x-2 text-yellow-400">
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Se conectează...</span>
              </div>
            )}
            {error && (
              <div className="text-red-400 text-sm">{error}</div>
            )}
            {isPlaying && !isLoading && (
              <div className="flex items-center justify-center space-x-2 text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">În direct</span>
              </div>
            )}
          </div>

          {/* Play/Pause Button */}
          <div className="flex justify-center">
            <Button
              onClick={toggle}
              disabled={isLoading}
              size="lg"
              className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 shadow-lg transition-all duration-200 hover:scale-105"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : isPlaying ? (
                <Pause className="w-8 h-8" />
              ) : (
                <Play className="w-8 h-8 ml-1" />
              )}
            </Button>
          </div>

          {/* Volume Control */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Volume2 className="w-5 h-5 text-gray-400" />
              <Slider
                value={[volume * 100]}
                onValueChange={(value) => setVolume(value[0] / 100)}
                max={100}
                step={1}
                className="flex-1"
                orientation="horizontal"
              />
              <span className="text-sm text-gray-400 w-10 text-right">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>

          {/* Additional Info */}
          <div className="text-center text-xs text-gray-500 space-y-1">
            <p>Asculți live: Magic Radio</p>
            <p>Calitate: 128 kbps</p>
            <p className="text-xs text-gray-600 mt-2">
              Funcționează în fundal pe iOS și Android
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}