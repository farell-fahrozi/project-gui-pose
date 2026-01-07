import { useNavigate } from 'react-router-dom';
import Logo from '../common/Logo';
import Button from '../common/Button';
import ResultsTable from '../analysis/ResultsTable';
import ClassificationSummary from '../analysis/ClassificationSummary';
import { useAppStore } from '@/store/useAppStore';

export default function Dashboard4() {
  const navigate = useNavigate();
  const { detections, analysisResults } = useAppStore();

  return (
    <div className="min-h-screen p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Logo variant="icon" className="h-16 w-16" />
          <h1 className="text-3xl font-bold">POSTURAL ASSESSMENT - HASIL LENGKAP</h1>
        </div>
        <Button onClick={() => navigate('/')} variant="secondary">
          Kembali ke Awal
        </Button>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        <ResultsTable results={analysisResults} />
        <ClassificationSummary detections={detections} results={analysisResults} />
      </div>
    </div>
  );
}
