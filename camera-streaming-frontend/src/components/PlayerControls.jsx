import {
  Play, Pause, Volume2, VolumeX, Rewind, FastForward,
  Maximize2, Camera as CameraIcon, ChevronDown
} from 'lucide-react'
import { formatSeconds, getStatusColor } from '../utils'
import { useState, useRef } from 'react'

export default function PlayerControls({
  camera,
  isPlaying,
  isMuted,
  playbackRate,
  progress,
  duration,
  isFullscreen,
  onTogglePlay,
  onToggleMute,
  onChangeSpeed,
  onSeek,
  onForward,
  onRewind,
  onFullscreen,
  onScreenshot,
}) {
  const sc = getStatusColor(camera?.status)
  const [showSpeedMenu, setShowSpeedMenu] = useState(false)
  const speedOptions = [0.5, 1, 1.5, 2, 4]

  const currentTime = duration ? (progress / 100) * duration : 0

  return (
    <div
      className="flex flex-col gap-2 px-4 py-3 shrink-0"
      style={{
        background: 'rgba(10,14,26,0.95)',
        borderTop: '1px solid var(--border-dim)',
      }}
    >
      {/* Progress bar */}
      <div className="flex items-center gap-2">
        <span
          className="text-xs shrink-0"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', minWidth: '40px' }}
        >
          {formatSeconds(currentTime)}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="progress-bar flex-1"
          style={{
            background: `linear-gradient(to right, var(--accent-cyan) ${progress}%, var(--border-bright) ${progress}%)`,
          }}
        />
        <span
          className="text-xs shrink-0"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', minWidth: '40px', textAlign: 'right' }}
        >
          {duration ? formatSeconds(duration) : 'LIVE'}
        </span>
      </div>

      {/* Controls row */}
      <div className="flex items-center justify-between gap-2">
        {/* Left — playback controls */}
        <div className="flex items-center gap-1">
          <ControlBtn onClick={onRewind} title="Rewind 10s">
            <Rewind size={15} />
          </ControlBtn>

          <button
            onClick={onTogglePlay}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.25), rgba(0,100,255,0.25))',
              border: '2px solid rgba(0,212,255,0.5)',
              color: 'var(--accent-cyan)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0,212,255,0.4), rgba(0,100,255,0.4))')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0,212,255,0.25), rgba(0,100,255,0.25))')}
          >
            {isPlaying ? <Pause size={17} /> : <Play size={17} />}
          </button>

          <ControlBtn onClick={onForward} title="Forward 10s">
            <FastForward size={15} />
          </ControlBtn>

          <ControlBtn onClick={onToggleMute} title={isMuted ? 'Unmute' : 'Mute'}>
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </ControlBtn>
        </div>

        {/* Center — camera info */}
        {camera && (
          <div className="flex items-center gap-3 flex-1 justify-center min-w-0">
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${sc.text}`}
              style={{
                background: sc.bg,
                border: `1px solid ${sc.dot === 'bg-green-400' ? '#00ff88' : sc.dot === 'bg-red-500' ? '#ff3b5c' : '#ffb300'}44`,
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.05em',
              }}
            >
              <span className={`w-1.5 h-1.5 rounded-full inline-block ${sc.dot}`} />
              {sc.label}
            </div>
            <span
              className="text-sm font-bold truncate"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', maxWidth: '160px' }}
            >
              {camera.name}
            </span>
            <span
              className="text-xs"
              style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
            >
              {camera.ip}
            </span>
          </div>
        )}

        {/* Right — screenshot, speed, fullscreen */}
        <div className="flex items-center gap-1">
          {/* Playback speed */}
          <div className="relative">
            <button
              onClick={() => setShowSpeedMenu((v) => !v)}
              className="flex items-center gap-1 px-2 py-1.5 rounded text-xs font-bold transition-all"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--border-bright)',
                color: playbackRate !== 1 ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {playbackRate}x <ChevronDown size={10} />
            </button>
            {showSpeedMenu && (
              <div
                className="absolute bottom-full mb-1 right-0 rounded-lg overflow-hidden z-10"
                style={{ background: 'var(--bg-panel)', border: '1px solid var(--border-bright)', minWidth: '80px' }}
              >
                {speedOptions.map((s) => (
                  <button
                    key={s}
                    onClick={() => { onChangeSpeed(s); setShowSpeedMenu(false) }}
                    className="w-full px-3 py-1.5 text-xs text-left transition-colors"
                    style={{
                      color: playbackRate === s ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                      background: playbackRate === s ? 'rgba(0,212,255,0.08)' : 'transparent',
                      fontFamily: 'var(--font-mono)',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-hover)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = playbackRate === s ? 'rgba(0,212,255,0.08)' : 'transparent')}
                  >
                    {s}x {playbackRate === s && '✓'}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Screenshot */}
          <button
            onClick={onScreenshot}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold tracking-wider transition-all"
            style={{
              background: 'rgba(0,255,136,0.08)',
              border: '1px solid rgba(0,255,136,0.3)',
              color: 'var(--accent-green)',
              fontFamily: 'var(--font-display)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,255,136,0.18)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(0,255,136,0.08)')}
          >
            <CameraIcon size={13} /> SCREENSHOT
          </button>

          <ControlBtn onClick={onFullscreen} title="Fullscreen">
            <Maximize2 size={15} />
          </ControlBtn>
        </div>
      </div>
    </div>
  )
}

function ControlBtn({ onClick, title, children }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid var(--border-dim)',
        color: 'var(--text-secondary)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = 'var(--accent-cyan)'
        e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = 'var(--text-secondary)'
        e.currentTarget.style.borderColor = 'var(--border-dim)'
      }}
    >
      {children}
    </button>
  )
}
