interface NumberInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit: string;
  step?: number;
  min?: number;
  max?: number;
  error?: boolean;
}

// 숫자 입력 공통 컴포넌트
export function NumberInput({
  label,
  value,
  onChange,
  unit,
  step = 1,
  min = 0,
  max,
  error = false,
}: NumberInputProps) {
  // 입력값 변경 핸들러 - 음수 방지
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    // min 값보다 작으면 min 값 사용 (음수 방지)
    if (min !== undefined && newValue < min) {
      onChange(min);
    } else if (max !== undefined && newValue > max) {
      onChange(max);
    } else {
      onChange(newValue);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-gray-600 dark:text-gray-400">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={value}
          onChange={handleChange}
          step={step}
          min={min}
          max={max}
          className={`w-full px-3 py-2 border rounded-lg
                     bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                     focus:ring-2 focus:border-transparent transition-colors
                     ${error
                       ? 'border-red-400 dark:border-red-500 focus:ring-red-500'
                       : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
                     }`}
        />
        <span className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
          {unit}
        </span>
      </div>
    </div>
  );
}
