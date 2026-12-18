import { useEffect, useRef, useState } from "react";
import { FilesetResolver, HandLandmarker, DrawingUtils } from "@mediapipe/tasks-vision";
import { createHoldRecognizer } from "../recognizer.js";

const HOLD_FRAMES = 16;

export function useRecognition({ onAccepted }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(0);
  const lastTimeRef = useRef(-1);
  const recognizerRef = useRef(createHoldRecognizer({ holdFrames: HOLD_FRAMES, releaseFrames: 6 }));
  const acceptedRef = useRef(onAccepted);
  acceptedRef.current = onAccepted;

  const [modelState, setModelState] = useState("loading");
  const [cameraState, setCameraState] = useState("off");
  const [permission, setPermission] = useState("idle");
  const [detected, setDetected] = useState(null);
  const [progress, setProgress] = useState(0);
  const [handCount, setHandCount] = useState(0);
  const [error, setError] = useState("");
  const lastHandsRef = useRef([]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const vision = await FilesetResolver.forVisionTasks("/mediapipe/wasm");
        const options = {
          baseOptions: { modelAssetPath: "/models/hand_landmarker.task", delegate: "GPU" },
          runningMode: "VIDEO",
          numHands: 2,
        };
        let landmarker;
        try {
          landmarker = await HandLandmarker.createFromOptions(vision, options);
        } catch {
          options.baseOptions.delegate = "CPU";
          landmarker = await HandLandmarker.createFromOptions(vision, options);
        }
        if (cancelled) {
          landmarker.close();
          return;
        }
        landmarkerRef.current = landmarker;
        setModelState("ready");
      } catch {
        if (!cancelled) {
          setModelState("error");
          setError("Hand tracking could not be loaded.");
        }
      }
    }
    load();
    return () => {
      cancelled = true;
      stopCamera();
      landmarkerRef.current?.close();
    };
    // The camera helpers are stable for the life of this hook.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function draw(hands) {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!hands?.length) return;
    const drawer = new DrawingUtils(ctx);
    for (const landmarks of hands) {
      drawer.drawConnectors(landmarks, HandLandmarker.HAND_CONNECTIONS, { color: "#8ec5ee", lineWidth: 3 });
      drawer.drawLandmarks(landmarks, { color: "#f4d7a1", radius: 3 });
    }
  }

  function handleHands(hands) {
    const result = recognizerRef.current.update(hands);
    setDetected(result.gesture);
    setProgress(result.progress);
    if (result.accepted) acceptedRef.current?.(result.accepted);
  }

  function loop() {
    const video = videoRef.current;
    if (!video || !streamRef.current) return;
    rafRef.current = requestAnimationFrame(loop);
    if (!landmarkerRef.current || video.readyState < 2) return;
    if (video.currentTime === lastTimeRef.current) return;
    lastTimeRef.current = video.currentTime;
    const detection = landmarkerRef.current.detectForVideo(video, performance.now());
    const hands = detection.landmarks?.length ? detection.landmarks : [];
    lastHandsRef.current = hands;
    setHandCount(hands.length);
    draw(hands);
    handleHands(hands);
  }

  async function startCamera() {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setPermission("missing");
      setError("No camera is available on this device.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      const video = videoRef.current;
      video.srcObject = stream;
      await video.play();
      setPermission("granted");
      setCameraState("on");
      lastTimeRef.current = -1;
      loop();
    } catch (err) {
      setCameraState("off");
      if (err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError") {
        setPermission("denied");
        setError("Camera permission was denied. Allow the camera, then try again.");
      } else {
        setPermission("error");
        setError("The camera could not be opened.");
      }
    }
  }

  function stopCamera() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    recognizerRef.current.reset();
    lastHandsRef.current = [];
    setDetected(null);
    setProgress(0);
    setHandCount(0);
    setCameraState("off");
  }

  return {
    videoRef,
    canvasRef,
    modelState,
    cameraState,
    permission,
    detected,
    progress,
    handCount,
    error,
    startCamera,
    stopCamera,
    lastHandsRef,
  };
}
