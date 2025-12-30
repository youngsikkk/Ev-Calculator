import type { ValidationError } from '../hooks/useValidation';

interface ErrorDisplayProps {
  errors: ValidationError[];
}

// 검증 에러 표시 컴포넌트
export function ErrorDisplay({ errors }: ErrorDisplayProps) {
  if (errors.length === 0) return null;

  return (
    <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-300 p-4 rounded-lg mb-6">
      <h4 className="font-semibold mb-2 flex items-center gap-2">
        ⚠️ 입력값을 확인해주세요
      </h4>
      <ul className="list-disc list-inside space-y-1 text-sm">
        {errors.map((error, index) => (
          <li key={index}>{error.message}</li>
        ))}
      </ul>
    </div>
  );
}
