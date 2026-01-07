import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../common/Logo';
import Input from '../common/Input';
import Button from '../common/Button';
import { useAppStore } from '@/store/useAppStore';
import { validateName, validateHeight } from '@/utils/validation';
import { createAssessment } from '@/services/supabase/assessments';

export default function Dashboard1() {
  const navigate = useNavigate();
  const { setUserName, setHeight, setAssessmentId } = useAppStore();

  const [name, setName] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [errors, setErrors] = useState({ name: '', height: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nameValidation = validateName(name);
    const heightMm = parseFloat(heightCm) * 10;
    const heightValidation = validateHeight(heightMm);

    if (!nameValidation.valid || !heightValidation.valid) {
      setErrors({
        name: nameValidation.error || '',
        height: heightValidation.error || '',
      });
      return;
    }

    setLoading(true);

    const assessment = await createAssessment(name, heightMm);

    if (assessment) {
      setUserName(name);
      setHeight(heightMm);
      setAssessmentId(assessment.id);
      navigate('/setup');
    } else {
      alert('Gagal membuat assessment. Silakan coba lagi.');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        <div className="flex justify-center mb-12">
          <Logo variant="full" className="h-32 w-auto" />
        </div>

        <h1 className="text-5xl font-bold text-center mb-16 text-shadow">
          POSTURAL ASSESSMENT
        </h1>

        <form onSubmit={handleSubmit} className="card max-w-md mx-auto space-y-6">
          <Input
            label="Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama lengkap"
            error={errors.name}
          />

          <Input
            label="Height (cm)"
            type="number"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            placeholder="Masukkan tinggi badan (cm)"
            error={errors.height}
            step="0.1"
          />

          <Button type="submit" disabled={loading} className="w-full mt-8">
            {loading ? 'Loading...' : 'Mulai Assessment'}
          </Button>
        </form>
      </div>
    </div>
  );
}
