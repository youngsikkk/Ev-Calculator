import { useState } from 'react';
import type { UserConditions } from '../../types/car';
import { NumberInput } from './NumberInput';
import { regions, subsidyByRegion } from '../../data/subsidy';
import { chargingRates, calculateAverageElectricityPrice } from '../../data/chargingRates';

interface MyConditionsProps {
  conditions: UserConditions;
  onChange: (conditions: UserConditions) => void;
  onSubsidyChange: (subsidy: number) => void;
}

// 내 조건 입력 패널
export function MyConditions({ conditions, onChange, onSubsidyChange }: MyConditionsProps) {
  const [isManualSubsidy, setIsManualSubsidy] = useState(false);
  const [manualSubsidy, setManualSubsidy] = useState(700);
  const [isManualElectricity, setIsManualElectricity] = useState(false);

  const updateField = <K extends keyof UserConditions>(
    field: K,
    value: UserConditions[K]
  ) => {
    onChange({ ...conditions, [field]: value });
  };

  // 지역 변경 핸들러
  const handleRegionChange = (region: string) => {
    if (region === 'manual') {
      setIsManualSubsidy(true);
      updateField('region', '');
      onSubsidyChange(manualSubsidy);
    } else {
      setIsManualSubsidy(false);
      updateField('region', region);
      if (region && subsidyByRegion[region]) {
        onSubsidyChange(subsidyByRegion[region].total);
      }
    }
  };

  // 직접 입력 보조금 변경 핸들러
  const handleManualSubsidyChange = (value: number) => {
    setManualSubsidy(value);
    onSubsidyChange(value);
  };

  // 충전 패턴 변경 핸들러
  const handleChargingRatioChange = (ratio: number) => {
    const avgPrice = calculateAverageElectricityPrice(ratio);
    onChange({
      ...conditions,
      homeChargingRatio: ratio,
      electricityPrice: avgPrice,
    });
  };

  // 전기료 직접 입력 핸들러
  const handleManualElectricityChange = (value: number) => {
    onChange({
      ...conditions,
      electricityPrice: value,
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-gray-100">
        📋 내 조건
      </h3>
      <div className="space-y-4">
        {/* 거주 지역 / 보조금 */}
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-600 dark:text-gray-400">거주 지역 (보조금)</label>
          <select
            value={isManualSubsidy ? 'manual' : conditions.region}
            onChange={(e) => handleRegionChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                       bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">선택하세요</option>
            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
            <option value="manual">직접 입력</option>
          </select>
          {!isManualSubsidy && conditions.region && subsidyByRegion[conditions.region] && (
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              국비: {subsidyByRegion[conditions.region].national}만원 +
              지방비: {subsidyByRegion[conditions.region].local}만원 =
              <span className="font-medium text-blue-600 dark:text-blue-400 ml-1">
                총 {subsidyByRegion[conditions.region].total}만원
              </span>
            </div>
          )}
          {isManualSubsidy && (
            <div className="mt-2">
              <NumberInput
                label="보조금 직접 입력"
                value={manualSubsidy}
                onChange={handleManualSubsidyChange}
                unit="만원"
                step={50}
                min={0}
              />
            </div>
          )}
        </div>

        {/* 보조금 안내 */}
        <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg p-2">
          <p className="text-xs text-blue-700 dark:text-blue-300">
            ℹ️ 보조금은 차종, 배터리 용량에 따라 다릅니다.
            <a
              href="https://ev.or.kr"
              target="_blank"
              rel="noopener noreferrer"
              className="underline ml-1 hover:text-blue-800 dark:hover:text-blue-200"
            >
              무공해차 통합누리집
            </a>
            에서 확인하세요.
          </p>
        </div>

        <NumberInput
          label="연간 주행거리"
          value={conditions.annualDistance}
          onChange={(v) => updateField('annualDistance', v)}
          unit="km"
          step={1000}
          min={0}
        />

        <NumberInput
          label="보유 예정 기간"
          value={conditions.holdingPeriod}
          onChange={(v) => updateField('holdingPeriod', v)}
          unit="년"
          step={1}
          min={1}
          max={20}
        />

        <NumberInput
          label="현재 유가"
          value={conditions.gasPrice}
          onChange={(v) => updateField('gasPrice', v)}
          unit="원/L"
          step={10}
          min={0}
        />

        {/* 전기료 입력 방식 선택 */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="text-sm text-gray-600 dark:text-gray-400">전기료</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIsManualElectricity(false)}
                className={`text-xs px-2 py-1 rounded transition-colors ${
                  !isManualElectricity
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}
              >
                충전 패턴
              </button>
              <button
                type="button"
                onClick={() => setIsManualElectricity(true)}
                className={`text-xs px-2 py-1 rounded transition-colors ${
                  isManualElectricity
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}
              >
                직접 입력
              </button>
            </div>
          </div>

          {!isManualElectricity ? (
            <>
              {/* 충전 패턴 슬라이더 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400 w-16">가정 충전</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="10"
                    value={conditions.homeChargingRatio}
                    onChange={(e) => handleChargingRatioChange(Number(e.target.value))}
                    className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer
                               accent-blue-500"
                  />
                  <span className="text-xs text-gray-700 dark:text-gray-300 w-10 text-right">
                    {conditions.homeChargingRatio}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>공용 급속: {100 - conditions.homeChargingRatio}%</span>
                </div>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 rounded px-2 py-1">
                가정: {chargingRates.home}원 / 공용 급속: {chargingRates.publicFast}원
                <span className="font-medium text-blue-600 dark:text-blue-400 ml-2">
                  → 평균 {conditions.electricityPrice}원/kWh
                </span>
              </div>
            </>
          ) : (
            /* 직접 입력 */
            <NumberInput
              label="전기료 직접 입력"
              value={conditions.electricityPrice}
              onChange={handleManualElectricityChange}
              unit="원/kWh"
              step={10}
              min={0}
            />
          )}
        </div>
      </div>
    </div>
  );
}
