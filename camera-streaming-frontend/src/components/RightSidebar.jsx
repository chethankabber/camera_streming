import { useState } from 'react'
import CameraFeed from './CameraFeed'
import { getStatusColor } from '../utils'

export default function RightSidebar({ cameras, activeCameraId, onSelect }) {
  const [hoverId, setHoverId] = useState(null)

  return (
    <aside
      className="flex flex-col h-full overflow-hidden"
      style={{
        width: '220px',
        minWidth: '220px',
        background: 'var(--bg-secondary)',
        borderLeft: '1px solid var(--border-dim)',
      }}
    >
      {/* Header */}
      <div
        className="px-3 py-3 shrink-0"
        style={{ borderBottom: '1px solid var(--border-dim)' }}
      >
        <span
          className="text-xs font-bold tracking-widest uppercase"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
        >
          Live Feeds
        </span>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)', fontSize: '9px' }}>
          Double-click to expand
        </p>
      </div>

      {/* Feed tiles */}
      <div className="flex-1 overflow-y-auto py-2 px-2 space-y-2">
        {cameras.length === 0 && (
          <div className="flex items-center justify-center h-32">
            <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
              No cameras
            </p>
          </div>
        )}

        {cameras.map((camera) => {
          const sc = getStatusColor(camera.status)
          const isActive = camera.id === activeCameraId
          const isHovered = hoverId === camera.id

          return (
            <div
              key={camera.id}
              onClick={() => onSelect(camera.id)}
              onDoubleClick={() => onSelect(camera.id)}
              onMouseEnter={() => setHoverId(camera.id)}
              onMouseLeave={() => setHoverId(null)}
              className="rounded-lg overflow-hidden cursor-pointer transition-all camera-tile-enter"
              style={{
                border: isActive
                  ? '2px solid var(--accent-cyan)'
                  : isHovered
                  ? '2px solid rgba(0,212,255,0.4)'
                  : '2px solid var(--border-dim)',
                boxShadow: isActive
                  ? '0 0 12px rgba(0,212,255,0.25)'
                  : 'none',
                transform: isHovered && !isActive ? 'scale(1.02)' : 'scale(1)',
              }}
            >
              {/* Feed preview */}
              <div className="relative" style={{ aspectRatio: '16/9', background: '#000' }}>
                <CameraFeed camera={camera} small={true} />

                {/* Active indicator overlay */}
                {isActive && (
                  <div
                    className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-xs font-bold"
                    style={{
                      background: 'rgba(0,212,255,0.85)',
                      color: '#000',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '8px',
                      letterSpacing: '0.05em',
                    }}
                  >
                    ACTIVE
                  </div>
                )}

                {/* Status dot */}
                <div
                  className="absolute top-1 right-1 flex items-center gap-1 px-1 py-0.5 rounded"
                  style={{ background: 'rgba(0,0,0,0.6)' }}
                >
                  <span className={`w-1.5 h-1.5 rounded-full inline-block ${sc.dot} ${camera.status === 'online' ? 'status-blink' : ''}`} />
                </div>

                {/* Hover overlay — click hint */}
                {isHovered && !isActive && (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: 'rgba(0,0,0,0.35)' }}
                  >
                    <span
                      className="text-xs font-bold"
                      style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontSize: '9px' }}
                    >
                      CLICK TO VIEW
                    </span>
                  </div>
                )}
              </div>

              {/* Camera info bar */}
              <div
                className="px-2 py-1.5"
                style={{ background: isActive ? 'rgba(0,212,255,0.06)' : 'var(--bg-card)' }}
              >
                <p
                  className="text-xs font-semibold truncate"
                  style={{
                    color: isActive ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '11px',
                  }}
                >
                  {camera.name}
                </p>
                <div className="flex items-center justify-between mt-0.5">
                  <span
                    className="text-xs truncate"
                    style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '9px' }}
                  >
                    {camera.ip}
                  </span>
                  <span
                    className={`text-xs font-bold ${sc.text}`}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '8px' }}
                  >
                    {sc.label}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div
        className="px-3 py-2 shrink-0"
        style={{ borderTop: '1px solid var(--border-dim)' }}
      >
        <p
          className="text-xs text-center"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '9px' }}
        >
          {cameras.filter(c => c.status === 'online').length}/{cameras.length} FEEDS LIVE
        </p>
      </div>
    </aside>
  )
}
