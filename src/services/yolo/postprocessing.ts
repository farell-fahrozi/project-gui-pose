import * as ort from 'onnxruntime-web';
import type { Detection } from '@/types';

export function parseYOLOOutput(
  output: ort.Tensor,
  _confidenceThreshold: number,
  _imageWidth: number,
  _imageHeight: number
): Detection[] {
  console.log('Parsing YOLO output...');
  console.log('Output shape:', output.dims);

  const detections: Detection[] = [];
  return detections;
}

export function applyNMS(
  detections: Detection[],
  iouThreshold: number = 0.45
): Detection[] {
  if (detections.length === 0) return [];

  const sorted = [...detections].sort((a, b) => b.confidence - a.confidence);
  const result: Detection[] = [];

  while (sorted.length > 0) {
    const current = sorted.shift()!;
    result.push(current);

    for (let i = sorted.length - 1; i >= 0; i--) {
      const iou = calculateIoU(current.boundingBox, sorted[i].boundingBox);
      if (iou > iouThreshold) {
        sorted.splice(i, 1);
      }
    }
  }

  return result;
}

function calculateIoU(
  box1: [number, number, number, number],
  box2: [number, number, number, number]
): number {
  const [x1_1, y1_1, x2_1, y2_1] = box1;
  const [x1_2, y1_2, x2_2, y2_2] = box2;

  const xA = Math.max(x1_1, x1_2);
  const yA = Math.max(y1_1, y1_2);
  const xB = Math.min(x2_1, x2_2);
  const yB = Math.min(y2_1, y2_2);

  const interArea = Math.max(0, xB - xA) * Math.max(0, yB - yA);

  const box1Area = (x2_1 - x1_1) * (y2_1 - y1_1);
  const box2Area = (x2_2 - x1_2) * (y2_2 - y1_2);

  const unionArea = box1Area + box2Area - interArea;

  return interArea / unionArea;
}
