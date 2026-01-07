/*
  # Initial Schema for Postural Assessment Application

  1. New Tables
    - `assessments`
      - `id` (uuid, primary key) - Unique identifier for each assessment
      - `name` (text, not null) - Name of the person being assessed
      - `height_mm` (integer, not null) - Height in millimeters
      - `created_at` (timestamptz, default now()) - Timestamp of assessment creation
    
    - `analysis_results`
      - `id` (uuid, primary key) - Unique identifier for each analysis result
      - `assessment_id` (uuid, foreign key) - References assessments table
      - `image_before_url` (text) - URL to original uploaded image
      - `image_after_url` (text) - URL to annotated analyzed image
      - `analysis_type` (text) - Type of analysis: 'back_front_analysis' or 'side_analysis'
      - `classification` (text) - Main classification: 'Normal', 'Kyphosis', 'Lordosis', 'Swayback'
      - `sub_category` (text) - Detailed sub-category (e.g., 'Kyphosis-Depan')
      - `confidence` (float) - YOLO detection confidence score (0-1)
      - `ratio_mm_per_px` (float) - Pixel to millimeter conversion ratio
      - `shoulder_imbalance_mm` (float, nullable) - Shoulder height difference in mm
      - `hip_imbalance_mm` (float, nullable) - Hip height difference in mm
      - `spine_deviation_mm` (float, nullable) - Spine centerline deviation in mm
      - `head_shift_mm` (float, nullable) - Head forward/backward shift in mm
      - `head_tilt_degrees` (float, nullable) - Head tilt angle in degrees
      - `score` (float) - Overall posture score (0-100)
      - `keypoints` (jsonb) - All detected keypoints with coordinates and confidence
      - `bounding_box` (jsonb) - Detection bounding box [x1, y1, x2, y2]
      - `created_at` (timestamptz, default now()) - Timestamp of analysis

  2. Storage
    - Create 'posture-images' bucket for storing uploaded and analyzed images

  3. Security
    - Enable RLS on all tables
    - Add policies for public access (no authentication required for MVP)
    - Allow public read/write access to storage bucket
*/

CREATE TABLE IF NOT EXISTS assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  height_mm integer NOT NULL CHECK (height_mm > 0 AND height_mm < 3000),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS analysis_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id uuid NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  image_before_url text,
  image_after_url text,
  analysis_type text NOT NULL CHECK (analysis_type IN ('back_front_analysis', 'side_analysis')),
  classification text NOT NULL CHECK (classification IN ('Normal', 'Kyphosis', 'Lordosis', 'Swayback')),
  sub_category text,
  confidence float NOT NULL CHECK (confidence >= 0 AND confidence <= 1),
  ratio_mm_per_px float NOT NULL CHECK (ratio_mm_per_px > 0),
  shoulder_imbalance_mm float,
  hip_imbalance_mm float,
  spine_deviation_mm float,
  head_shift_mm float,
  head_tilt_degrees float,
  score float NOT NULL CHECK (score >= 0 AND score <= 100),
  keypoints jsonb DEFAULT '[]'::jsonb,
  bounding_box jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_analysis_results_assessment_id ON analysis_results(assessment_id);
CREATE INDEX IF NOT EXISTS idx_analysis_results_created_at ON analysis_results(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_assessments_created_at ON assessments(created_at DESC);

ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE analysis_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to assessments"
  ON assessments
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert access to assessments"
  ON assessments
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public read access to analysis_results"
  ON analysis_results
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert access to analysis_results"
  ON analysis_results
  FOR INSERT
  TO public
  WITH CHECK (true);

INSERT INTO storage.buckets (id, name, public)
VALUES ('posture-images', 'posture-images', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Allow public read access to posture images"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'posture-images');

CREATE POLICY "Allow public upload access to posture images"
  ON storage.objects
  FOR INSERT
  TO public
  WITH CHECK (bucket_id = 'posture-images');
