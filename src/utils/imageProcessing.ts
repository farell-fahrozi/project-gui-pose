import type { Keypoint } from '@/types';

export function dataURLtoBlob(dataURL: string): Blob {
  const arr = dataURL.split(',');
  const mime = arr[0].match(/:(.*?);/)![1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
}

export function drawKeypoints(
  ctx: CanvasRenderingContext2D,
  keypoints: Keypoint[],
  color: string = '#00a8e8'
): void {
  keypoints.forEach((kp) => {
    if (kp.confidence > 0.3) {
      ctx.beginPath();
      ctx.arc(kp.x, kp.y, 5, 0, 2 * Math.PI);
      ctx.fillStyle = kp.confidence > 0.7 ? color : '#ffaa00';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
    }
  });
}

export function drawBoundingBox(
  ctx: CanvasRenderingContext2D,
  bbox: [number, number, number, number],
  color: string = '#00a8e8'
): void {
  const [x1, y1, x2, y2] = bbox;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
}

export function drawSkeleton(
  ctx: CanvasRenderingContext2D,
  keypoints: Keypoint[]
): void {
  const connections: [string, string][] = [
    ['left_shoulder', 'right_shoulder'],
    ['left_shoulder', 'left_elbow'],
    ['right_shoulder', 'right_elbow'],
    ['left_elbow', 'left_wrist'],
    ['right_elbow', 'right_wrist'],
    ['left_shoulder', 'left_hip'],
    ['right_shoulder', 'right_hip'],
    ['left_hip', 'right_hip'],
    ['left_hip', 'left_knee'],
    ['right_hip', 'right_knee'],
    ['left_knee', 'left_ankle'],
    ['right_knee', 'right_ankle'],
  ];

  const keypointMap = new Map(keypoints.map((kp) => [kp.name, kp]));

  ctx.lineWidth = 2;
  ctx.strokeStyle = '#00a8e8';

  connections.forEach(([start, end]) => {
    const startKp = keypointMap.get(start);
    const endKp = keypointMap.get(end);

    if (startKp && endKp && startKp.confidence > 0.3 && endKp.confidence > 0.3) {
      ctx.beginPath();
      ctx.moveTo(startKp.x, startKp.y);
      ctx.lineTo(endKp.x, endKp.y);
      ctx.stroke();
    }
  });
}

export function annotateImage(
  image: HTMLImageElement,
  keypoints: Keypoint[],
  boundingBox: [number, number, number, number]
): string {
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;

  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(image, 0, 0);

  drawBoundingBox(ctx, boundingBox);
  drawSkeleton(ctx, keypoints);
  drawKeypoints(ctx, keypoints);

  return canvas.toDataURL('image/png');
}

export async function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

export async function resizeImage(
  file: File,
  maxWidth: number = 1920,
  maxHeight: number = 1920
): Promise<Blob> {
  const img = await loadImage(file);

  let width = img.width;
  let height = img.height;

  if (width > maxWidth || height > maxHeight) {
    const ratio = Math.min(maxWidth / width, maxHeight / height);
    width *= ratio;
    height *= ratio;
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, 0, width, height);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob!), 'image/jpeg', 0.9);
  });
}
