import { useRef } from 'react';

interface FileUploadProps {
  onFileSelect: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  label?: string;
}

export default function FileUpload({
  onFileSelect,
  accept = 'image/*',
  multiple = false,
  label = 'Upload Image',
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFileSelect(files);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
      />
      <button
        type="button"
        onClick={handleClick}
        className="w-full bg-gray-800 hover:bg-gray-700 border-2 border-dashed border-gray-600 hover:border-kuro-blue rounded-lg py-12 px-6 transition-all duration-200"
      >
        <div className="flex flex-col items-center">
          <svg
            className="w-16 h-16 text-kuro-blue mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          <p className="text-white font-medium text-lg">{label}</p>
          <p className="text-gray-400 text-sm mt-2">Click to browse or drag and drop</p>
        </div>
      </button>
    </div>
  );
}
