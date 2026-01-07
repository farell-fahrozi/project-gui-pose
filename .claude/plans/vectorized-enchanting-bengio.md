# Implementation Plan: Postural Assessment GUI Application

## Overview
Build a comprehensive web-based postural assessment application with 4 dashboards, YOLO pose detection, detailed analysis, and reporting capabilities. The application will analyze posture imbalances and provide clinical recommendations.

## Technology Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS (black background, blue accents matching Kuro branding)
- **Routing**: React Router v6
- **State Management**: Zustand
- **Database**: Supabase (PostgreSQL + Storage)
- **YOLO Inference**: ONNX Runtime Web (client-side, supports .onnx models)
- **Visualization**: Canvas API for image annotation
- **Charts**: Recharts for analysis graphs
- **CSV Export**: Papa Parse
- **Image Processing**: Browser Canvas API

## Database Schema (Supabase)

### Tables

**assessments**
- id (uuid, primary key)
- name (text, not null)
- height_mm (integer, not null) - height in millimeters
- created_at (timestamptz, default now())

**analysis_results**
- id (uuid, primary key)
- assessment_id (uuid, foreign key → assessments.id)
- image_before_url (text)
- image_after_url (text)
- analysis_type (text) - 'back_front_analysis' or 'side_analysis'
- classification (text) - 'Normal', 'Kyphosis', 'Lordosis', 'Swayback'
- sub_category (text) - e.g., 'Kyphosis-Depan'
- confidence (float)
- ratio_mm_per_px (float)
- shoulder_imbalance_mm (float, nullable)
- hip_imbalance_mm (float, nullable)
- spine_deviation_mm (float, nullable)
- head_shift_mm (float, nullable)
- head_tilt_degrees (float, nullable)
- score (float) - 0-100
- keypoints (jsonb) - store all detected keypoints with confidence
- bounding_box (jsonb) - [x1, y1, x2, y2]
- created_at (timestamptz, default now())

## Project Structure

```
project-gui-pose/
├── public/
│   ├── assets/
│   │   ├── kuro_logo.png (exists)
│   │   └── kuro_rebranding_icon_full_clr_online.png (exists)
│   └── documents/
│       └── postural_program_breaking_meeting_05_januari-4-7.pdf (exists)
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Logo.tsx
│   │   │   ├── FileUpload.tsx
│   │   │   └── Slider.tsx
│   │   ├── dashboards/
│   │   │   ├── Dashboard1.tsx (Welcome/Input)
│   │   │   ├── Dashboard2.tsx (Upload/Setup)
│   │   │   ├── Dashboard3.tsx (Visualization)
│   │   │   └── Dashboard4.tsx (Results)
│   │   ├── analysis/
│   │   │   ├── ImageComparison.tsx (before/after view)
│   │   │   ├── AnnotatedImage.tsx (keypoints + bounding boxes)
│   │   │   ├── ResultsTable.tsx
│   │   │   └── ClassificationSummary.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       └── Menu.tsx
│   ├── services/
│   │   ├── yolo/
│   │   │   ├── modelLoader.ts (load ONNX model)
│   │   │   ├── inference.ts (run YOLO inference)
│   │   │   └── postprocessing.ts (parse YOLO output)
│   │   ├── analysis/
│   │   │   ├── backFrontAnalysis.ts (shoulder, hip, spine)
│   │   │   ├── sideAnalysis.ts (head shift, head tilt)
│   │   │   ├── classification.ts (map to Kyphosis/Lordosis/etc)
│   │   │   └── headAlignment.ts (auto-debug/correction)
│   │   ├── supabase/
│   │   │   ├── client.ts (Supabase client setup)
│   │   │   ├── storage.ts (upload/download images)
│   │   │   ├── assessments.ts (CRUD for assessments)
│   │   │   └── results.ts (CRUD for analysis results)
│   │   └── export/
│   │       └── csvExport.ts (export results to CSV)
│   ├── utils/
│   │   ├── imageProcessing.ts (resize, convert, draw annotations)
│   │   ├── validation.ts (validate inputs, keypoints)
│   │   └── calculations.ts (geometric calculations)
│   ├── types/
│   │   └── index.ts (all TypeScript interfaces)
│   ├── store/
│   │   └── useAppStore.ts (Zustand global state)
│   ├── App.tsx (router setup)
│   ├── main.tsx (entry point)
│   └── index.css (Tailwind imports + custom styles)
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── .env (exists)
```

