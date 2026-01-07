import type { Keypoint } from '@/types';
import { findKeypoint } from '@/utils/calculations';

export function debugHeadAlignment(keypoints: Keypoint[]): Keypoint[] {
  const nose = findKeypoint(keypoints, 'nose');
  const leftEar = findKeypoint(keypoints, 'left_ear');
  const rightEar = findKeypoint(keypoints, 'right_ear');

  if (nose && leftEar && rightEar) {
    const earMidX = (leftEar.x + rightEar.x) / 2;
    const earMidY = (leftEar.y + rightEar.y) / 2;

    const noseOffsetX = Math.abs(nose.x - earMidX);
    const noseOffsetY = Math.abs(nose.y - earMidY);

    if (noseOffsetX > 100 || noseOffsetY > 100) {
      console.warn('Head alignment issue detected. Auto-correcting...');

      return keypoints.map((kp) => {
        if (kp.name === 'nose') {
          return {
            ...kp,
            x: earMidX,
            y: earMidY - 30,
          };
        }
        return kp;
      });
    }
  }

  return keypoints;
}

export function validateKeypointQuality(keypoints: Keypoint[]): {
  valid: boolean;
  message: string;
} {
  const requiredKeypoints = ['nose', 'left_shoulder', 'right_shoulder'];

  const missingKeypoints = requiredKeypoints.filter(
    (name) => !findKeypoint(keypoints, name)
  );

  if (missingKeypoints.length > 0) {
    return {
      valid: false,
      message: `Keypoint tidak terdeteksi: ${missingKeypoints.join(', ')}`,
    };
  }

  return { valid: true, message: 'Semua keypoint valid' };
}
