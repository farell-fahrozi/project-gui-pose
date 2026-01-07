import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../common/Logo';
import Button from '../common/Button';
import FileUpload from '../common/FileUpload';
import Slider from '../common/Slider';
import { useAppStore } from '@/store/useAppStore';
import { validateImage } from '@/utils/validation';
import { loadYOLOModel, validateModelFile } from '@/services/yolo/modelLoader';
import { loadImage } from '@/utils/imageProcessing';
import { generateMockDetection } from '@/services/yolo/inference';
import { performBackFrontAnalysis } from '@/services/analysis/backFrontAnalysis';
import { performSideAnalysis } from '@/services/analysis/sideAnalysis';

export default function Dashboard2() {
  const navigate = useNavigate();
  const {
    uploadedImages,
    setUploadedImages,
    yoloModel,
    setYoloModel,
    confidenceThreshold,
    setConfidenceThreshold,
    setDetections,
    setAnalysisResults,
    setIsAnalyzing,
    height,
  } = useAppStore();

  const [showMenu, setShowMenu] = useState(false);
  const [analysisMode, setAnalysisMode] = useState<'single' | 'batch'>('single');

  const handleImageUpload = (files: File[]) => {
    const validFiles = files.filter((file) => validateImage(file).valid);
    setUploadedImages(validFiles);
  };

  const handleModelUpload = async (files: File[]) => {
    const file = files[0];
    const validation = validateModelFile(file);

    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    const model = await loadYOLOModel(file);
    if (model) {
      setYoloModel(model);
      alert('Model YOLO berhasil dimuat!');
    } else {
      alert('Gagal memuat model YOLO');
    }
  };

  const handleAnalyze = async () => {
    if (uploadedImages.length === 0) {
      alert('Silakan upload gambar terlebih dahulu');
      return;
    }

    setIsAnalyzing(true);

    const detections = [];
    const analysisResults = [];

    for (const imageFile of uploadedImages) {
      const img = await loadImage(imageFile);

      const detection = generateMockDetection(img.width, img.height);
      detections.push(detection);

      const analysis =
        detection.analysisType === 'back_front_analysis'
          ? performBackFrontAnalysis(detection.keypoints, height, img.height)
          : performSideAnalysis(detection.keypoints, height, img.height);

      analysisResults.push(analysis);
    }

    setDetections(detections);
    setAnalysisResults(analysisResults);
    setIsAnalyzing(false);

    navigate('/visualization');
  };

  return (
    <div className="min-h-screen p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Logo variant="icon" className="h-16 w-16" />
          <h1 className="text-3xl font-bold">POSTURAL ASSESSMENT</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl">
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Upload Image</h2>
            <FileUpload onFileSelect={handleImageUpload} multiple />
            {uploadedImages.length > 0 && (
              <p className="text-kuro-blue mt-4">
                {uploadedImages.length} gambar ter-upload
              </p>
            )}
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Upload YOLO Model</h2>
            <FileUpload
              onFileSelect={handleModelUpload}
              accept=".onnx"
              label="Upload Model (.onnx)"
            />
            {yoloModel && <p className="text-green-500 mt-4">Model dimuat!</p>}
          </div>

          <div className="card">
            <Slider
              label="Confidence Threshold"
              value={confidenceThreshold}
              onChange={setConfidenceThreshold}
              min={0}
              max={1}
              step={0.01}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Menu</h2>
            <div className="space-y-3">
              <button
                onClick={() => setAnalysisMode('single')}
                className={`menu-item w-full ${
                  analysisMode === 'single' ? 'border-kuro-blue' : ''
                }`}
              >
                Analisis Single Images
              </button>
              <button
                onClick={() => setAnalysisMode('batch')}
                className={`menu-item w-full ${
                  analysisMode === 'batch' ? 'border-kuro-blue' : ''
                }`}
              >
                Analisis Batch Images
              </button>
              <button className="menu-item w-full" onClick={() => setShowMenu(!showMenu)}>
                System Info
              </button>
              <button className="menu-item w-full" onClick={() => navigate('/')}>
                Keluar
              </button>
            </div>
          </div>

          <Button onClick={handleAnalyze} className="w-full">
            Analyze Images
          </Button>
        </div>
      </div>
    </div>
  );
}
