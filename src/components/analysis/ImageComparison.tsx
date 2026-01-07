import { useEffect, useRef } from 'react';
import type { Detection } from '@/types';
import { drawBoundingBox, drawKeypoints } from '@/utils/imageProcessing';

interface ImageComparisonProps {
  imageFile: File;
  detection: Detection;
}

export default function ImageComparison({ imageFile, detection }: ImageComparisonProps) {
  const beforeCanvasRef = useRef<HTMLCanvasElement>(null);
  const afterCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const img = new Image();
    img.src = URL.createObjectURL(imageFile);

    img.onload = () => {
      if (beforeCanvasRef.current && afterCanvasRef.current) {
        const beforeCtx = beforeCanvasRef.current.getContext('2d')!;
        const afterCtx = afterCanvasRef.current.getContext('2d')!;

        beforeCanvasRef.current.width = img.width;
        beforeCanvasRef.current.height = img.height;
        afterCanvasRef.current.width = img.width;
        afterCanvasRef.current.height = img.height;

        beforeCtx.drawImage(img, 0, 0);
        afterCtx.drawImage(img, 0, 0);

        drawBoundingBox(afterCtx, detection.boundingBox);
        drawKeypoints(afterCtx, detection.keypoints);
      }
    };
  }, [imageFile, detection]);

  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <h3 className="text-center font-semibold mb-2">Before Analysis</h3>
        <canvas ref={beforeCanvasRef} className="w-full border border-gray-700 rounded" />
      </div>
      <div>
        <h3 className="text-center font-semibold mb-2">After Analysis</h3>
        <canvas ref={afterCanvasRef} className="w-full border border-gray-700 rounded" />
      </div>
    </div>
  );
}
