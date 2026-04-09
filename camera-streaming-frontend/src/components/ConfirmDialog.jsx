import { AlertTriangle, Trash2, X } from 'lucide-react'

export default function ConfirmDialog({ camera, onConfirm, onCancel }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center modal-backdrop"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div
        className="w-full max-w-sm rounded-xl overflow-hidden"
        style={{
          background: 'var(--bg-panel)',
          border: '1px solid rgba(255,59,92,0.4)',
          boxShadow: '0 0 40px rgba(255,59,92,0.15), 0 20px 60px rgba(0,0,0,0.6)',
        }}
      >
        <div className="px-6 pt-6 pb-4 flex flex-col items-center text-center gap-4">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,59,92,0.12)', border: '2px solid rgba(255,59,92,0.4)' }}
          >
            <AlertTriangle size={24} style={{ color: 'var(--accent-red)' }} />
          </div>
          <div>
            <h3
              className="text-base font-bold tracking-wider mb-1"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
            >
              DELETE CAMERA
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Remove <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{camera?.name}</span> from the system?
            </p>
            <p
              className="text-xs mt-1"
              style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
            >
              {camera?.ip}
            </p>
          </div>
        </div>

        <div
          className="flex gap-3 px-6 py-4"
          style={{ borderTop: '1px solid var(--border-dim)' }}
        >
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-lg text-sm font-semibold tracking-wider flex items-center justify-center gap-2"
            style={{
              background: 'transparent',
              border: '1px solid var(--border-bright)',
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-display)',
            }}
          >
            <X size={14} /> CANCEL
          </button>
          <button
            onClick={() => onConfirm(camera.id)}
            className="flex-1 py-2.5 rounded-lg text-sm font-semibold tracking-wider flex items-center justify-center gap-2"
            style={{
              background: 'linear-gradient(135deg, rgba(255,59,92,0.25), rgba(200,20,50,0.25))',
              border: '1px solid rgba(255,59,92,0.5)',
              color: 'var(--accent-red)',
              fontFamily: 'var(--font-display)',
            }}
          >
            <Trash2 size={14} /> DELETE
          </button>
        </div>
      </div>
    </div>
  )
}
