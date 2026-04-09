import { useState, useRef, useCallback } from 'react'

export function usePlayback() {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const togglePlay = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setIsPlaying(true)
    } else {
      v.pause()
      setIsPlaying(false)
    }
  }, [])

  const toggleMute = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setIsMuted(v.muted)
  }, [])

  const changeSpeed = useCallback((speed) => {
    const v = videoRef.current
    if (!v) return
    v.playbackRate = speed
    setPlaybackRate(speed)
  }, [])

  const seek = useCallback((value) => {
    const v = videoRef.current
    if (!v || !v.duration) return
    v.currentTime = (value / 100) * v.duration
    setProgress(value)
  }, [])

  const handleTimeUpdate = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.duration) {
      setProgress((v.currentTime / v.duration) * 100)
    }
  }, [])

  const handleLoadedMetadata = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    setDuration(v.duration)
    setIsPlaying(!v.paused)
  }, [])

  const forward = useCallback((secs = 10) => {
    const v = videoRef.current
    if (!v) return
    v.currentTime = Math.min(v.currentTime + secs, v.duration || 0)
  }, [])

  const rewind = useCallback((secs = 10) => {
    const v = videoRef.current
    if (!v) return
    v.currentTime = Math.max(v.currentTime - secs, 0)
  }, [])

  const toggleFullscreen = useCallback(() => {
    const el = videoRef.current?.parentElement
    if (!el) return
    if (!document.fullscreenElement) {
      el.requestFullscreen?.()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen?.()
      setIsFullscreen(false)
    }
  }, [])

  return {
    videoRef,
    isPlaying,
    isMuted,
    playbackRate,
    progress,
    duration,
    isFullscreen,
    togglePlay,
    toggleMute,
    changeSpeed,
    seek,
    forward,
    rewind,
    toggleFullscreen,
    handleTimeUpdate,
    handleLoadedMetadata,
    setIsPlaying,
  }
}
