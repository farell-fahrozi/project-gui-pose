import { supabase } from './client';
import type { Assessment } from '@/types';

export async function createAssessment(name: string, heightMm: number): Promise<Assessment | null> {
  const { data, error } = await supabase
    .from('assessments')
    .insert({
      name,
      height_mm: heightMm,
    })
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error creating assessment:', error);
    return null;
  }

  if (!data) return null;

  return {
    id: data.id,
    name: data.name,
    heightMm: data.height_mm,
    createdAt: data.created_at,
  };
}

export async function getAssessment(id: string): Promise<Assessment | null> {
  const { data, error } = await supabase
    .from('assessments')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error || !data) {
    console.error('Error fetching assessment:', error);
    return null;
  }

  return {
    id: data.id,
    name: data.name,
    heightMm: data.height_mm,
    createdAt: data.created_at,
  };
}
