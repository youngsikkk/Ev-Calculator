import { useMemo } from 'react';
import type { UserConditions, EVInfo, ICEInfo, CalculationResult } from '../types/car';
import { calculateICETax, EV_TAX_PER_YEAR, REGISTRATION_TAX_RATE } from '../data/taxRates';

/**
 * 전기차 vs 내연기관 총비용(TCO) 계산 훅
 *
 * 계산 공식:
 * - 초기비용 = 차량가격 - 보조금(EV만) + 취등록세
 * - 연간 연료비 = 주행거리 / 연비(or 전비) * 유가(or 전기료)
 * - 연간 세금 = EV 고정 13만원, ICE 배기량 기준
 * - 누적비용 = 초기비용 + (연료비 + 세금) * 년수
 */
export function useCalculation(
  userConditions: UserConditions,
  evInfo: EVInfo,
  iceInfo: ICEInfo
): CalculationResult {
  return useMemo(() => {
    const { annualDistance, holdingPeriod, gasPrice, electricityPrice } = userConditions;

    // === 전기차 계산 ===

    // 취등록세: 차량가의 4%
    const evRegistrationTax = evInfo.price * REGISTRATION_TAX_RATE.ev;

    // 초기비용 = 차량가격 - 보조금 + 취등록세
    const evInitialCost = evInfo.price - evInfo.subsidy + evRegistrationTax;

    // 연간 연료비 = 주행거리(km) / 전비(km/kWh) * 전기료(원/kWh) / 10000 (만원 변환)
    const evFuelCostPerYear = (annualDistance / evInfo.efficiency) * electricityPrice / 10000;

    // 연간 세금: 고정 13만원
    const evTaxPerYear = EV_TAX_PER_YEAR;

    // === 내연기관 계산 ===

    // 취등록세: 차량가의 7%
    const iceRegistrationTax = iceInfo.price * REGISTRATION_TAX_RATE.ice;

    // 초기비용 = 차량가격 + 취등록세
    const iceInitialCost = iceInfo.price + iceRegistrationTax;

    // 연간 연료비 = 주행거리(km) / 연비(km/L) * 유가(원/L) / 10000 (만원 변환)
    const iceFuelCostPerYear = (annualDistance / iceInfo.efficiency) * gasPrice / 10000;

    // 연간 세금: 배기량 기준 계산
    const iceTaxPerYear = calculateICETax(iceInfo.displacement);

    // === 연도별 누적 비용 계산 (최대 30년, 차트용) ===
    const maxYears = Math.max(holdingPeriod, 10, 30);
    const evTotalCostByYear: number[] = [];
    const iceTotalCostByYear: number[] = [];

    for (let year = 1; year <= maxYears; year++) {
      // 누적비용 = 초기비용 + (연료비 + 세금) * 년수
      evTotalCostByYear.push(
        Math.round((evInitialCost + (evFuelCostPerYear + evTaxPerYear) * year) * 10) / 10
      );
      iceTotalCostByYear.push(
        Math.round((iceInitialCost + (iceFuelCostPerYear + iceTaxPerYear) * year) * 10) / 10
      );
    }

    // === 손익분기점 계산 ===
    // EV 누적비용 < ICE 누적비용이 되는 첫 해를 찾음
    let breakEvenYear: number | null = null;

    // 초기비용 차이와 연간 비용 차이로 손익분기점 계산
    const initialDiff = evInitialCost - iceInitialCost; // EV가 더 비싸면 양수
    const yearlySavings = (iceFuelCostPerYear + iceTaxPerYear) - (evFuelCostPerYear + evTaxPerYear); // EV가 절약하면 양수

    if (yearlySavings > 0 && initialDiff > 0) {
      // EV 초기비용이 높고, 연간 비용이 낮은 경우 -> 손익분기점 존재
      breakEvenYear = Math.round((initialDiff / yearlySavings) * 10) / 10;
    } else if (initialDiff <= 0) {
      // EV 초기비용이 같거나 낮으면 즉시 이득 (0년)
      breakEvenYear = 0;
    }
    // yearlySavings <= 0이고 initialDiff > 0이면 손익분기점 없음 (null 유지)

    // === 보유 기간 종료 시 절감액 ===
    // 양수면 EV가 이득, 음수면 ICE가 이득
    const evTotalAtEnd = evTotalCostByYear[holdingPeriod - 1] || 0;
    const iceTotalAtEnd = iceTotalCostByYear[holdingPeriod - 1] || 0;
    const savingsAtEnd = Math.round((iceTotalAtEnd - evTotalAtEnd) * 10) / 10;

    return {
      ev: {
        initialCost: Math.round(evInitialCost * 10) / 10,
        yearlyBreakdown: {
          fuelCost: Math.round(evFuelCostPerYear * 10) / 10,
          tax: evTaxPerYear,
        },
        totalCostByYear: evTotalCostByYear,
      },
      ice: {
        initialCost: Math.round(iceInitialCost * 10) / 10,
        yearlyBreakdown: {
          fuelCost: Math.round(iceFuelCostPerYear * 10) / 10,
          tax: Math.round(iceTaxPerYear * 10) / 10,
        },
        totalCostByYear: iceTotalCostByYear,
      },
      breakEvenYear,
      savingsAtEnd,
    };
  }, [userConditions, evInfo, iceInfo]);
}
