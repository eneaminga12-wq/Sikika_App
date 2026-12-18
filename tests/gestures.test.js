import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { classifyGesture, classifyHands, fingerStates } from "../src/gestures.js";
import { createHoldRecognizer } from "../src/recognizer.js";
import {
  fistLandmarks,
  flatHandLandmarks,
  leftOpenPalmLandmarks,
  okayLandmarks,
  openPalmLandmarks,
  pinchLandmarks,
  pinkyOnlyLandmarks,
  pointingLandmarks,
  threeFingerLandmarks,
  thumbsDownLandmarks,
  thumbsUpLandmarks,
  twoOpenPalmsLandmarks,
  twoSpreadLandmarks,
  twoTogetherLandmarks,
} from "../src/fixtures.js";
import realLandmarks from "./real-landmarks.json" with { type: "json" };

describe("gesture classifier fixtures", () => {
  it("recognizes an open palm as help", () => {
    const landmarks = openPalmLandmarks();
    const states = fingerStates(landmarks);
    assert.equal(states.extendedCount, 4);
    assert.equal(states.thumbExtended, true);
    assert.equal(classifyGesture(landmarks), "help");
  });

  it("recognizes a left-hand open palm as help", () => {
    assert.equal(classifyGesture(leftOpenPalmLandmarks()), "help");
  });

  it("recognizes a closed fist as pain", () => {
    const landmarks = fistLandmarks();
    const states = fingerStates(landmarks);
    assert.equal(states.extendedCount, 0);
    assert.equal(classifyGesture(landmarks), "pain");
  });

  it("recognizes the rest of the clinic hand shapes", () => {
    assert.equal(classifyGesture(threeFingerLandmarks()), "water");
    assert.equal(classifyGesture(pinchLandmarks()), "medicine");
    assert.equal(classifyGesture(twoTogetherLandmarks()), "doctor");
    assert.equal(classifyGesture(twoSpreadLandmarks()), "wait");
    assert.equal(classifyGesture(thumbsUpLandmarks()), "yes");
    assert.equal(classifyGesture(thumbsDownLandmarks()), "no");
    assert.equal(classifyGesture(flatHandLandmarks()), "thanks");
    assert.equal(classifyGesture(okayLandmarks()), "okay");
  });

  it("recognizes two open palms as emergency", () => {
    assert.equal(classifyHands(twoOpenPalmsLandmarks()), "emergency");
  });

  it("does not treat a single pointing finger or a pinky as a working sign", () => {
    assert.equal(classifyGesture(pointingLandmarks()), null);
    assert.equal(classifyGesture(pinkyOnlyLandmarks()), null);
  });

  it("returns null when landmarks are missing", () => {
    assert.equal(classifyGesture(null), null);
    assert.equal(classifyGesture([]), null);
    assert.equal(classifyHands([]), null);
  });
});

describe("real MediaPipe landmark fixtures", () => {
  it("classifies a photographed open palm as help", () => {
    assert.equal(classifyGesture(realLandmarks.help), "help");
  });

  it("classifies a photographed closed fist as pain", () => {
    assert.equal(classifyGesture(realLandmarks.pain), "pain");
  });

  it("does not treat a photographed pointing finger as emergency", () => {
    assert.notEqual(classifyGesture(realLandmarks.emergency), "emergency");
  });

  it("accepts the photographed help and pain signs after a hold", () => {
    const rec = createHoldRecognizer({ holdFrames: 4, releaseFrames: 2 });
    for (let i = 0; i < 3; i += 1) rec.update(realLandmarks.help);
    assert.equal(rec.update(realLandmarks.help).accepted, "help");
    rec.update(null);
    rec.update(null);
    for (let i = 0; i < 3; i += 1) rec.update(realLandmarks.pain);
    assert.equal(rec.update(realLandmarks.pain).accepted, "pain");
  });
});

describe("hold recognizer", () => {
  it("accepts help only after the open palm is held", () => {
    const rec = createHoldRecognizer({ holdFrames: 5, releaseFrames: 3 });
    const palm = openPalmLandmarks();
    for (let i = 0; i < 4; i += 1) {
      const step = rec.update(palm);
      assert.equal(step.accepted, null);
    }
    const done = rec.update(palm);
    assert.equal(done.accepted, "help");
  });

  it("accepts pain only after the fist is held", () => {
    const rec = createHoldRecognizer({ holdFrames: 5, releaseFrames: 3 });
    const fist = fistLandmarks();
    for (let i = 0; i < 4; i += 1) rec.update(fist);
    assert.equal(rec.update(fist).accepted, "pain");
  });

  it("accepts emergency only after both palms are held", () => {
    const rec = createHoldRecognizer({ holdFrames: 4, releaseFrames: 2 });
    const palms = twoOpenPalmsLandmarks();
    for (let i = 0; i < 3; i += 1) rec.update(palms);
    assert.equal(rec.update(palms).accepted, "emergency");
  });

  it("does not retrigger the same sign until the hand releases", () => {
    const rec = createHoldRecognizer({ holdFrames: 4, releaseFrames: 3 });
    const palm = openPalmLandmarks();
    for (let i = 0; i < 4; i += 1) rec.update(palm);
    assert.equal(rec.update(palm).accepted, null);
    rec.update(null);
    rec.update(null);
    rec.update(null);
    for (let i = 0; i < 3; i += 1) rec.update(palm);
    assert.equal(rec.update(palm).accepted, "help");
  });

  it("can accept pain after help is released", () => {
    const rec = createHoldRecognizer({ holdFrames: 4, releaseFrames: 2 });
    const palm = openPalmLandmarks();
    const fist = fistLandmarks();
    for (let i = 0; i < 4; i += 1) rec.update(palm);
    rec.update(null);
    rec.update(null);
    for (let i = 0; i < 3; i += 1) rec.update(fist);
    assert.equal(rec.update(fist).accepted, "pain");
  });
});
