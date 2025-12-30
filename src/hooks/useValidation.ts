import { useMemo } from 'react';
import type { UserConditions, EVInfo, ICEInfo } from '../types/car';

export interface ValidationError {
  field: string;
  message: string;
}

/**
 * 입력값 검증 훅
 * 음수, 빈 값, 비정상적인 값을 검사
 */
export function useValidation(
  userConditions: UserConditions,
  evInfo: EVInfo,
  iceInfo: ICEInfo
): ValidationError[] {
  return useMemo(() => {
    const errors: ValidationError[] = [];

    // 내 조건 검증
    if (userConditions.annualDistance <= 0) {
      errors.push({ field: 'annualDistance', message: '연간 주행거리는 0보다 커야 합니다' });
    }
    if (userConditions.holdingPeriod <= 0) {
      errors.push({ field: 'holdingPeriod', message: '보유 기간은 1년 이상이어야 합니다' });
    }
    if (userConditions.gasPrice <= 0) {
      errors.push({ field: 'gasPrice', message: '유가를 입력해주세요' });
    }
    if (userConditions.electricityPrice <= 0) {
      errors.push({ field: 'electricityPrice', message: '전기료를 입력해주세요' });
    }

    // 전기차 검증
    if (evInfo.price <= 0) {
      errors.push({ field: 'evPrice', message: '전기차 가격을 입력해주세요' });
    }
    if (evInfo.efficiency <= 0 || evInfo.efficiency > 10) {
      errors.push({ field: 'evEfficiency', message: '전비는 1~10 km/kWh 범위로 입력해주세요' });
    }
    if (evInfo.subsidy < 0) {
      errors.push({ field: 'evSubsidy', message: '보조금은 0 이상이어야 합니다' });
    }
    if (evInfo.subsidy > evInfo.price) {
      errors.push({ field: 'evSubsidy', message: '보조금이 차량 가격보다 클 수 없습니다' });
    }

    // 내연기관 검증
    if (iceInfo.price <= 0) {
      errors.push({ field: 'icePrice', message: '내연기관 가격을 입력해주세요' });
    }
    if (iceInfo.efficiency <= 0 || iceInfo.efficiency > 30) {
      errors.push({ field: 'iceEfficiency', message: '연비는 1~30 km/L 범위로 입력해주세요' });
    }
    if (iceInfo.displacement <= 0) {
      errors.push({ field: 'iceDisplacement', message: '배기량을 입력해주세요' });
    }

    return errors;
  }, [userConditions, evInfo, iceInfo]);
}
