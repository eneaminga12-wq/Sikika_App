/**
 * Synthetic 21-point hand landmarks for tests and the optional ?rehearsal=1 harness.
 * Coordinates follow MediaPipe Hands: x/y in 0–1 image space, wrist near the bottom.
 */

function pt(x, y, z = 0) {
  return { x, y, z };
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
  const out = fist.map((p) => ({ ...p }));
  out[5] = open[5];
  out[6] = open[6];
  out[7] = open[7];
  out[8] = open[8];
  return out;
}

export function peaceLandmarks() {
  const open = openPalmLandmarks();
  const fist = fistLandmarks();
  const out = open.map((p) => ({ ...p }));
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

export function leftOpenPalmLandmarks() {
  return openPalmLandmarks().map((p) => ({ x: 1 - p.x, y: p.y, z: p.z }));
}

export const FIXTURES = {
  help: openPalmLandmarks,
  pain: fistLandmarks,
  emergency: pointingLandmarks,
  unknown: peaceLandmarks,
};
