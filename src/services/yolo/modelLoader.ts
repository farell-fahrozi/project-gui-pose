import * as ort from 'onnxruntime-web';

export async function loadYOLOModel(file: File): Promise<ort.InferenceSession | null> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const model = await ort.InferenceSession.create(arrayBuffer);
    console.log('YOLO model loaded successfully');
    return model;
  } catch (error) {
    console.error('Error loading YOLO model:', error);
    return null;
  }
}

export function validateModelFile(file: File): { valid: boolean; error?: string } {
  const validExtensions = ['.onnx'];
  const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));

  if (!validExtensions.includes(fileExtension)) {
    return { valid: false, error: 'Format model harus .onnx' };
  }

  if (file.size > 500 * 1024 * 1024) {
    return { valid: false, error: 'Ukuran model maksimal 500MB' };
  }

  return { valid: true };
}
