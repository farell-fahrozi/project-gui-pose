import type { Classification, ClassificationSummary, RecommendationLevel } from '@/types';

export function mapToClassification(className: string): Classification {
  if (className.toLowerCase().includes('normal')) return 'Normal';
  if (className.toLowerCase().includes('kyphosis')) return 'Kyphosis';
  if (className.toLowerCase().includes('lordosis')) return 'Lordosis';
  if (className.toLowerCase().includes('swayback')) return 'Swayback';
  return 'Normal';
}

export function generateClassificationSummary(
  classifications: Classification[]
): ClassificationSummary[] {
  const counts: Record<Classification, number> = {
    Normal: 0,
    Kyphosis: 0,
    Lordosis: 0,
    Swayback: 0,
  };

  classifications.forEach((c) => counts[c]++);

  const total = classifications.length || 1;

  return Object.entries(counts)
    .filter(([_, count]) => count > 0)
    .map(([classification, count]) => ({
      classification: classification as Classification,
      count,
      percentage: Math.round((count / total) * 100),
    }));
}

export function getRecommendation(score: number): RecommendationLevel {
  if (score < 30) {
    return {
      level: 'critical',
      message: 'Postur kritis. Segera konsultasi dengan spesialis.',
    };
  }
  if (score < 60) {
    return {
      level: 'warning',
      message: 'Postur perlu perhatian. Konsultasi disarankan.',
    };
  }
  return {
    level: 'good',
    message: 'Postur baik. Lanjutkan latihan dan monitor.',
  };
}

export function getClassificationEmoji(classification: Classification): string {
  const emojiMap: Record<Classification, string> = {
    Normal: '✅',
    Kyphosis: '🦴',
    Lordosis: '🔄',
    Swayback: '↩️',
  };
  return emojiMap[classification] || '❓';
}
