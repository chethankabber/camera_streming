import { useRef, useEffect, useCallback } from 'react'
import { usePlayback } from '../hooks/usePlayback'
import CameraFeed from './CameraFeed'
import PlayerControls from './PlayerControls'
import { getStatusColor } from '../utils'

export default function CenterPlayer({ camera, onScreenshot }) {
  const {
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
  } = usePlayback()

  const containerRef = useRef(null)

  const handleScreenshot = useCallback(() => {
    // Find the canvas inside and take screenshot from it
    const canvas = containerRef.current?.querySelector('canvas')
    if (canvas && camera) {
      const link = document.createElement('a')
      const now = new Date()
      const ts = now.toLocaleString('en-IN').replace(/[/:,\s]/g, '_')
      link.download = `${camera.name.replace(/\s+/g, '_')}_${ts}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
      onScreenshot?.()
    }
  }, [camera, onScreenshot])

  const sc = camera ? getStatusColor(camera.status) : null

  if (!camera) {
    return (
      <div className="flex-1 flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ border: '2px dashed var(--border-bright)' }}
          >
            <span style={{ fontSize: '32px' }}>📷</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            NO CAMERA SELECTED
          </p>
        </div>
      </div>
    )
  }

  return (
    <div
      className="flex-1 flex flex-col overflow-hidden"
      style={{ background: 'var(--bg-primary)', minWidth: 0 }}
    >
      {/* Camera header */}
      <div
        className="flex items-center justify-between px-4 py-2 shrink-0"
        style={{
          background: 'rgba(0,0,0,0.4)',
          borderBottom: '1px solid var(--border-dim)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-1.5 text-xs font-bold px-2 py-1 rounded-full ${sc.text}`}
            style={{ background: sc.bg, fontFamily: 'var(--font-mono)', letterSpacing: '0.06em' }}
          >
            <span className={`w-2 h-2 rounded-full inline-block ${sc.dot} ${camera.status === 'online' ? 'status-blink' : ''}`} />
            {sc.label}
          </div>
          <span
            className="text-base font-bold"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
          >
            {camera.name}
          </span>
          <span
            className="text-xs"
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
          >
            {camera.ip}:{camera.port}
          </span>
          {camera.location && (
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              📍 {camera.location}
            </span>
          )}
        </div>
        <div
          className="text-xs px-2 py-1 rounded"
          style={{
            background: 'rgba(255,59,92,0.08)',
            border: '1px solid rgba(255,59,92,0.2)',
            color: '#ff3b5c',
            fontFamily: 'var(--font-mono)',
          }}
        >
          ● LIVE
        </div>
      </div>

      {/* Main video area */}
      <div
        ref={containerRef}
        className="flex-1 relative overflow-hidden scanline-overlay cursor-pointer"
        style={{ background: '#000', minHeight: 0 }}
        onClick={togglePlay}
      >
        {/* Corner brackets */}
        <div className="absolute inset-2 pointer-events-none corner-bracket z-10" />

        {/* Camera feed (canvas-based simulation) */}
        <div className="w-full h-full">
          <CameraFeed camera={camera} small={false} />
        </div>

        {/* Center play/pause overlay */}
        {!isPlaying && (
          <div
            className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
            style={{ background: 'rgba(0,0,0,0.4)' }}
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: 'rgba(0,212,255,0.15)',
                border: '2px solid rgba(0,212,255,0.5)',
              }}
            >
              <span style={{ fontSize: '32px', marginLeft: '4px' }}>▶</span>
            </div>
          </div>
        )}

        {/* Top-right: REC indicator */}
        <div
          className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded z-20 pointer-events-none"
          style={{
            background: 'rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,59,92,0.3)',
          }}
        >
          <span
            className="w-2 h-2 rounded-full inline-block bg-red-500 status-blink"
          />
          <span
            className="text-xs font-bold"
            style={{ color: '#ff3b5c', fontFamily: 'var(--font-mono)', fontSize: '10px' }}
          >
            REC
          </span>
        </div>
      </div>

      {/* Player controls */}
      <PlayerControls
        camera={camera}
        isPlaying={isPlaying}
        isMuted={isMuted}
        playbackRate={playbackRate}
        progress={progress}
        duration={duration}
        isFullscreen={isFullscreen}
        onTogglePlay={togglePlay}
        onToggleMute={toggleMute}
        onChangeSpeed={changeSpeed}
        onSeek={seek}
        onForward={forward}
        onRewind={rewind}
        onFullscreen={toggleFullscreen}
        onScreenshot={handleScreenshot}
      />
    </div>
  )
}
