import { useState, useRef, useEffect } from 'react'
import { ArrowLeft, Search, Video, Calendar, Clock, AlertCircle, Loader } from 'lucide-react'

export default function PlaybackPage({ cameras, onBack }) {
  const [selectedCamera, setSelectedCamera] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('00:00')
  const [recordings, setRecordings] = useState([])
  const [matchedFile, setMatchedFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [error, setError] = useState('')
  const videoRef = useRef(null)

  

  const handleSearch = async () => {
  if (!selectedCamera || !selectedDate) {
    setError('Please select a camera and date.')
    return
  }

  setError('')
  setLoading(true)
  setSearched(false)
  setMatchedFile(null)

  try {
    const selectedCam = cameras.find((c) => c.id === selectedCamera)
    const camPath = selectedCam?.ip
    const formattedDate = new Date(selectedDate).toISOString().split('T')[0]
    const res = await fetch(`http://localhost:5000/api/recordings?camera=${camPath}`)
    const files = await res.json()
    console.log("hit Api endpoint with:", { camera: camPath, date: formattedDate })
     console.table("Fetched recordings:", files)
    setRecordings(files)

    const matched = findClosestRecording(files, formattedDate, selectedTime)
    setMatchedFile(matched)

  } catch (err) {
    setError('Failed to fetch recordings.')
  } finally {
    setLoading(false)
    setSearched(true)
  }
}



  // Find the recording closest to (but not after) selected time
  const findClosestRecording = (files, date, time) => {
    // Filter files that start with the selected date
    const dateFiles = files.filter((f) => f.startsWith(date))
    if (dateFiles.length === 0) return null

    const [targetH, targetM] = time.split(':').map(Number)
    const targetMinutes = targetH * 60 + targetM

    let best = null
    let bestDiff = Infinity

    for (const file of dateFiles) {
      // 2026-04-07_10-04-40.mp4
      const match = file.match(/\d{4}-\d{2}-\d{2}_(\d{2})-(\d{2})-(\d{2})/)
      if (!match) continue
      const [, h, m] = match
      const fileMinutes = parseInt(h) * 60 + parseInt(m)
      const diff = targetMinutes - fileMinutes

      // Find closest recording that starts at or before selected time
      if (diff >= 0 && diff < bestDiff) {
        bestDiff = diff
        best = file
      }
    }

    // If nothing found at or before, get the first file of that day
    return best || dateFiles[0]
  }

  const getSeekSeconds = (fileName, selectedTime) => {
  // file: 2026-04-07_10-04-40.mp4
  const match = fileName.match(/_(\d{2})-(\d{2})-(\d{2})/);
  if (!match) return 0;

  const [, h, m, s] = match;
  const fileSeconds = (+h * 3600) + (+m * 60) + (+s);

  const [selH, selM] = selectedTime.split(':').map(Number);
  const selectedSeconds = (selH * 3600) + (selM * 60);

  const diff = selectedSeconds - fileSeconds;

  return diff > 0 ? diff : 0;
};

useEffect(() => {
  if (!matchedFile || !videoRef.current) return;

  const video = videoRef.current;
  const seekTime = getSeekSeconds(matchedFile, selectedTime);

  video.currentTime = seekTime;
}, [matchedFile]);

  const selectedCam = cameras.find((c) => c.id === selectedCamera)
const camPath = selectedCam?.ip
console.log("Selected camera path:", camPath)
const videoUrl = matchedFile
  ? `http://localhost:5000/api/recordings/file?camera=${camPath}&file=${matchedFile}`
  : null 
console.log("Video URL:", videoUrl)
  return (
    <div
      className="flex flex-col h-full w-full"
      style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-4 px-6 py-4 border-b shrink-0"
        style={{ borderColor: 'var(--border-dim)', background: '#0a0e1a' }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all"
          style={{
            background: 'rgba(0,212,255,0.08)',
            border: '1px solid rgba(0,212,255,0.2)',
            color: 'var(--accent-cyan)',
            cursor: 'pointer',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,212,255,0.18)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,212,255,0.08)'}
        >
          <ArrowLeft size={14} />
          Back to Live
        </button>

        <div className="flex items-center gap-2">
          <Video size={18} style={{ color: 'var(--accent-cyan)' }} />
          <h2
            className="text-lg font-bold tracking-wider"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
          >
            PLAYBACK
          </h2>
          <span
            className="text-xs px-2 py-0.5 rounded"
            style={{
              background: 'rgba(0,212,255,0.1)',
              border: '1px solid rgba(0,212,255,0.2)',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            RECORDING REVIEW
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left Panel — Controls */}
        <div
          className="flex flex-col gap-6 p-6 shrink-0"
          style={{
            width: '320px',
            background: '#0d1628',
            borderRight: '1px solid var(--border-dim)',
            overflowY: 'auto',
          }}
        >
          <SectionLabel>SELECT CAMERA</SectionLabel>

          {/* Camera Dropdown */}
          <div className="flex flex-col gap-2">
            <select
              value={selectedCamera}
              onChange={(e) => {
                setSelectedCamera(e.target.value)
                setMatchedFile(null)
                setSearched(false)
              }}
              style={{
                background: '#0a0e1a',
                border: '1px solid rgba(0,212,255,0.25)',
                color: selectedCamera ? 'var(--text-primary)' : 'var(--text-muted)',
                borderRadius: '8px',
                padding: '10px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                outline: 'none',
                cursor: 'pointer',
                width: '100%',
              }}
            >
              <option value="" disabled>-- Choose a camera --</option>
              {cameras.map((cam) => (
                <option key={cam.id} value={cam.id}>
                  {cam.name} — {cam.location}
                </option>
              ))}
            </select>

            {/* Camera info pill */}
            {selectedCam && (
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
                style={{
                  background: 'rgba(0,212,255,0.05)',
                  border: '1px solid rgba(0,212,255,0.15)',
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    background:
                      selectedCam.status === 'online'
                        ? '#00ff88'
                        : selectedCam.status === 'offline'
                        ? '#ff3b5c'
                        : '#ffb300',
                  }}
                />
                {selectedCam.ip}:{selectedCam.port} · {selectedCam.location}
              </div>
            )}
          </div>

          <div style={{ height: '1px', background: 'var(--border-dim)' }} />

          <SectionLabel>SELECT DATE & TIME</SectionLabel>

          {/* Date picker */}
          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              <Calendar size={11} /> DATE
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value)
                setMatchedFile(null)
                setSearched(false)
              }}
              max={new Date().toISOString().split('T')[0]}
              style={{
                background: '#0a0e1a',
                border: '1px solid rgba(0,212,255,0.25)',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                padding: '10px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                outline: 'none',
                width: '100%',
                colorScheme: 'dark',
              }}
            />
          </div>

          {/* Time picker */}
          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              <Clock size={11} /> TIME
            </label>
            <input
              type="time"
              value={selectedTime}
              onChange={(e) => {
                setSelectedTime(e.target.value)
                setMatchedFile(null)
                setSearched(false)
              }}
              style={{
                background: '#0a0e1a',
                border: '1px solid rgba(0,212,255,0.25)',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                padding: '10px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                outline: 'none',
                width: '100%',
                colorScheme: 'dark',
              }}
            />
            <p className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              Will play recording closest to this time
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
              style={{
                background: 'rgba(255,59,92,0.1)',
                border: '1px solid rgba(255,59,92,0.3)',
                color: '#ff3b5c',
                fontFamily: 'var(--font-mono)',
              }}
            >
              <AlertCircle size={12} />
              {error}
            </div>
          )}

          {/* Search Button */}
          <button
            onClick={handleSearch}
            disabled={loading}
            className="flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm transition-all"
            style={{
              background: loading
                ? 'rgba(0,212,255,0.1)'
                : 'linear-gradient(135deg, rgba(0,212,255,0.25), rgba(0,68,255,0.25))',
              border: '1px solid rgba(0,212,255,0.4)',
              color: 'var(--accent-cyan)',
              fontFamily: 'var(--font-display)',
              cursor: loading ? 'not-allowed' : 'pointer',
              letterSpacing: '0.1em',
            }}
          >
            {loading ? (
              <>
                <Loader size={14} className="animate-spin" />
                SEARCHING...
              </>
            ) : (
              <>
                <Search size={14} />
                FIND RECORDING
              </>
            )}
          </button>

          {/* Results list */}
          {searched && recordings.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <SectionLabel>ALL RECORDINGS ({recordings.length})</SectionLabel>
              <div className="flex flex-col gap-1 max-h-48 overflow-y-auto pr-1">
                {recordings.map((file) => (
                  <button
                    key={file}
                    onClick={() => setMatchedFile(file)}
                    className="text-left px-3 py-2 rounded text-xs transition-all"
                    style={{
                      background:
                        matchedFile === file
                          ? 'rgba(0,212,255,0.15)'
                          : 'rgba(255,255,255,0.03)',
                      border:
                        matchedFile === file
                          ? '1px solid rgba(0,212,255,0.4)'
                          : '1px solid transparent',
                      color:
                        matchedFile === file
                          ? 'var(--accent-cyan)'
                          : 'var(--text-muted)',
                      fontFamily: 'var(--font-mono)',
                      cursor: 'pointer',
                    }}
                  >
                    {file}
                  </button>
                ))}
              </div>
            </div>
          )}

          {searched && recordings.length === 0 && (
            <div
              className="text-xs px-3 py-2 rounded"
              style={{
                background: 'rgba(255,179,0,0.08)',
                border: '1px solid rgba(255,179,0,0.2)',
                color: '#ffb300',
                fontFamily: 'var(--font-mono)',
              }}
            >
              No recordings found for selected date.
            </div>
          )}
        </div>

        {/* Right Panel — Video Player */}
        <div className="flex flex-1 flex-col items-center justify-center p-8" style={{ background: '#080b14' }}>
          {!matchedFile ? (
            <div className="flex flex-col items-center gap-4 opacity-40">
              <Video size={64} style={{ color: 'var(--accent-cyan)' }} />
              <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
                Select camera, date & time then click FIND RECORDING
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4 w-full max-w-4xl">
              {/* File info */}
              <div
                className="flex items-center gap-3 px-4 py-2 rounded-lg text-xs"
                style={{
                  background: 'rgba(0,212,255,0.06)',
                  border: '1px solid rgba(0,212,255,0.15)',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-muted)',
                }}
              >
                <span style={{ color: 'var(--accent-cyan)' }}>▶</span>
                <span style={{ color: 'var(--text-primary)' }}>{selectedCam?.name}</span>
                <span>·</span>
                <span>{matchedFile}</span>
              </div>

              {/* Video */}
              <video
                ref={videoRef}
                key={videoUrl}
                controls
                autoPlay
                className="w-full rounded-xl"
                style={{
                  border: '1px solid rgba(0,212,255,0.2)',
                  background: '#000',
                  boxShadow: '0 0 40px rgba(0,212,255,0.08)',
                  maxHeight: '65vh',
                }}
              >
                <source src={videoUrl} type="video/mp4" />
                Your browser does not support HTML5 video.
              </video>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function SectionLabel({ children }) {
  return (
    <p
      className="text-xs tracking-widest"
      style={{
        color: 'var(--accent-cyan)',
        fontFamily: 'var(--font-mono)',
        opacity: 0.7,
        letterSpacing: '0.15em',
      }}
    >
      {children}
    </p>
  )
}