## Key TypeScript Interfaces

```typescript
// Keypoint detection
interface Keypoint {
  name: string;
  x: number;
  y: number;
  confidence: number;
}

// YOLO detection result
interface Detection {
  class: string; // e.g., "Kyphosis-Depan"
  classification: string; // "Kyphosis"
  subCategory: string;
  analysisType: 'back_front_analysis' | 'side_analysis';
  confidence: number;
  boundingBox: [number, number, number, number]; // [x1, y1, x2, y2]
  keypoints: Keypoint[];
}

// Analysis results
interface BackFrontAnalysisResult {
  type: 'back_front_analysis';
  ratioMmPerPx: number;
  shoulderImbalanceMm: number;
  hipImbalanceMm: number;
  spineDeviationMm: number;
  score: number;
}

interface SideAnalysisResult {
  type: 'side_analysis';
  ratioMmPerPx: number;
  headShiftMm: number;
  headTiltDegrees: number;
  score: number;
}

// Application state
interface AppState {
  currentDashboard: 1 | 2 | 3 | 4;
  userName: string;
  height: number; // in mm
  uploadedImages: File[];
  yoloModel: any; // ONNX model
  confidenceThreshold: number;
  detections: Detection[];
  analysisResults: (BackFrontAnalysisResult | SideAnalysisResult)[];
  assessmentId: string;
}
```

## Implementation Steps

### Phase 1: Project Setup
**Files**: package.json, vite.config.ts, tailwind.config.js, tsconfig.json

