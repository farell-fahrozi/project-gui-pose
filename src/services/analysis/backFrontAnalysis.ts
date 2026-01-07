import type { Keypoint, BackFrontAnalysisResult } from '@/types';
import { calculatePixelToMmRatio, findKeypoint, calculateScore } from '@/utils/calculations';

export function performBackFrontAnalysis(
  keypoints: Keypoint[],
  heightMm: number,
  imageSizeHeight: number
): BackFrontAnalysisResult {
  const ratio = calculatePixelToMmRatio(heightMm, imageSizeHeight);

  const leftShoulder = findKeypoint(keypoints, 'left_shoulder');
  const rightShoulder = findKeypoint(keypoints, 'right_shoulder');
  const leftHip = findKeypoint(keypoints, 'left_hip');
  const rightHip = findKeypoint(keypoints, 'right_hip');

  let shoulderImbalanceMm = 0;
  let hipImbalanceMm = 0;
  let spineDeviationMm = 0;

  if (leftShoulder && rightShoulder) {
    const shoulderDiffPx = Math.abs(leftShoulder.y - rightShoulder.y);
    shoulderImbalanceMm = Math.round(shoulderDiffPx * ratio * 10) / 10;
  }

  if (leftHip && rightHip) {
    const hipDiffPx = Math.abs(leftHip.y - rightHip.y);
    hipImbalanceMm = Math.round(hipDiffPx * ratio * 10) / 10;
  }

  if (leftShoulder && rightShoulder && leftHip && rightHip) {
    const shoulderMidX = (leftShoulder.x + rightShoulder.x) / 2;
    const hipMidX = (leftHip.x + rightHip.x) / 2;
    const spineDeviationPx = Math.abs(shoulderMidX - hipMidX);
    spineDeviationMm = Math.round(spineDeviationPx * ratio * 10) / 10;
  }

  const score = Math.round(calculateScore(shoulderImbalanceMm, hipImbalanceMm, spineDeviationMm) * 10) / 10;

  return {
    type: 'back_front_analysis',
    ratioMmPerPx: Math.round(ratio * 1000000) / 1000000,
    shoulderImbalanceMm,
    hipImbalanceMm,
    spineDeviationMm,
    score,
  };
}
