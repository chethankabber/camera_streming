import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import LeftSidebar from './components/LeftSidebar'
import CenterPlayer from './components/CenterPlayer'
import RightSidebar from './components/RightSidebar'
import CameraModal from './components/CameraModal'
import ConfirmDialog from './components/ConfirmDialog'
import { ToastContainer } from './components/Toast'
import PlaybackPage from './components/PlaybackPage'
import { useCameraStore } from './store/useCameraStore'
import { useToast } from './hooks/useToast'

export default function App() {
  const {
    cameras,
    activeCameraId,
    activeCamera,
    addCamera,
    editCamera,
    deleteCamera,
    setActiveCamera,
  } = useCameraStore()

  const { toasts, removeToast, toast } = useToast()

  // Modal state
  const [modal, setModal] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  //  Playback page toggle
  const [showPlayback, setShowPlayback] = useState(false)

  // ── Handlers ──────────────────────────────────────────────

  const handleOpenAdd = useCallback(() => {
    setModal({ mode: 'add' })
  }, [])

  const handleOpenEdit = useCallback((camera) => {
    setModal({ mode: 'edit', camera })
  }, [])

  const handleOpenDelete = useCallback((camera) => {
    setConfirmDelete(camera)
  }, [])

  const handleModalConfirm = useCallback(
    (formData) => {
      if (modal?.mode === 'add') {
        addCamera(formData)
        toast.success(`Camera "${formData.name}" added successfully`)
      } else if (modal?.mode === 'edit') {
        editCamera(modal.camera.id, formData)
        toast.info(`Camera "${formData.name}" updated`)
      }
      setModal(null)
    },
    [modal, addCamera, editCamera, toast]
  )

  const handleDeleteConfirm = useCallback(
    (id) => {
      const cam = cameras.find((c) => c.id === id)
      deleteCamera(id)
      toast.error(`Camera "${cam?.name}" removed`)
      setConfirmDelete(null)
    },
    [cameras, deleteCamera, toast]
  )

  const handleScreenshot = useCallback(() => {
    toast.success(`Screenshot saved — ${activeCamera?.name}`)
  }, [activeCamera, toast])

  const handleSelectCamera = useCallback(
    (id) => {
      setActiveCamera(id)
    },
    [setActiveCamera]
  )

  // ── Render ─────────────────────────────────────────────────

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Top Navbar — always visible */}
      <Navbar
        cameras={cameras}
        onPlaybackClick={() => setShowPlayback(true)}
      />

      {/* 🎬 Playback Page — replaces main layout */}
      {showPlayback ? (
        <PlaybackPage
          cameras={cameras}
          onBack={() => setShowPlayback(false)}
        />
      ) : (
        <>
          {/* Main layout — Live view */}
          <div className="flex flex-1 overflow-hidden">
            <LeftSidebar
              cameras={cameras}
              activeCameraId={activeCameraId}
              onSelect={handleSelectCamera}
              onAdd={handleOpenAdd}
              onEdit={handleOpenEdit}
              onDelete={handleOpenDelete}
            />

            <CenterPlayer
              camera={activeCamera}
              onScreenshot={handleScreenshot}
            />

            <RightSidebar
              cameras={cameras}
              activeCameraId={activeCameraId}
              onSelect={handleSelectCamera}
            />
          </div>

          {/* ── Modals ── */}
          {modal && (
            <CameraModal
              mode={modal.mode}
              camera={modal.camera}
              onConfirm={handleModalConfirm}
              onCancel={() => setModal(null)}
            />
          )}

          {confirmDelete && (
            <ConfirmDialog
              camera={confirmDelete}
              onConfirm={handleDeleteConfirm}
              onCancel={() => setConfirmDelete(null)}
            />
          )}
        </>
      )}

      {/* Toast — always visible */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}