import type { Keypoint } from '@/types';

export function validateName(name: string): { valid: boolean; error?: string } {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'Nama harus diisi' };
  }
  if (name.trim().length < 2) {
    return { valid: false, error: 'Nama minimal 2 karakter' };
  }
  return { valid: true };
}

export function validateHeight(height: number): { valid: boolean; error?: string } {
  if (!height || height <= 0) {
    return { valid: false, error: 'Tinggi badan harus diisi' };
  }
  if (height < 500 || height > 3000) {
    return { valid: false, error: 'Tinggi badan tidak valid (500-3000mm)' };
  }
  return { valid: true };
}

export function validateImage(file: File): { valid: boolean; error?: string } {
  const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];

  if (!validTypes.includes(file.type)) {
    return { valid: false, error: 'Format gambar harus JPEG atau PNG' };
  }

  if (file.size > 10 * 1024 * 1024) {
    return { valid: false, error: 'Ukuran gambar maksimal 10MB' };
  }

  return { valid: true };
}

export function validateKeypoints(keypoints: Keypoint[]): boolean {
  const requiredKeypoints = ['left_shoulder', 'right_shoulder'];

  return requiredKeypoints.every((name) =>
    keypoints.some((kp) => kp.name === name && kp.confidence > 0.3)
  );
}

export function validateConfidence(confidence: number): boolean {
  return confidence >= 0 && confidence <= 1;
}
