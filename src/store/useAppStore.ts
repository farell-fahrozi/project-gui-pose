import { create } from 'zustand';
import type { AppState } from '@/types';

const initialState = {
  currentDashboard: 1 as const,
  userName: '',
  height: 0,
  uploadedImages: [],
  yoloModel: null,
  confidenceThreshold: 0.5,
  detections: [],
  analysisResults: [],
  assessmentId: null,
  isAnalyzing: false,
  error: null,
};

export const useAppStore = create<AppState>((set) => ({
  ...initialState,

  setCurrentDashboard: (dashboard) => set({ currentDashboard: dashboard }),

  setUserName: (name) => set({ userName: name }),

  setHeight: (height) => set({ height }),

  setUploadedImages: (images) => set({ uploadedImages: images }),

  addUploadedImage: (image) =>
    set((state) => ({ uploadedImages: [...state.uploadedImages, image] })),

  setYoloModel: (model) => set({ yoloModel: model }),

  setConfidenceThreshold: (threshold) => set({ confidenceThreshold: threshold }),

  setDetections: (detections) => set({ detections }),

  setAnalysisResults: (results) => set({ analysisResults: results }),

  setAssessmentId: (id) => set({ assessmentId: id }),

  setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),

  setError: (error) => set({ error }),

  reset: () => set(initialState),
}));
