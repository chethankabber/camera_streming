import { useReducer, useCallback, useEffect } from "react";
import {
  fetchAllCameras,
  createCamera,
  updateCamera,
  deleteCamera as deleteCameraApi,
  updateCameraStatus,
} from "../api/cameraApi";

const ACTIONS = {
  SET_CAMERAS:   "SET_CAMERAS",
  ADD_CAMERA:    "ADD_CAMERA",
  EDIT_CAMERA:   "EDIT_CAMERA",
  DELETE_CAMERA: "DELETE_CAMERA",
  SET_ACTIVE:    "SET_ACTIVE",
  UPDATE_STATUS: "UPDATE_STATUS",
  SET_LOADING:   "SET_LOADING",
  SET_ERROR:     "SET_ERROR",
};

const initialState = {
  cameras:        [],
  activeCameraId: null,
  loading:        true,
  error:          null,
};

function cameraReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_CAMERAS:
      return {
        ...state,
        cameras:        action.payload,
        activeCameraId: action.payload[0]?.id || null,
        loading:        false,
        error:          null,
      };

    case ACTIONS.ADD_CAMERA:
      return {
        ...state,
        cameras:        [...state.cameras, action.payload],
        activeCameraId: state.activeCameraId || action.payload.id,
      };

    case ACTIONS.EDIT_CAMERA:
      return {
        ...state,
        cameras: state.cameras.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
      };

    case ACTIONS.DELETE_CAMERA: {
      const remaining    = state.cameras.filter((c) => c.id !== action.payload);
      const nextActive   =
        state.activeCameraId === action.payload
          ? remaining[0]?.id || null
          : state.activeCameraId;
      return { ...state, cameras: remaining, activeCameraId: nextActive };
    }

    case ACTIONS.SET_ACTIVE:
      return { ...state, activeCameraId: action.payload };

    case ACTIONS.UPDATE_STATUS:
      return {
        ...state,
        cameras: state.cameras.map((c) =>
          c.id === action.payload.id ? { ...c, status: action.payload.status } : c
        ),
      };

    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    default:
      return state;
  }
}

export function useCameraStore() {
  const [state, dispatch] = useReducer(cameraReducer, initialState);

  // ── Load cameras from backend on mount ──────────────────
  useEffect(() => {
    fetchAllCameras()
      .then((data) => dispatch({ type: ACTIONS.SET_CAMERAS, payload: data }))
      .catch((err) => dispatch({ type: ACTIONS.SET_ERROR, payload: err.message }));
  }, []);

  // ── Add ─────────────────────────────────────────────────
  const addCamera = useCallback(async (formData) => {
    const created = await createCamera(formData);
    dispatch({ type: ACTIONS.ADD_CAMERA, payload: created });
    return created;
  }, []);

  // ── Edit ────────────────────────────────────────────────
  const editCamera = useCallback(async (id, formData) => {
    const updated = await updateCamera(id, formData);
    dispatch({ type: ACTIONS.EDIT_CAMERA, payload: updated });
    return updated;
  }, []);

  // ── Delete ──────────────────────────────────────────────
  const deleteCamera = useCallback(async (id) => {
    await deleteCameraApi(id);
    dispatch({ type: ACTIONS.DELETE_CAMERA, payload: id });
  }, []);

  // ── Set active ──────────────────────────────────────────
  const setActiveCamera = useCallback((id) => {
    dispatch({ type: ACTIONS.SET_ACTIVE, payload: id });
  }, []);

  // ── Update status ────────────────────────────────────────
  const updateStatus = useCallback(async (id, status) => {
    await updateCameraStatus(id, status);
    dispatch({ type: ACTIONS.UPDATE_STATUS, payload: { id, status } });
  }, []);

  const activeCamera =
    state.cameras.find((c) => c.id === state.activeCameraId) || null;

  return {
    cameras:        state.cameras,
    activeCameraId: state.activeCameraId,
    activeCamera,
    loading:        state.loading,
    error:          state.error,
    addCamera,
    editCamera,
    deleteCamera,
    setActiveCamera,
    updateStatus,
  };
}