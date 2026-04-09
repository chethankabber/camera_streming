import { CAMERA_STATUS } from '../constants'

/**
 * Generate a unique camera ID
 */
export const generateCameraId = () => {
  return `cam-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`
}

/**
 * Format date to display string
 */
export const formatDate = (date = new Date()) => {
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  })
}

/**
 * Format time to HH:MM:SS
 */
export const formatTime = (date = new Date()) => {
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
}

/**
 * Validate IP address
 */
export const isValidIP = (ip) => {
  const ipRegex = /^(25[0-5]|2[0-4]\d|[01]?\d\d?)(\.(25[0-5]|2[0-4]\d|[01]?\d\d?)){3}$/
  return ipRegex.test(ip)
}

/**
 * Validate port number
 */
export const isValidPort = (port) => {
  const p = parseInt(port)
  return !isNaN(p) && p >= 1 && p <= 65535
}

/**
 * Get status color classes
 */
export const getStatusColor = (status) => {
  switch (status) {
    case CAMERA_STATUS.ONLINE:
      return {
        dot: 'bg-green-400',
        text: 'text-green-400',
        border: 'border-green-500',
        glow: 'shadow-green-500/30',
        bg: 'bg-green-500/10',
        label: 'ONLINE',
      }
    case CAMERA_STATUS.OFFLINE:
      return {
        dot: 'bg-red-500',
        text: 'text-red-400',
        border: 'border-red-500',
        glow: 'shadow-red-500/30',
        bg: 'bg-red-500/10',
        label: 'OFFLINE',
      }
    case CAMERA_STATUS.WARNING:
      return {
        dot: 'bg-amber-400',
        text: 'text-amber-400',
        border: 'border-amber-500',
        glow: 'shadow-amber-500/30',
        bg: 'bg-amber-500/10',
        label: 'WARNING',
      }
    default:
      return {
        dot: 'bg-gray-400',
        text: 'text-gray-400',
        border: 'border-gray-500',
        glow: '',
        bg: 'bg-gray-500/10',
        label: 'UNKNOWN',
      }
  }
}

/**
 * Take screenshot from a video element
 */
export const takeScreenshot = (videoElement, cameraName) => {
  try {
    const canvas = document.createElement('canvas')
    canvas.width = videoElement.videoWidth || 1280
    canvas.height = videoElement.videoHeight || 720
    const ctx = canvas.getContext('2d')

    // Draw video frame
    ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height)

    // Add timestamp overlay
    const now = new Date()
    ctx.fillStyle = 'rgba(0,0,0,0.6)'
    ctx.fillRect(0, canvas.height - 40, canvas.width, 40)
    ctx.fillStyle = '#00d4ff'
    ctx.font = '14px Share Tech Mono, monospace'
    ctx.fillText(`${cameraName} | ${now.toLocaleString()}`, 10, canvas.height - 14)

    // Download
    const link = document.createElement('a')
    link.download = `${cameraName.replace(/\s+/g, '_')}_${Date.now()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()

    return true
  } catch {
    return false
  }
}

/**
 * Generate fake camera noise pattern color based on ID
 */
export const getCameraColor = (id) => {
  const colors = [
    ['#0a1628', '#1a3a5c'],
    ['#0f1a0f', '#1a3a1a'],
    ['#1a0a14', '#3a1a2a'],
    ['#0f0f1a', '#1a1a3a'],
    ['#1a140a', '#3a2a0a'],
    ['#0a1a1a', '#0a3a3a'],
  ]
  const hash = id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)
  return colors[hash % colors.length]
}

/**
 * Format seconds to MM:SS
 */
export const formatSeconds = (secs) => {
  const m = Math.floor(secs / 60).toString().padStart(2, '0')
  const s = Math.floor(secs % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}
