import { useNavigate } from 'react-router-dom';
import Logo from '../common/Logo';
import Button from '../common/Button';
import ImageComparison from '../analysis/ImageComparison';
import { useAppStore } from '@/store/useAppStore';

export default function Dashboard3() {
  const navigate = useNavigate();
  const { uploadedImages, detections, analysisResults } = useAppStore();

  return (
    <div className="min-h-screen p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Logo variant="icon" className="h-16 w-16" />
          <h1 className="text-3xl font-bold">POSTURAL ASSESSMENT</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        {uploadedImages.map((image, index) => (
          <div key={index} className="card">
            <ImageComparison imageFile={image} detection={detections[index]} />

            {analysisResults[index] && (
              <div className="mt-6 p-4 bg-gray-800 rounded-lg">
                <h3 className="font-semibold mb-2">Hasil Analisis Singkat:</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {analysisResults[index].type === 'back_front_analysis' ? (
                    <>
                      <div>
                        <span className="text-gray-400">Shoulder Imbalance:</span>{' '}
                        <span className="text-kuro-blue font-semibold">
                          {analysisResults[index].shoulderImbalanceMm.toFixed(1)} mm
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-400">Hip Imbalance:</span>{' '}
                        <span className="text-kuro-blue font-semibold">
                          {analysisResults[index].hipImbalanceMm.toFixed(1)} mm
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-400">Spine Deviation:</span>{' '}
                        <span className="text-kuro-blue font-semibold">
                          {analysisResults[index].spineDeviationMm.toFixed(1)} mm
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <span className="text-gray-400">Head Shift:</span>{' '}
                        <span className="text-kuro-blue font-semibold">
                          {analysisResults[index].headShiftMm.toFixed(1)} mm
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-400">Head Tilt:</span>{' '}
                        <span className="text-kuro-blue font-semibold">
                          {analysisResults[index].headTiltDegrees.toFixed(1)}°
                        </span>
                      </div>
                    </>
                  )}
                  <div>
                    <span className="text-gray-400">Score:</span>{' '}
                    <span className="text-kuro-blue font-semibold">
                      {analysisResults[index].score.toFixed(1)}/100
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        <div className="flex justify-center">
          <Button onClick={() => navigate('/results')} className="px-12">
            Lihat Hasil Lengkap
          </Button>
        </div>
      </div>
    </div>
  );
}
