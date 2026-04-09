import { Shield, Wifi, WifiOff, AlertTriangle, Video } from 'lucide-react'
import { useClock } from '../hooks/useClock'
import { COMPANY_NAME, COMPANY_TAGLINE } from '../constants'

export default function Navbar({ cameras, onPlaybackClick }) {
  const { time, date } = useClock()

  const online = cameras.filter((c) => c.status === 'online').length
  const offline = cameras.filter((c) => c.status === 'offline').length
  const warning = cameras.filter((c) => c.status === 'warning').length

  return (
    <header
      className="flex items-center justify-between px-6 py-0 shrink-0 border-b"
      style={{
        height: '56px',
        background: 'linear-gradient(90deg, #0a0e1a 0%, #0d1628 50%, #0a0e1a 100%)',
        borderColor: 'var(--border-dim)',
        boxShadow: '0 1px 0 rgba(0,212,255,0.08)',
      }}
    >
      {/* Logo + Company */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #00d4ff22, #0044ff22)',
              border: '1px solid #00d4ff44',
            }}
          >
            <Shield size={18} style={{ color: 'var(--accent-cyan)' }} />
          </div>
          <span
            className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 status-blink"
            style={{
              background: 'var(--accent-green)',
              borderColor: 'var(--bg-primary)',
            }}
          />
        </div>
        <div>
          <h1
            className="text-lg font-bold tracking-wider leading-none"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
          >
            {COMPANY_NAME}
          </h1>
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '9px' }}
          >
            {COMPANY_TAGLINE}
          </p>
        </div>
      </div>

      {/* Center — Status summary + Playback Button */}
      <div className="flex items-center gap-6">
        <StatusPill icon={<Wifi size={12} />} count={online} label="Online" color="#00ff88" />
        <StatusPill icon={<WifiOff size={12} />} count={offline} label="Offline" color="#ff3b5c" />
        <StatusPill icon={<AlertTriangle size={12} />} count={warning} label="Warning" color="#ffb300" />
        <div
          className="text-xs px-3 py-1 rounded"
          style={{
            background: 'rgba(0,212,255,0.06)',
            border: '1px solid rgba(0,212,255,0.15)',
            color: 'var(--text-secondary)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {cameras.length} CAMERAS
        </div>

        {/* 🎬 Playback Button */}
        <button
          onClick={onPlaybackClick}
          className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(0,68,255,0.15))',
            border: '1px solid rgba(0,212,255,0.4)',
            color: 'var(--accent-cyan)',
            fontFamily: 'var(--font-display)',
            cursor: 'pointer',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0,212,255,0.3), rgba(0,68,255,0.3))'
            e.currentTarget.style.boxShadow = '0 0 12px rgba(0,212,255,0.3)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(0,68,255,0.15))'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          <Video size={14} />
          PLAYBACK
        </button>
      </div>

      {/* Right — Date + Time */}
      <div className="flex flex-col items-end gap-0.5">
        <span
          className="font-mono-display text-2xl font-bold leading-none tracking-wider"
          style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}
        >
          {time}
        </span>
        <span
          className="text-xs tracking-wider"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '10px' }}
        >
          {date}
        </span>
      </div>
    </header>
  )
}

function StatusPill({ icon, count, label, color }) {
  return (
    <div className="flex items-center gap-1.5">
      <span style={{ color }}>{icon}</span>
      <span className="text-sm font-bold" style={{ color, fontFamily: 'var(--font-display)' }}>
        {count}
      </span>
      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
        {label}
      </span>
    </div>
  )
}