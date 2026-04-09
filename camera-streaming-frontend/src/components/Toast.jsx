import { useEffect, useState } from 'react'
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react'

const icons = {
  success: <CheckCircle size={16} />,
  error: <XCircle size={16} />,
  warning: <AlertTriangle size={16} />,
  info: <Info size={16} />,
}

const colors = {
  success: { bg: 'rgba(0,255,136,0.1)', border: 'rgba(0,255,136,0.35)', text: '#00ff88' },
  error: { bg: 'rgba(255,59,92,0.1)', border: 'rgba(255,59,92,0.35)', text: '#ff3b5c' },
  warning: { bg: 'rgba(255,179,0,0.1)', border: 'rgba(255,179,0,0.35)', text: '#ffb300' },
  info: { bg: 'rgba(0,212,255,0.1)', border: 'rgba(0,212,255,0.35)', text: '#00d4ff' },
}

export function Toast({ toast, onRemove }) {
  const [visible, setVisible] = useState(false)
  const c = colors[toast.type] || colors.info

  useEffect(() => {
    // Mount animation
    requestAnimationFrame(() => setVisible(true))
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(() => onRemove(toast.id), 300)
    }, toast.duration || 3000)
    return () => clearTimeout(t)
  }, [toast.id, toast.duration, onRemove])

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-xl max-w-xs w-full transition-all duration-300"
      style={{
        background: c.bg,
        border: `1px solid ${c.border}`,
        boxShadow: `0 4px 20px rgba(0,0,0,0.4), 0 0 20px ${c.border}`,
        transform: visible ? 'translateX(0) scale(1)' : 'translateX(60px) scale(0.9)',
        opacity: visible ? 1 : 0,
      }}
    >
      <span style={{ color: c.text, flexShrink: 0 }}>{icons[toast.type]}</span>
      <p
        className="flex-1 text-sm font-medium"
        style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-body)' }}
      >
        {toast.message}
      </p>
      <button
        onClick={() => { setVisible(false); setTimeout(() => onRemove(toast.id), 300) }}
        style={{ color: 'var(--text-muted)', flexShrink: 0 }}
        className="transition-colors"
        onMouseEnter={(e) => (e.currentTarget.style.color = c.text)}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
      >
        <X size={14} />
      </button>
    </div>
  )
}

export function ToastContainer({ toasts, onRemove }) {
  return (
    <div
      className="fixed bottom-6 right-6 flex flex-col gap-2 z-[100] pointer-events-none"
    >
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <Toast toast={t} onRemove={onRemove} />
        </div>
      ))}
    </div>
  )
}
