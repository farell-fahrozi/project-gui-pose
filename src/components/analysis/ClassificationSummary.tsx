import type { Detection, AnalysisResult } from '@/types';
import {
  generateClassificationSummary,
  getRecommendation,
  getClassificationEmoji,
} from '@/services/analysis/classification';

interface ClassificationSummaryProps {
  detections: Detection[];
  results: AnalysisResult[];
}

export default function ClassificationSummary({ detections, results }: ClassificationSummaryProps) {
  const classifications = detections.map((d) => d.classification);
  const summary = generateClassificationSummary(classifications);

  const avgScore = results.reduce((sum, r) => sum + r.score, 0) / results.length;
  const recommendation = getRecommendation(avgScore);

  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-6">HASIL KLASIFIKASI POSTURAL</h2>

      <div className="space-y-4 mb-8">
        {summary.map((item) => (
          <div key={item.classification} className="flex items-center gap-3">
            <span className="text-3xl">{getClassificationEmoji(item.classification)}</span>
            <span className="text-lg">
              {item.classification}: {item.count} deteksi ({item.percentage}%)
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-700 pt-6">
        <h3 className="text-xl font-bold mb-4">REKOMENDASI BERDASARKAN ANALISIS</h3>
        <div
          className={`p-4 rounded-lg ${
            recommendation.level === 'critical'
              ? 'bg-red-900/30 border border-red-500'
              : recommendation.level === 'warning'
              ? 'bg-yellow-900/30 border border-yellow-500'
              : 'bg-green-900/30 border border-green-500'
          }`}
        >
          <p className="text-lg">{recommendation.message}</p>
          <p className="text-sm text-gray-400 mt-2">Score: {avgScore.toFixed(1)}/100</p>
        </div>
      </div>
    </div>
  );
}
