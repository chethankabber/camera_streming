//components/CameraModal.jsx
import { useState, useEffect } from 'react'
import { X, Camera, MapPin, Wifi, Hash } from 'lucide-react'
import { isValidIP, isValidPort } from '../utils'

export default function CameraModal({ mode = 'add', camera = null, onConfirm, onCancel }) {
  const [form, setForm] = useState({
    name: '',
    ip: '',
    location: '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (mode === 'edit' && camera) {
      setForm({
        name: camera.name,
        ip: camera.ip,
        location: camera.location || '',
      })
    }
  }, [mode, camera])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Camera name is required'
    if (!form.ip.trim()) e.ip = 'IP address is required'
    else if (!isValidIP(form.ip)) e.ip = 'Invalid IP address format'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (validate()) onConfirm(form)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center modal-backdrop m-4"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div
        className="w-full max-w-md rounded-xl overflow-hidden"
        style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-bright)',
          boxShadow: '0 0 40px rgba(0,212,255,0.15), 0 20px 60px rgba(0,0,0,0.6)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{
            background: 'rgba(0,212,255,0.05)',
            borderBottom: '1px solid var(--border-dim)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)' }}
            >
              <Camera size={16} style={{ color: 'var(--accent-cyan)' }} />
            </div>
            <h2
              className="text-base font-bold tracking-wider"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
            >
              {mode === 'add' ? 'ADD NEW CAMERA' : 'EDIT CAMERA'}
            </h2>
          </div>
          <button
            onClick={onCancel}
            className="w-7 h-7 rounded flex items-center justify-center transition-colors"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-red)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <div className="px-6 py-5 space-y-4">
          <Field
            icon={<Camera size={14} />}
            label="Camera Name"
            placeholder="e.g. Front Door"
            value={form.name}
            onChange={(v) => setForm((f) => ({ ...f, name: v }))}
            error={errors.name}
          />
          <Field
            icon={<Wifi size={14} />}
            label="IP Address"
            placeholder="Camera IP e.g. 192.168.103.201"
            value={form.ip}
            onChange={(v) => setForm((f) => ({ ...f, ip: v }))}
            error={errors.ip}
            mono
          />
          <div className="grid grid-cols-2 gap-3">
  
            <Field
              icon={<MapPin size={14} />}
              label="Location"
              placeholder="e.g. Floor 2"
              value={form.location}
              onChange={(v) => setForm((f) => ({ ...f, location: v }))}
            />
          </div>
        </div>

        {/* Actions */}
        <div
          className="flex gap-3 px-6 py-4"
          style={{ borderTop: '1px solid var(--border-dim)' }}
        >
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-lg text-sm font-semibold tracking-wider transition-all"
            style={{
              background: 'transparent',
              border: '1px solid var(--border-bright)',
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-display)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-red)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-bright)')}
          >
            CANCEL
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 py-2.5 rounded-lg text-sm font-semibold tracking-wider transition-all"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(0,100,255,0.2))',
              border: '1px solid rgba(0,212,255,0.5)',
              color: 'var(--accent-cyan)',
              fontFamily: 'var(--font-display)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0,212,255,0.35), rgba(0,100,255,0.35))')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(0,100,255,0.2))')}
          >
            {mode === 'add' ? 'ADD CAMERA' : 'SAVE CHANGES'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ icon, label, placeholder, value, onChange, error, mono }) {
  return (
    <div>
      <label
        className="flex items-center gap-1.5 text-xs mb-1.5 font-medium tracking-wider"
        style={{ color: 'var(--text-secondary)' }}
      >
        <span style={{ color: 'var(--accent-cyan)' }}>{icon}</span>
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
        style={{
          background: 'var(--bg-card)',
          border: `1px solid ${error ? 'var(--accent-red)' : 'var(--border-bright)'}`,
          color: 'var(--text-primary)',
          fontFamily: mono ? 'var(--font-mono)' : 'var(--font-body)',
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = error ? 'var(--accent-red)' : 'var(--accent-cyan)')}
        onBlur={(e) => (e.currentTarget.style.borderColor = error ? 'var(--accent-red)' : 'var(--border-bright)')}
      />
      {error && (
        <p className="text-xs mt-1" style={{ color: 'var(--accent-red)' }}>
          {error}
        </p>
      )}
    </div>
  )
}
