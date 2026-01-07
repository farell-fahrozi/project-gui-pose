export interface Keypoint {
  name: string;
  x: number;
  y: number;
  confidence: number;
}

export type AnalysisType = 'back_front_analysis' | 'side_analysis';

export type Classification = 'Normal' | 'Kyphosis' | 'Lordosis' | 'Swayback';

export interface Detection {
  class: string;
  classification: Classification;
  subCategory: string;
  analysisType: AnalysisType;
  confidence: number;
  boundingBox: [number, number, number, number];
  keypoints: Keypoint[];
  width: number;
  height: number;
  center: [number, number];
  area: number;
}

export interface BackFrontAnalysisResult {
  type: 'back_front_analysis';
  ratioMmPerPx: number;
  shoulderImbalanceMm: number;
  hipImbalanceMm: number;
  spineDeviationMm: number;
  score: number;
}

export interface SideAnalysisResult {
  type: 'side_analysis';
  ratioMmPerPx: number;
  headShiftMm: number;
  headTiltDegrees: number;
  score: number;
}

export type AnalysisResult = BackFrontAnalysisResult | SideAnalysisResult;

export interface Assessment {
  id: string;
  name: string;
  heightMm: number;
  createdAt: string;
}

export interface AnalysisResultDB {
  id: string;
  assessmentId: string;
  imageBeforeUrl: string | null;
  imageAfterUrl: string | null;
  analysisType: AnalysisType;
  classification: Classification;
  subCategory: string | null;
  confidence: number;
  ratioMmPerPx: number;
  shoulderImbalanceMm: number | null;
  hipImbalanceMm: number | null;
  spineDeviationMm: number | null;
  headShiftMm: number | null;
  headTiltDegrees: number | null;
  score: number;
  keypoints: Keypoint[];
  boundingBox: [number, number, number, number];
  createdAt: string;
}

export interface ClassificationSummary {
  classification: Classification;
  count: number;
  percentage: number;
}

export interface RecommendationLevel {
  level: 'critical' | 'warning' | 'good';
  message: string;
}

export interface AppState {
  currentDashboard: 1 | 2 | 3 | 4;
  userName: string;
  height: number;
  uploadedImages: File[];
  yoloModel: any | null;
  confidenceThreshold: number;
  detections: Detection[];
  analysisResults: AnalysisResult[];
  assessmentId: string | null;
  isAnalyzing: boolean;
  error: string | null;

  setCurrentDashboard: (dashboard: 1 | 2 | 3 | 4) => void;
  setUserName: (name: string) => void;
  setHeight: (height: number) => void;
  setUploadedImages: (images: File[]) => void;
  addUploadedImage: (image: File) => void;
  setYoloModel: (model: any) => void;
  setConfidenceThreshold: (threshold: number) => void;
  setDetections: (detections: Detection[]) => void;
  setAnalysisResults: (results: AnalysisResult[]) => void;
  setAssessmentId: (id: string) => void;
  setIsAnalyzing: (isAnalyzing: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export interface TableRow {
  komponen: string;
  parameter: string;
  nilai: string;
  satuan: string;
  status: string;
  score: string;
}
