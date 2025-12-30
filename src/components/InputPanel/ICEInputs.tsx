import { useState } from 'react';
import type { ICEInfo, CarPreset } from '../../types/car';
import { icePresets } from '../../data/presets';
import { NumberInput } from './NumberInput';

interface ICEInputsProps {
  iceInfo: ICEInfo;
  onChange: (iceInfo: ICEInfo) => void;
}

// 내연기관 정보 입력 패널
export function ICEInputs({ iceInfo, onChange }: ICEInputsProps) {
  const [selectedPreset, setSelectedPreset] = useState<CarPreset | null>(null);

  const updateField = <K extends keyof ICEInfo>(field: K, value: ICEInfo[K]) => {
    onChange({ ...iceInfo, [field]: value });
  };

  // 프리셋 선택 핸들러
  const handlePresetSelect = (preset: CarPreset) => {
    setSelectedPreset(preset);
    onChange({
      ...iceInfo,
      price: preset.price,
      efficiency: preset.efficiency,
      displacement: preset.displacement || iceInfo.displacement,
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-orange-200 dark:border-orange-800">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-orange-600 dark:text-orange-400">
        ⛽ 내연기관
      </h3>

      {/* 프리셋 선택 */}
      <div className="mb-4">
        <label className="text-sm text-gray-600 dark:text-gray-400 block mb-2">
          차종 선택 (선택사항)
        </label>
        <select
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                     bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                     focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          onChange={(e) => {
            const preset = icePresets.find((p) => p.name === e.target.value);
            if (preset) handlePresetSelect(preset);
          }}
          defaultValue=""
        >
          <option value="" disabled>
            프리셋 선택...
          </option>
          {icePresets.map((preset) => (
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
          value={iceInfo.price}
          onChange={(v) => updateField('price', v)}
          unit="만원"
          step={100}
          min={0}
        />
        <NumberInput
          label="연비"
          value={iceInfo.efficiency}
          onChange={(v) => updateField('efficiency', v)}
          unit="km/L"
          step={0.1}
          min={0.1}
        />
        <NumberInput
          label="배기량"
          value={iceInfo.displacement}
          onChange={(v) => updateField('displacement', v)}
          unit="cc"
          step={100}
          min={100}
        />
      </div>
    </div>
  );
}
