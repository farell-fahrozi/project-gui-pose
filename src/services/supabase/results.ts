import { supabase } from './client';
import type { AnalysisResultDB, AnalysisType, Classification, Keypoint } from '@/types';

interface CreateAnalysisResultParams {
  assessmentId: string;
  imageBeforeUrl: string | null;
  imageAfterUrl: string | null;
  analysisType: AnalysisType;
  classification: Classification;
  subCategory: string;
  confidence: number;
  ratioMmPerPx: number;
  shoulderImbalanceMm?: number;
  hipImbalanceMm?: number;
  spineDeviationMm?: number;
  headShiftMm?: number;
  headTiltDegrees?: number;
  score: number;
  keypoints: Keypoint[];
  boundingBox: [number, number, number, number];
}

export async function createAnalysisResult(
  params: CreateAnalysisResultParams
): Promise<AnalysisResultDB | null> {
  const { data, error } = await supabase
    .from('analysis_results')
    .insert({
      assessment_id: params.assessmentId,
      image_before_url: params.imageBeforeUrl,
      image_after_url: params.imageAfterUrl,
      analysis_type: params.analysisType,
      classification: params.classification,
      sub_category: params.subCategory,
      confidence: params.confidence,
      ratio_mm_per_px: params.ratioMmPerPx,
      shoulder_imbalance_mm: params.shoulderImbalanceMm,
      hip_imbalance_mm: params.hipImbalanceMm,
      spine_deviation_mm: params.spineDeviationMm,
      head_shift_mm: params.headShiftMm,
      head_tilt_degrees: params.headTiltDegrees,
      score: params.score,
      keypoints: params.keypoints,
      bounding_box: params.boundingBox,
    })
    .select()
    .maybeSingle();

  if (error || !data) {
    console.error('Error creating analysis result:', error);
    return null;
  }

  return {
    id: data.id,
    assessmentId: data.assessment_id,
    imageBeforeUrl: data.image_before_url,
    imageAfterUrl: data.image_after_url,
    analysisType: data.analysis_type,
    classification: data.classification,
    subCategory: data.sub_category,
    confidence: data.confidence,
    ratioMmPerPx: data.ratio_mm_per_px,
    shoulderImbalanceMm: data.shoulder_imbalance_mm,
    hipImbalanceMm: data.hip_imbalance_mm,
    spineDeviationMm: data.spine_deviation_mm,
    headShiftMm: data.head_shift_mm,
    headTiltDegrees: data.head_tilt_degrees,
    score: data.score,
    keypoints: data.keypoints,
    boundingBox: data.bounding_box,
    createdAt: data.created_at,
  };
}

export async function getAnalysisResults(assessmentId: string): Promise<AnalysisResultDB[]> {
  const { data, error } = await supabase
    .from('analysis_results')
    .select('*')
    .eq('assessment_id', assessmentId)
    .order('created_at', { ascending: false });

  if (error || !data) {
    console.error('Error fetching analysis results:', error);
    return [];
  }

  return data.map((item) => ({
    id: item.id,
    assessmentId: item.assessment_id,
    imageBeforeUrl: item.image_before_url,
    imageAfterUrl: item.image_after_url,
    analysisType: item.analysis_type,
    classification: item.classification,
    subCategory: item.sub_category,
    confidence: item.confidence,
    ratioMmPerPx: item.ratio_mm_per_px,
    shoulderImbalanceMm: item.shoulder_imbalance_mm,
    hipImbalanceMm: item.hip_imbalance_mm,
    spineDeviationMm: item.spine_deviation_mm,
    headShiftMm: item.head_shift_mm,
    headTiltDegrees: item.head_tilt_degrees,
    score: item.score,
    keypoints: item.keypoints,
    boundingBox: item.bounding_box,
    createdAt: item.created_at,
  }));
}
