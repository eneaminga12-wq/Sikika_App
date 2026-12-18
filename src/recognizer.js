import { classifyGesture, normalizeLandmarks } from "./gestures.js";

/**
 * Require a stable gesture for several frames before accepting it.
 * After a sign is accepted, the hand must leave that shape before the same
 * sign can fire again. This keeps a live pitch from flooding the chat.
 */
export function createHoldRecognizer({
  holdFrames = 16,
  releaseFrames = 6,
} = {}) {
  let candidate = null;
  let held = 0;
  let missing = 0;
  let lockedId = null;

  function resetHold() {
    candidate = null;
    held = 0;
  }

  return {
    reset() {
      resetHold();
      missing = 0;
      lockedId = null;
    },
    /**
     * @param {Array<{x:number,y:number,z?:number}>|null} landmarks
     * @returns {{ gesture: string|null, progress: number, accepted: string|null, locked: boolean }}
     */
    update(landmarks) {
      const normalized = landmarks ? normalizeLandmarks(landmarks) : null;
      const gesture = normalized ? classifyGesture(normalized) : null;

      if (!gesture) {
        missing += 1;
        resetHold();
        if (missing >= releaseFrames) {
          lockedId = null;
        }
        return { gesture: null, progress: 0, accepted: null, locked: Boolean(lockedId) };
      }

      missing = 0;

      if (lockedId) {
        if (gesture !== lockedId) {
          lockedId = null;
        } else {
          return { gesture, progress: 1, accepted: null, locked: true };
        }
      }

      if (gesture !== candidate) {
        candidate = gesture;
        held = 1;
      } else {
        held += 1;
      }

      const progress = Math.min(1, held / holdFrames);
      if (held >= holdFrames) {
        lockedId = gesture;
        resetHold();
        return { gesture, progress: 1, accepted: gesture, locked: true };
      }

      return { gesture, progress, accepted: null, locked: false };
    },
  };
}
