import { useState } from 'react'
import { Plus, Pencil, Trash2, Wifi, WifiOff, AlertTriangle, ChevronRight, MapPin } from 'lucide-react'
import { getStatusColor } from '../utils'
import { CAMERA_STATUS } from '../constants'

export default function LeftSidebar({
  cameras,
  activeCameraId,
  onSelect,
  onAdd,
  onEdit,
  onDelete,
}) {
  const [hoverId, setHoverId] = useState(null)

  return (
    <aside
      className="flex flex-col h-full overflow-hidden"
      style={{
        width: '260px',
        minWidth: '260px',
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-dim)',
      }}
    >
      {/* Header */}
      <div
        className="px-4 py-3 flex items-center justify-between shrink-0"
        style={{ borderBottom: '1px solid var(--border-dim)' }}
      >
        <span
          className="text-xs font-bold tracking-widest uppercase"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
        >
          Camera List
        </span>
        <button
          onClick={onAdd}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold tracking-wider transition-all"
          style={{
            background: 'rgba(0,212,255,0.1)',
            border: '1px solid rgba(0,212,255,0.3)',
            color: 'var(--accent-cyan)',
            fontFamily: 'var(--font-display)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,212,255,0.2)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(0,212,255,0.1)')}
        >
          <Plus size={13} /> ADD
        </button>
      </div>

      {/* Stats bar */}
      <div
        className="flex items-center justify-between px-4 py-2 shrink-0"
        style={{ borderBottom: '1px solid var(--border-dim)', background: 'rgba(0,0,0,0.2)' }}
      >
        <StatBadge color="#00ff88" count={cameras.filter(c => c.status === CAMERA_STATUS.ONLINE).length} label="Online" />
        <StatBadge color="#ff3b5c" count={cameras.filter(c => c.status === CAMERA_STATUS.OFFLINE).length} label="Offline" />
        <StatBadge color="#ffb300" count={cameras.filter(c => c.status === CAMERA_STATUS.WARNING).length} label="Warn" />
      </div>

      {/* Camera list */}
      <div className="flex-1 overflow-y-auto py-1">
        {cameras.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-3 px-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,212,255,0.06)', border: '1px solid var(--border-dim)' }}
            >
              <Wifi size={20} style={{ color: 'var(--text-muted)' }} />
            </div>
            <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
              No cameras added yet.<br />Click ADD to get started.
            </p>
          </div>
        )}

        {cameras.map((camera, idx) => {
          const sc = getStatusColor(camera.status)
          const isActive = camera.id === activeCameraId
          const isHovered = hoverId === camera.id

          return (
            <div
              key={camera.id}
              onClick={() => onSelect(camera.id)}
              onMouseEnter={() => setHoverId(camera.id)}
              onMouseLeave={() => setHoverId(null)}
              className="mx-2 my-1 rounded-lg cursor-pointer transition-all select-none"
              style={{
                background: isActive
                  ? 'rgba(0,212,255,0.08)'
                  : isHovered
                  ? 'var(--bg-hover)'
                  : 'transparent',
                border: isActive
                  ? '1px solid rgba(0,212,255,0.3)'
                  : '1px solid transparent',
                padding: '8px 10px',
              }}
            >
              <div className="flex items-start gap-2">
                {/* Index + status */}
                <div className="flex flex-col items-center gap-1 pt-0.5 shrink-0">
                  <span
                    className="text-xs font-bold"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      color: isActive ? 'var(--accent-cyan)' : 'var(--text-muted)',
                      fontSize: '10px',
                    }}
                  >
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="relative">
                    <span
                      className={`inline-block w-2 h-2 rounded-full ${sc.dot} ${camera.status === CAMERA_STATUS.ONLINE ? 'status-blink' : ''}`}
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-semibold truncate leading-tight"
                    style={{
                      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {camera.name}
                  </p>
                  <p
                    className="text-xs truncate"
                    style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '10px' }}
                  >
                    {camera.ip}:{camera.port}
                  </p>
                  {camera.location && (
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin size={9} style={{ color: 'var(--text-muted)' }} />
                      <span className="text-xs truncate" style={{ color: 'var(--text-muted)', fontSize: '10px' }}>
                        {camera.location}
                      </span>
                    </div>
                  )}
                </div>

                {/* Actions (shown on hover or active) */}
                {(isHovered || isActive) && (
                  <div className="flex flex-col gap-1 shrink-0">
                    <ActionBtn
                      icon={<Pencil size={11} />}
                      color="var(--accent-cyan)"
                      title="Edit"
                      onClick={(e) => { e.stopPropagation(); onEdit(camera) }}
                    />
                    <ActionBtn
                      icon={<Trash2 size={11} />}
                      color="var(--accent-red)"
                      title="Delete"
                      onClick={(e) => { e.stopPropagation(); onDelete(camera) }}
                    />
                  </div>
                )}
              </div>

              {/* Status label */}
              <div className="flex items-center justify-between mt-1.5">
                <span
                  className={`text-xs px-1.5 py-0.5 rounded ${sc.bg} ${sc.text}`}
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.05em' }}
                >
                  {sc.label}
                </span>
                {isActive && (
                  <ChevronRight size={12} style={{ color: 'var(--accent-cyan)' }} />
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div
        className="px-4 py-2 shrink-0"
        style={{ borderTop: '1px solid var(--border-dim)' }}
      >
        <p
          className="text-xs text-center"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '9px' }}
        >
          {cameras.length} CAMERA{cameras.length !== 1 ? 'S' : ''} REGISTERED
        </p>
      </div>
    </aside>
  )
}

function StatBadge({ color, count, label }) {
  return (
    <div className="flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: color }} />
      <span className="text-xs font-bold" style={{ color, fontFamily: 'var(--font-mono)' }}>{count}</span>
      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</span>
    </div>
  )
}

function ActionBtn({ icon, color, title, onClick }) {
  return (
    <button
      title={title}
      onClick={onClick}
      className="w-6 h-6 rounded flex items-center justify-center transition-all"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid ${color}44`,
        color,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = `${color}22`)}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
    >
      {icon}
    </button>
  )
}
