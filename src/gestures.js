/**
 * Landmark-only gesture classifier for the SIKIKA pitch demo.
 * Uses MediaPipe Hands 21-point topology. No camera frames leave the device.
 *
 * Working signs (hold ~1 second):
 *   help       — open palm, four fingers and thumb spread
 *   pain       — closed fist, fingers curled into the palm
 *   emergency  — index finger only, pointing up (alert only, never a call)
 */

export const LANDMARK = {
  WRIST: 0,
  THUMB_CMC: 1,
  THUMB_MCP: 2,
  THUMB_IP: 3,
  THUMB_TIP: 4,
  INDEX_MCP: 5,
  INDEX_PIP: 6,
  INDEX_DIP: 7,
  INDEX_TIP: 8,
  MIDDLE_MCP: 9,
  MIDDLE_PIP: 10,
  MIDDLE_DIP: 11,
  MIDDLE_TIP: 12,
  RING_MCP: 13,
  RING_PIP: 14,
  RING_DIP: 15,
  RING_TIP: 16,
  PINKY_MCP: 17,
  PINKY_PIP: 18,
  PINKY_DIP: 19,
  PINKY_TIP: 20,
};

export const GESTURE_IDS = ["help", "pain", "emergency"];

const FINGERS = [
  { name: "index", mcp: 5, pip: 6, dip: 7, tip: 8 },
  { name: "middle", mcp: 9, pip: 10, dip: 11, tip: 12 },
  { name: "ring", mcp: 13, pip: 14, dip: 15, tip: 16 },
  { name: "pinky", mcp: 17, pip: 18, dip: 19, tip: 20 },
];

function dist(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = (a.z ?? 0) - (b.z ?? 0);
  return Math.hypot(dx, dy, dz);
}

function palmSize(landmarks) {
  return Math.max(dist(landmarks[LANDMARK.WRIST], landmarks[LANDMARK.MIDDLE_MCP]), 1e-6);
}

/**
 * A finger is extended when the tip is clearly farther from the wrist than the PIP
 * and the tip sits beyond the PIP along the finger. Works for either hand and for
 * a mirrored selfie preview, because it uses distances rather than left/right.
 */
export function fingerExtended(landmarks, finger) {
  const wrist = landmarks[LANDMARK.WRIST];
  const tip = landmarks[finger.tip];
  const pip = landmarks[finger.pip];
  const mcp = landmarks[finger.mcp];
  const palm = palmSize(landmarks);
  const tipFromWrist = dist(tip, wrist);
  const pipFromWrist = dist(pip, wrist);
  const tipFromMcp = dist(tip, mcp);
  const pipFromMcp = dist(pip, mcp);
  return tipFromWrist > pipFromWrist + palm * 0.12 && tipFromMcp > pipFromMcp + palm * 0.08;
}

export function fingerCurled(landmarks, finger) {
  const wrist = landmarks[LANDMARK.WRIST];
  const tip = landmarks[finger.tip];
  const pip = landmarks[finger.pip];
  const mcp = landmarks[finger.mcp];
  const palm = palmSize(landmarks);
  const tipFromWrist = dist(tip, wrist);
  const pipFromWrist = dist(pip, wrist);
  const tipFromMcp = dist(tip, mcp);
  return tipFromWrist < pipFromWrist + palm * 0.04 && tipFromMcp < palm * 0.72;
}

export function thumbExtended(landmarks) {
  const palm = palmSize(landmarks);
  const tip = landmarks[LANDMARK.THUMB_TIP];
  const ip = landmarks[LANDMARK.THUMB_IP];
  const mcp = landmarks[LANDMARK.THUMB_MCP];
  const indexMcp = landmarks[LANDMARK.INDEX_MCP];
  const wrist = landmarks[LANDMARK.WRIST];
  const awayFromIndex = dist(tip, indexMcp) > dist(ip, indexMcp) + palm * 0.06;
  const awayFromPalm = dist(tip, wrist) > dist(mcp, wrist) + palm * 0.08;
  return awayFromIndex && awayFromPalm;
}

export function thumbTucked(landmarks) {
  const palm = palmSize(landmarks);
  const tip = landmarks[LANDMARK.THUMB_TIP];
  const indexMcp = landmarks[LANDMARK.INDEX_MCP];
  const middleMcp = landmarks[LANDMARK.MIDDLE_MCP];
  return dist(tip, indexMcp) < palm * 0.85 || dist(tip, middleMcp) < palm * 0.95;
}

export function fingerStates(landmarks) {
  if (!Array.isArray(landmarks) || landmarks.length < 21) {
    return null;
  }
  const extended = {};
  const curled = {};
  for (const finger of FINGERS) {
    extended[finger.name] = fingerExtended(landmarks, finger);
    curled[finger.name] = fingerCurled(landmarks, finger);
  }
  return {
    extended,
    curled,
    thumbExtended: thumbExtended(landmarks),
    thumbTucked: thumbTucked(landmarks),
    extendedCount: FINGERS.filter((f) => extended[f.name]).length,
  };
}

/**
 * @returns {"help"|"pain"|"emergency"|null}
 */
export function classifyGesture(landmarks) {
  const states = fingerStates(landmarks);
  if (!states) return null;

  const { extended, curled, thumbExtended: thumbOut, extendedCount } = states;

  const openPalm =
    extended.index &&
    extended.middle &&
    extended.ring &&
    extended.pinky &&
    extendedCount === 4;

  if (openPalm) return "help";

  const fist =
    curled.index &&
    curled.middle &&
    curled.ring &&
    curled.pinky &&
    extendedCount === 0 &&
    !extended.index &&
    !extended.middle &&
    !extended.ring &&
    !extended.pinky;

  if (fist) return "pain";

  const pointing =
    extended.index &&
    !extended.middle &&
    !extended.ring &&
    !extended.pinky &&
    curled.middle &&
    curled.ring &&
    curled.pinky;

  if (pointing) return "emergency";

  return null;
}

export function normalizeLandmarks(raw) {
  if (!raw || raw.length < 21) return null;
  return raw.map((p) => ({
    x: Number(p.x),
    y: Number(p.y),
    z: Number(p.z ?? 0),
  }));
}
