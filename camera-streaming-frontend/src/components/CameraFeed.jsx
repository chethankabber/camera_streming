//components/ CameraFeed.jsx
import { useRef, useEffect, useState, useCallback } from "react";
import Hls from "hls.js";
import { getCameraColor } from "../utils";
import { CAMERA_STATUS } from "../constants";

export default function CameraFeed({ camera, small = false }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const videoRef = useRef(null);

  const [colors] = useState(() => getCameraColor(camera.id));
  const frameRef = useRef(0);

  //  HLS STREAM SETUP
useEffect(() => {
  if (!camera?.stream) return;

  const video = videoRef.current;
  let hls;

  console.log("STREAM:", camera.stream);

  if (Hls.isSupported()) {
    hls = new Hls({
      liveSyncDurationCount: 3,
      maxBufferLength: 5,
    });

    hls.loadSource(camera.stream);
    hls.attachMedia(video);

    hls.on(Hls.Events.MANIFEST_PARSED, () => {
      video.play().catch(err => console.log("Play error:", err));
    });

    hls.on(Hls.Events.ERROR, (event, data) => {
      console.error("HLS ERROR:", data);
    });

  } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
    video.src = camera.stream;
    video.addEventListener("loadedmetadata", () => {
      video.play();
    });
  }

  return () => {
    if (hls) hls.destroy();
  };
}, [camera]);

  //  CANVAS (offline / warning simulation)
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    frameRef.current++;
    const f = frameRef.current;

    if (camera.status === CAMERA_STATUS.OFFLINE) {
      const imageData = ctx.createImageData(w, h);
      for (let i = 0; i < imageData.data.length; i += 4) {
        const v = Math.random() > 0.5 ? 30 : 10;
        imageData.data[i] = v;
        imageData.data[i + 1] = v;
        imageData.data[i + 2] = v;
        imageData.data[i + 3] = 255;
      }
      ctx.putImageData(imageData, 0, 0);

      ctx.fillStyle = "rgba(255,59,92,0.85)";
      ctx.font = `bold ${small ? 10 : 18}px monospace`;
      ctx.textAlign = "center";
      ctx.fillText("NO SIGNAL", w / 2, h / 2);

      return;
    }
  }, [camera, small]);

  useEffect(() => {
    if (camera?.stream) return; // skip canvas if stream exists

    const loop = () => {
      draw();
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animRef.current);
  }, [draw, camera]);

  return (
    <div className="w-full h-full bg-black rounded-xl overflow-hidden">
      {camera?.stream && camera.status !== CAMERA_STATUS.OFFLINE ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          controls
          className="w-full h-full object-cover"
        />
      ) : (
        <canvas
          ref={canvasRef}
          width={640}
          height={360}
          className="w-full h-full"
        />
      )}
    </div>
  );
}