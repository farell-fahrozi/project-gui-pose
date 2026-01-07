import type { Keypoint } from '@/types';

export function calculateDistance(x1: number, y1: number, x2: number, y2: number): number {
  return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

export function calculateAngle(x1: number, y1: number, x2: number, y2: number): number {
  const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
  return angle;
}

export function calculatePixelToMmRatio(heightMm: number, heightPx: number): number {
  if (heightPx === 0) return 0.25;
  return heightMm / heightPx;
}

export function findKeypoint(keypoints: Keypoint[], name: string): Keypoint | undefined {
  return keypoints.find((kp) => kp.name === name && kp.confidence > 0.3);
}

export function getKeypointPair(
  keypoints: Keypoint[],
  leftName: string,
  rightName: string
): [Keypoint | undefined, Keypoint | undefined] {
  return [findKeypoint(keypoints, leftName), findKeypoint(keypoints, rightName)];
}

export function calculateScore(
  shoulderImbalance: number,
  hipImbalance: number,
  spineDeviation: number
): number {
  const maxImbalance = 50;

  const shoulderScore = Math.max(0, 100 - (shoulderImbalance / maxImbalance) * 100);
  const hipScore = Math.max(0, 100 - (hipImbalance / maxImbalance) * 100);
  const spineScore = Math.max(0, 100 - (spineDeviation / maxImbalance) * 100);

  return (shoulderScore + hipScore + spineScore) / 3;
}

export function calculateScoreForSideAnalysis(
  headShift: number,
  headTilt: number
): number {
  const maxShift = 50;
  const maxTilt = 30;

  const shiftScore = Math.max(0, 100 - (headShift / maxShift) * 100);
  const tiltScore = Math.max(0, 100 - (Math.abs(headTilt) / maxTilt) * 100);

  return (shiftScore + tiltScore) / 2;
}
