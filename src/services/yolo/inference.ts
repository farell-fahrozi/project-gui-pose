import * as ort from 'onnxruntime-web';
import type { Detection, Keypoint } from '@/types';

export async function preprocessImage(
  image: HTMLImageElement,
  modelInputSize: number = 640
): Promise<ort.Tensor> {
  const canvas = document.createElement('canvas');
  canvas.width = modelInputSize;
  canvas.height = modelInputSize;

  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(image, 0, 0, modelInputSize, modelInputSize);

  const imageData = ctx.getImageData(0, 0, modelInputSize, modelInputSize);
  const { data } = imageData;

  const float32Data = new Float32Array(3 * modelInputSize * modelInputSize);

  for (let i = 0; i < modelInputSize * modelInputSize; i++) {
    float32Data[i] = data[i * 4] / 255.0;
    float32Data[modelInputSize * modelInputSize + i] = data[i * 4 + 1] / 255.0;
    float32Data[2 * modelInputSize * modelInputSize + i] = data[i * 4 + 2] / 255.0;
  }

  return new ort.Tensor('float32', float32Data, [1, 3, modelInputSize, modelInputSize]);
}

export async function runInference(
  model: ort.InferenceSession,
  inputTensor: ort.Tensor
): Promise<ort.Tensor> {
  const feeds: Record<string, ort.Tensor> = {};
  feeds[model.inputNames[0]] = inputTensor;

  const outputData = await model.run(feeds);
  return outputData[model.outputNames[0]];
}

export function generateMockDetection(imageSizeWidth: number, imageSizeHeight: number): Detection {
  const mockKeypoints: Keypoint[] = [
    { name: 'nose', x: imageSizeWidth / 2, y: imageSizeHeight * 0.15, confidence: 0.83 },
    { name: 'left_eye', x: imageSizeWidth * 0.48, y: imageSizeHeight * 0.13, confidence: 0.88 },
    { name: 'right_eye', x: imageSizeWidth * 0.52, y: imageSizeHeight * 0.13, confidence: 0.88 },
    { name: 'left_ear', x: imageSizeWidth * 0.45, y: imageSizeHeight * 0.15, confidence: 0.80 },
    { name: 'right_ear', x: imageSizeWidth * 0.55, y: imageSizeHeight * 0.15, confidence: 0.85 },
    { name: 'left_shoulder', x: imageSizeWidth * 0.42, y: imageSizeHeight * 0.30, confidence: 0.88 },
    { name: 'right_shoulder', x: imageSizeWidth * 0.58, y: imageSizeHeight * 0.30, confidence: 0.84 },
    { name: 'left_elbow', x: imageSizeWidth * 0.38, y: imageSizeHeight * 0.50, confidence: 0.59 },
    { name: 'right_elbow', x: imageSizeWidth * 0.62, y: imageSizeHeight * 0.50, confidence: 0.75 },
    { name: 'left_hip', x: imageSizeWidth * 0.44, y: imageSizeHeight * 0.70, confidence: 0.82 },
    { name: 'right_hip', x: imageSizeWidth * 0.56, y: imageSizeHeight * 0.70, confidence: 0.80 },
  ];

  const bbox: [number, number, number, number] = [
    imageSizeWidth * 0.3,
    imageSizeHeight * 0.1,
    imageSizeWidth * 0.7,
    imageSizeHeight * 0.9,
  ];

  return {
    class: 'Normal-Depan',
    classification: 'Normal',
    subCategory: 'Normal-Depan',
    analysisType: 'back_front_analysis',
    confidence: 0.95,
    boundingBox: bbox,
    keypoints: mockKeypoints,
    width: bbox[2] - bbox[0],
    height: bbox[3] - bbox[1],
    center: [(bbox[0] + bbox[2]) / 2, (bbox[1] + bbox[3]) / 2],
    area: (bbox[2] - bbox[0]) * (bbox[3] - bbox[1]),
  };
}
