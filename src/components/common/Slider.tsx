interface SliderProps {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

export default function Slider({
  label,
  value,
  onChange,
  min = 0,
  max = 1,
  step = 0.01,
}: SliderProps) {
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between mb-2">
          <label className="block text-sm font-medium text-gray-300">{label}</label>
          <span className="text-kuro-blue font-semibold">{value.toFixed(2)}</span>
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-kuro-blue"
      />
    </div>
  );
}
