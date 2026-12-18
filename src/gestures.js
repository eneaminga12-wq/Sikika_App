/**
 * Landmark gesture classifier for the SIKIKA pitch demo.
 * Uses MediaPipe Hands 21-point topology. No camera frames leave the device.
 *
 * These are distinct holdable clinic hand shapes for a live pitch.
 * They are not certified Kenyan Sign Language or Tanzanian Sign Language.
 *
 * One hand:
 *   help      — open palm, thumb out
 *   thanks    — flat hand, four fingers up, thumb tucked
 *   water     — three fingers up
 *   doctor    — index and middle together
 *   wait      — index and middle apart
 *   medicine  — thumb and index pinch, other fingers curled
 *   okay      — thumb and index circle, other fingers up
 *   yes       — thumbs up
 *   no        — thumbs down
 *   pain      — closed fist
 * Two hands:
 *   emergency — both open palms raised (alert only, never a call)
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

export const GESTURE_IDS = [
  "help",
  "pain",
  "water",
  "medicine",
  "doctor",
  "wait",
  "yes",
  "no",
  "thanks",
  "okay",
  "emergency",
];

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
  const palm = palmSize(landmarks);
  const pinchGap = dist(landmarks[LANDMARK.THUMB_TIP], landmarks[LANDMARK.INDEX_TIP]);
  const twoFingerGap = dist(landmarks[LANDMARK.INDEX_TIP], landmarks[LANDMARK.MIDDLE_TIP]);
  return {
    extended,
    curled,
    thumbExtended: thumbExtended(landmarks),
    extendedCount: FINGERS.filter((f) => extended[f.name]).length,
    pinch: pinchGap < palm * 0.38,
    twoFingerGap,
    palm,
    thumbTip: landmarks[LANDMARK.THUMB_TIP],
    thumbIp: landmarks[LANDMARK.THUMB_IP],
    wrist: landmarks[LANDMARK.WRIST],
    indexTip: landmarks[LANDMARK.INDEX_TIP],
    indexMcp: landmarks[LANDMARK.INDEX_MCP],
    middleMcp: landmarks[LANDMARK.MIDDLE_MCP],
  };
}

function fourFingersCurled(states) {
  return (
    states.extendedCount === 0 &&
    states.curled.index &&
    states.curled.middle &&
    states.curled.ring &&
    states.curled.pinky
  );
}

export function isOpenPalm(landmarks) {
  const states = fingerStates(landmarks);
  if (!states) return false;
  return (
    states.extended.index &&
    states.extended.middle &&
    states.extended.ring &&
    states.extended.pinky &&
    states.thumbExtended &&
    states.extendedCount === 4 &&
    !states.pinch
  );
}

/**
 * @returns {"help"|"pain"|"water"|"medicine"|"doctor"|"wait"|"yes"|"no"|"thanks"|"okay"|null}
 */
export function classifyGesture(landmarks) {
  const states = fingerStates(landmarks);
  if (!states) return null;

  const { extended, curled, thumbExtended: thumbOut, extendedCount, pinch } = states;

  if (pinch && extended.middle && extended.ring && extended.pinky) {
    return "okay";
  }

  const indexReach = Math.hypot(
    states.indexTip.x - states.indexMcp.x,
    states.indexTip.y - states.indexMcp.y,
  );
  if (
    pinch &&
    thumbOut &&
    indexReach > states.palm * 0.42 &&
    !extended.middle &&
    !extended.ring &&
    !extended.pinky
  ) {
    return "medicine";
  }

  if (isOpenPalm(landmarks)) return "help";

  if (
    extended.index &&
    extended.middle &&
    extended.ring &&
    extended.pinky &&
    !thumbOut &&
    extendedCount === 4
  ) {
    return "thanks";
  }

  if (
    extended.index &&
    extended.middle &&
    extended.ring &&
    !extended.pinky &&
    curled.pinky &&
    extendedCount === 3
  ) {
    return "water";
  }

  if (
    extended.index &&
    extended.middle &&
    !extended.ring &&
    !extended.pinky &&
    curled.ring &&
    curled.pinky
  ) {
    return states.twoFingerGap < states.palm * 0.28 ? "doctor" : "wait";
  }

  if (fourFingersCurled(states)) {
    const thumbUp = thumbOut && states.thumbTip.y < states.middleMcp.y - states.palm * 0.35;
    const thumbDown = thumbOut && states.thumbTip.y > states.wrist.y + states.palm * 0.05;
    if (thumbUp) return "yes";
    if (thumbDown) return "no";
    return "pain";
  }

  return null;
}

export function classifyHands(hands) {
  const valid = (hands || []).map(normalizeLandmarks).filter(Boolean);
  if (valid.length >= 2 && isOpenPalm(valid[0]) && isOpenPalm(valid[1])) {
    return "emergency";
  }
  if (!valid.length) return null;
  return classifyGesture(valid[0]);
}

export function normalizeLandmarks(raw) {
  if (!raw || raw.length < 21) return null;
  return raw.map((p) => ({
    x: Number(p.x),
    y: Number(p.y),
    z: Number(p.z ?? 0),
  }));
}

export function normalizeHands(input) {
  if (!input) return [];
  if (Array.isArray(input) && input.length >= 21 && input[0] && typeof input[0].x === "number") {
    const one = normalizeLandmarks(input);
    return one ? [one] : [];
  }
  if (!Array.isArray(input)) return [];
  return input.map(normalizeLandmarks).filter(Boolean);
}