1. Initialize Vite + React + TypeScript project
2. Install dependencies:
   - react, react-dom, react-router-dom
   - @supabase/supabase-js
   - tailwindcss, postcss, autoprefixer
   - zustand (state management)
   - onnxruntime-web (YOLO inference)
   - recharts (charts)
   - papaparse (CSV export)
   - @types/* for TypeScript
3. Configure Tailwind with custom black/blue theme
4. Setup Vite config for optimal builds

### Phase 2: Database Setup
**Files**: supabase/migrations/001_initial_schema.sql

1. Create Supabase migration file for tables (assessments, analysis_results)
2. Enable Row Level Security (RLS) with policies for public access (no auth required)
3. Setup Supabase Storage bucket for images

### Phase 3: Core Infrastructure
**Files**: src/types/index.ts, src/store/useAppStore.ts, src/services/supabase/*

1. Define all TypeScript interfaces in `src/types/index.ts`
2. Create Supabase client in `src/services/supabase/client.ts`
3. Implement database queries (assessments.ts, results.ts)
4. Implement storage functions (storage.ts)
5. Setup Zustand store (useAppStore.ts) with all state

### Phase 4: Common Components
**Files**: src/components/common/*

1. Logo.tsx - Display Kuro logo
2. Button.tsx - Reusable button with hover effects
3. Input.tsx - Text/number input with validation
4. FileUpload.tsx - Drag-and-drop file upload
5. Slider.tsx - Confidence threshold slider

### Phase 5: Dashboard 1 - Welcome/Input
**Files**: src/components/dashboards/Dashboard1.tsx

1. Full-screen layout with Kuro logo
2. "POSTURAL ASSESSMENT" title
3. Name input field
4. Height input field (in mm or cm with conversion)
5. "Mulai" (Start) button
6. Navigate to Dashboard 2 on submit
7. Save to Supabase assessments table

### Phase 6: Dashboard 2 - Upload/Setup
**Files**: src/components/dashboards/Dashboard2.tsx, src/components/layout/*

1. Header with Kuro icon + "POSTURAL ASSESSMENT" title
2. File upload area for images
3. Menu with 4 options:
   - Analisis single images
   - Analisis batch images
   - System info (show app version, model info)
   - Keluar (exit, go back to Dashboard 1)
4. Upload YOLO model (.onnx file)
5. Confidence threshold slider (0-1, default 0.5)
6. "Analyze Images" button
7. Show loading state during analysis
8. Navigate to Dashboard 3 after analysis

### Phase 7: YOLO Integration
**Files**: src/services/yolo/*

1. **modelLoader.ts**: Load ONNX model file
   - Use onnxruntime-web to load model
   - Validate model format
   - Cache loaded model in memory
2. **inference.ts**: Run inference on images
   - Preprocess image (resize, normalize)
   - Run model.run() with input tensor
   - Return raw output tensors
3. **postprocessing.ts**: Parse YOLO output
   - Extract bounding boxes
   - Extract keypoints (17 points for pose)
   - Apply confidence threshold
   - Apply Non-Maximum Suppression (NMS)
   - Return Detection objects

### Phase 8: Analysis Algorithms
**Files**: src/services/analysis/*

1. **backFrontAnalysis.ts**:
   - Calculate pixel-to-mm ratio using height
   - Measure shoulder imbalance (left vs right shoulder y-coordinates)
   - Measure hip imbalance (left vs right hip y-coordinates)
   - Measure spine deviation (centerline deviation)
   - Calculate score (0-100, based on thresholds)

2. **sideAnalysis.ts**:
   - Calculate pixel-to-mm ratio
   - Measure head shift (horizontal distance from plumb line)
   - Measure head tilt (angle from vertical)
   - Calculate score (0-100)

3. **headAlignment.ts**:
   - Auto-correct head position based on ears/nose
   - Validate keypoint quality
   - Adjust measurements for realistic values

4. **classification.ts**:
   - Map YOLO class names to classifications:
     - Normal-* → Normal
     - Kyphosis-* → Kyphosis
     - Lordosis-* → Lordosis
     - Swayback-* → Swayback
   - Generate summary statistics
   - Generate recommendations based on severity

### Phase 9: Dashboard 3 - Visualization
**Files**: src/components/dashboards/Dashboard3.tsx, src/components/analysis/ImageComparison.tsx

1. Side-by-side image comparison (before/after)
2. Draw bounding boxes on detected poses
3. Overlay imbalance values on images
4. Show detection confidence
5. "Lihat Hasil" (View Results) button → Dashboard 4

### Phase 10: Dashboard 4 - Results
**Files**: src/components/dashboards/Dashboard4.tsx, src/components/analysis/*, src/services/export/csvExport.ts

1. **AnnotatedImage.tsx**:
   - Display image with keypoints drawn
   - Color-code keypoints by confidence
   - Draw skeleton connections

2. **ResultsTable.tsx**:
   - Table: "TABEL HASIL ANALISIS IMBALANCE POSTURAL"
   - Columns: Komponen, Parameter, Nilai, Satuan, Status, Score
   - Populate with analysis results
   - "Export CSV" button

3. **ClassificationSummary.tsx**:
   - "HASIL KLASIFIKASI POSTURAL" section
   - Show counts with emoji
   - "REKOMENDASI BERDASARKAN ANALISIS"
   - Display recommendations based on score

4. **csvExport.ts**:
   - Format analysis data as CSV
   - Include all measurements
   - Trigger browser download

### Phase 11: Routing & Navigation
**Files**: src/App.tsx, src/main.tsx, src/index.css, index.html

1. Setup React Router with routes
2. Implement navigation guards
3. Add back button functionality
4. Wire up all components

### Phase 12: Styling & Polish
Apply black background (#0a0a0a), blue accents (#00a8e8), smooth transitions, loading states, error handling

## Critical Files to Create (in order)

1. package.json
2. vite.config.ts, tsconfig.json
3. tailwind.config.js, postcss.config.js
4. index.html
5. supabase/migrations/001_initial_schema.sql
6. src/types/index.ts
7. src/services/supabase/client.ts
8. src/store/useAppStore.ts
9. src/components/common/* (Button, Input, Logo, FileUpload, Slider)
10. src/components/layout/* (Header, Menu)
11. src/services/yolo/* (modelLoader, inference, postprocessing)
12. src/services/analysis/* (backFrontAnalysis, sideAnalysis, classification, headAlignment)
13. src/utils/* (imageProcessing, calculations, validation)
14. src/services/supabase/* (assessments, results, storage)
15. src/services/export/csvExport.ts
16. src/components/dashboards/Dashboard1.tsx
17. src/components/dashboards/Dashboard2.tsx
18. src/components/analysis/* (ImageComparison, AnnotatedImage, ResultsTable, ClassificationSummary)
19. src/components/dashboards/Dashboard3.tsx
20. src/components/dashboards/Dashboard4.tsx
21. src/App.tsx
22. src/main.tsx
23. src/index.css

## Expected Outcomes

- Fully functional 4-dashboard postural assessment application
- YOLO pose detection with custom model support
- Detailed analysis with realistic imbalance measurements
- Professional UI matching Kuro branding
- Data persistence in Supabase
- CSV export functionality
- Ready for deployment and future enhancements
