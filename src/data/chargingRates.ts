// 충전 요금 데이터 (원/kWh)
export const chargingRates = {
  home: 150,        // 가정용 평균
  publicSlow: 250,  // 공용 완속
  publicFast: 350,  // 공용 급속
};

// 충전 패턴에 따른 평균 전기료 계산
export function calculateAverageElectricityPrice(homeRatio: number): number {
  // homeRatio: 0~100 (가정 충전 비율 %)
  // 나머지는 공용 급속으로 가정
  const homeRate = (homeRatio / 100) * chargingRates.home;
  const publicRate = ((100 - homeRatio) / 100) * chargingRates.publicFast;
  return Math.round(homeRate + publicRate);
}
