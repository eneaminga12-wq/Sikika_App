/**
 * Synthetic 21-point hand landmarks for tests and the optional ?rehearsal=1 harness.
 * Coordinates follow MediaPipe Hands: x/y in 0–1 image space, wrist near the bottom.
 */

function pt(x, y, z = 0) {
  return { x, y, z };
}

function clone(landmarks) {
  return landmarks.map((p) => ({ ...p }));
}

function basePalm() {
  return {
    wrist: pt(0.5, 0.82),
    thumbCmc: pt(0.42, 0.76),
    thumbMcp: pt(0.36, 0.7),
    indexMcp: pt(0.44, 0.62),
    middleMcp: pt(0.5, 0.6),
    ringMcp: pt(0.56, 0.62),
    pinkyMcp: pt(0.61, 0.66),
  };
}

export function openPalmLandmarks() {
  const p = basePalm();
  return [
    p.wrist,
    p.thumbCmc,
    p.thumbMcp,
    pt(0.3, 0.64),
    pt(0.24, 0.58),
    p.indexMcp,
    pt(0.43, 0.5),
    pt(0.42, 0.42),
    pt(0.41, 0.33),
    p.middleMcp,
    pt(0.5, 0.47),
    pt(0.5, 0.38),
    pt(0.5, 0.29),
    p.ringMcp,
    pt(0.57, 0.5),
    pt(0.58, 0.42),
    pt(0.59, 0.34),
    p.pinkyMcp,
    pt(0.63, 0.56),
    pt(0.65, 0.49),
    pt(0.67, 0.42),
  ];
}

export function flatHandLandmarks() {
  const open = openPalmLandmarks();
  const out = clone(open);
  out[3] = pt(0.4, 0.66);
  out[4] = pt(0.46, 0.64);
  return out;
}

export function fistLandmarks() {
  const p = basePalm();
  return [
    p.wrist,
    p.thumbCmc,
    p.thumbMcp,
    pt(0.4, 0.66),
    pt(0.46, 0.64),
    p.indexMcp,
    pt(0.44, 0.56),
    pt(0.46, 0.6),
    pt(0.47, 0.64),
    p.middleMcp,
    pt(0.5, 0.54),
    pt(0.51, 0.59),
    pt(0.51, 0.64),
    p.ringMcp,
    pt(0.56, 0.56),
    pt(0.55, 0.6),
    pt(0.54, 0.64),
    p.pinkyMcp,
    pt(0.6, 0.6),
    pt(0.58, 0.63),
    pt(0.56, 0.66),
  ];
}

export function pointingLandmarks() {
  const fist = fistLandmarks();
  const open = openPalmLandmarks();
  const out = clone(fist);
  out[5] = open[5];
  out[6] = open[6];
  out[7] = open[7];
  out[8] = open[8];
  return out;
}

export function threeFingerLandmarks() {
  const open = openPalmLandmarks();
  const fist = fistLandmarks();
  const out = clone(open);
  out[3] = fist[3];
  out[4] = fist[4];
  out[17] = fist[17];
  out[18] = fist[18];
  out[19] = fist[19];
  out[20] = fist[20];
  return out;
}

export function twoTogetherLandmarks() {
  const open = openPalmLandmarks();
  const fist = fistLandmarks();
  const out = clone(fist);
  out[5] = open[5];
  out[6] = pt(0.48, 0.5);
  out[7] = pt(0.485, 0.42);
  out[8] = pt(0.49, 0.33);
  out[9] = open[9];
  out[10] = pt(0.51, 0.49);
  out[11] = pt(0.512, 0.41);
  out[12] = pt(0.515, 0.32);
  out[3] = fist[3];
  out[4] = fist[4];
  return out;
}

export function twoSpreadLandmarks() {
  const open = openPalmLandmarks();
  const fist = fistLandmarks();
  const out = clone(open);
  out[3] = fist[3];
  out[4] = fist[4];
  out[13] = fist[13];
  out[14] = fist[14];
  out[15] = fist[15];
  out[16] = fist[16];
  out[17] = fist[17];
  out[18] = fist[18];
  out[19] = fist[19];
  out[20] = fist[20];
  return out;
}

export function pinchLandmarks() {
  const fist = fistLandmarks();
  const out = clone(fist);
  out[3] = pt(0.38, 0.58);
  out[4] = pt(0.4, 0.48);
  out[6] = pt(0.43, 0.52);
  out[7] = pt(0.415, 0.48);
  out[8] = pt(0.405, 0.475);
  return out;
}

export function okayLandmarks() {
  const open = openPalmLandmarks();
  const pinch = pinchLandmarks();
  const out = clone(open);
  out[3] = pinch[3];
  out[4] = pinch[4];
  out[6] = pinch[6];
  out[7] = pinch[7];
  out[8] = pinch[8];
  return out;
}

export function thumbsUpLandmarks() {
  const fist = fistLandmarks();
  const out = clone(fist);
  out[2] = pt(0.4, 0.66);
  out[3] = pt(0.4, 0.52);
  out[4] = pt(0.4, 0.38);
  return out;
}

export function thumbsDownLandmarks() {
  const fist = fistLandmarks();
  const out = clone(fist);
  out[2] = pt(0.4, 0.78);
  out[3] = pt(0.4, 0.86);
  out[4] = pt(0.4, 0.96);
  return out;
}

export function leftOpenPalmLandmarks() {
  return openPalmLandmarks().map((p) => ({ x: 1 - p.x, y: p.y, z: p.z }));
}

export function twoOpenPalmsLandmarks() {
  const right = openPalmLandmarks();
  const left = right.map((p) => ({ x: p.x - 0.28, y: p.y, z: p.z }));
  const rightShift = right.map((p) => ({ x: p.x + 0.22, y: p.y, z: p.z }));
  return [left, rightShift];
}

export function pinkyOnlyLandmarks() {
  const fist = fistLandmarks();
  const open = openPalmLandmarks();
  const out = clone(fist);
  out[17] = open[17];
  out[18] = open[18];
  out[19] = open[19];
  out[20] = open[20];
  return out;
}

export const FIXTURES = {
  help: openPalmLandmarks,
  pain: fistLandmarks,
  water: threeFingerLandmarks,
  medicine: pinchLandmarks,
  doctor: twoTogetherLandmarks,
  wait: twoSpreadLandmarks,
  yes: thumbsUpLandmarks,
  no: thumbsDownLandmarks,
  thanks: flatHandLandmarks,
  okay: okayLandmarks,
  emergency: twoOpenPalmsLandmarks,
  unknown: pinkyOnlyLandmarks,
};
