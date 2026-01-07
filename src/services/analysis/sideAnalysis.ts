import type { Keypoint, SideAnalysisResult } from '@/types';
import { calculatePixelToMmRatio, findKeypoint, calculateAngle, calculateScoreForSideAnalysis } from '@/utils/calculations';

export function performSideAnalysis(
  keypoints: Keypoint[],
  heightMm: number,
  imageSizeHeight: number
): SideAnalysisResult {
  const ratio = calculatePixelToMmRatio(heightMm, imageSizeHeight);

  const nose = findKeypoint(keypoints, 'nose');
  const leftShoulder = findKeypoint(keypoints, 'left_shoulder');
  const rightShoulder = findKeypoint(keypoints, 'right_shoulder');
  const leftEar = findKeypoint(keypoints, 'left_ear');
  const rightEar = findKeypoint(keypoints, 'right_ear');

  let headShiftMm = 0;
  let headTiltDegrees = 0;

  const shoulder = leftShoulder || rightShoulder;
  const ear = leftEar || rightEar;

  if (nose && shoulder) {
    const headShiftPx = Math.abs(nose.x - shoulder.x);
    headShiftMm = Math.round(headShiftPx * ratio * 10) / 10;
  }

  if (ear && nose) {
    const angle = calculateAngle(ear.x, ear.y, nose.x, nose.y);
    headTiltDegrees = Math.round(Math.abs(angle + 90) * 10) / 10;
  }

  const score = Math.round(calculateScoreForSideAnalysis(headShiftMm, headTiltDegrees) * 10) / 10;

  return {
    type: 'side_analysis',
    ratioMmPerPx: Math.round(ratio * 1000000) / 1000000,
    headShiftMm,
    headTiltDegrees,
    score,
  };
}
