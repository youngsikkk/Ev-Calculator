import { useState } from 'react';
import type { EVInfo, CarPreset } from '../../types/car';
import { evPresets } from '../../data/presets';
import { NumberInput } from './NumberInput';

interface EVInputsProps {
  evInfo: EVInfo;
  onChange: (evInfo: EVInfo) => void;
}

// 전기차 정보 입력 패널
export function EVInputs({ evInfo, onChange }: EVInputsProps) {
  const [selectedPreset, setSelectedPreset] = useState<CarPreset | null>(null);

  const updateField = <K extends keyof EVInfo>(field: K, value: EVInfo[K]) => {
    onChange({ ...evInfo, [field]: value });
  };

  // 프리셋 선택 핸들러
  const handlePresetSelect = (preset: CarPreset) => {
    setSelectedPreset(preset);
    onChange({
      ...evInfo,
      price: preset.price,
      efficiency: preset.efficiency,
      batteryCapacity: preset.batteryCapacity || evInfo.batteryCapacity,
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-blue-200 dark:border-blue-800">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-blue-600 dark:text-blue-400">
        🔋 전기차
      </h3>

      {/* 프리셋 선택 */}
      <div className="mb-4">
        <label className="text-sm text-gray-600 dark:text-gray-400 block mb-2">
          차종 선택 (선택사항)
        </label>
        <select
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                     bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          onChange={(e) => {
            const preset = evPresets.find((p) => p.name === e.target.value);
            if (preset) handlePresetSelect(preset);
          }}
          defaultValue=""
        >
          <option value="" disabled>
            프리셋 선택...
          </option>
          {evPresets.map((preset) => (
            <option key={preset.name} value={preset.name}>
              {preset.name}
            </option>
          ))}
        </select>
      </div>

      {/* 프리셋 안내 문구 - 선택된 프리셋에 따라 동적 URL */}
      <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded-lg p-2 mb-3">
        <p className="text-xs text-yellow-700 dark:text-yellow-300">
          ⚠️ 프리셋 가격은 2024년 기준 참고용입니다.{' '}
          {selectedPreset ? (
            <a
              href={selectedPreset.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-yellow-800 dark:hover:text-yellow-200"
            >
              {selectedPreset.brand} 공식 홈페이지
            </a>
          ) : (
            '프리셋 선택 시 공식 홈페이지 링크가 표시됩니다.'
          )}
        </p>
      </div>

      <div className="space-y-4">
        <NumberInput
          label="차량 가격"
          value={evInfo.price}
          onChange={(v) => updateField('price', v)}
          unit="만원"
          step={100}
          min={0}
        />
        <NumberInput
          label="보조금 (국비+지방비)"
          value={evInfo.subsidy}
          onChange={(v) => updateField('subsidy', v)}
          unit="만원"
          step={50}
          min={0}
        />
        <NumberInput
          label="전비"
          value={evInfo.efficiency}
          onChange={(v) => updateField('efficiency', v)}
          unit="km/kWh"
          step={0.1}
          min={0.1}
        />
        <NumberInput
          label="배터리 용량"
          value={evInfo.batteryCapacity}
          onChange={(v) => updateField('batteryCapacity', v)}
          unit="kWh"
          step={1}
          min={1}
        />
      </div>
    </div>
  );
}
