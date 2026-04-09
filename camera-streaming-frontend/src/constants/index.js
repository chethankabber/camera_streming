//constants/index.js
// Camera status types
export const CAMERA_STATUS = {
  ONLINE: 'online',
  OFFLINE: 'offline',
  WARNING: 'warning',
}

// Initial demo cameras
export const INITIAL_CAMERAS = [
  {
    id: 'cam-001',
    name: 'Lab ',
    ip: '192.168.103.203',
    port: '554',
    stream: "http://localhost:9889/cam1",
    status: CAMERA_STATUS.ONLINE,
    location: 'Last Line',
    addedAt: new Date().toISOString(),
  },
  {
    id: 'cam-002',
    name: 'software',
    ip: '192.168.103.102',
    port: '554',
    stream: "http://localhost:9889/cam2",
    status: CAMERA_STATUS.ONLINE,
    location: 'Parking',
    addedAt: new Date().toISOString(),
  },
    {
    id: 'cam-003',
    name: 'Server Room',
    ip: '192.168.103.103',
    port: '554',
    stream: "http://localhost:9889/cam3",
    status: CAMERA_STATUS.ONLINE,
    location: 'Ground Floor',
    addedAt: new Date().toISOString(),
  },
  {
    id: 'cam-004',
    name: 'Room',
    ip: '192.168.103.104',
    port: '554',
    stream: "http://localhost:9889/cam4",
    status: CAMERA_STATUS.OFFLINE,
    location: 'B1 Floor',
    addedAt: new Date().toISOString(),
  },

  {
    id: 'cam-005',
    name: 'Rooftop Cam',
    ip: '192.168.1.105',
    port: '554',
    stream: null,
    status: CAMERA_STATUS.WARNING,
    location: 'Roof',
    addedAt: new Date().toISOString(),
  },
]

export const COMPANY_NAME = 'GT Surveillance'
export const COMPANY_TAGLINE = 'Caméra Streaming'
