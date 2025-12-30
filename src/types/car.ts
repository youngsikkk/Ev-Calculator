// 사용자 입력 조건 타입
export interface UserConditions {
  annualDistance: number;      // 연간 주행거리 (km)
  holdingPeriod: number;       // 보유 예정 기간 (년)
  gasPrice: number;            // 현재 유가 (원/L)
  electricityPrice: number;    // 전기료 (원/kWh)
  region: string;              // 거주 지역 (보조금용)
  homeChargingRatio: number;   // 가정 충전 비율 (0~100%)
}

// 전기차 정보 타입
export interface EVInfo {
  price: number;             // 차량 가격 (만원)
  subsidy: number;           // 보조금 (만원)
  efficiency: number;        // 전비 (km/kWh)
  batteryCapacity: number;   // 배터리 용량 (kWh)
}

// 내연기관 정보 타입
export interface ICEInfo {
  price: number;             // 차량 가격 (만원)
  efficiency: number;        // 연비 (km/L)
  displacement: number;      // 배기량 (cc)
}

// 연간 비용 상세 타입
export interface YearlyCostBreakdown {
  fuelCost: number;          // 연료비 (만원)
  tax: number;               // 세금 (만원)
}

// 계산 결과 타입
export interface CalculationResult {
  ev: {
    initialCost: number;           // 초기 비용 (만원)
    yearlyBreakdown: YearlyCostBreakdown;  // 연간 비용 상세
    totalCostByYear: number[];     // 연도별 누적 비용 (만원)
  };
  ice: {
    initialCost: number;           // 초기 비용 (만원)
    yearlyBreakdown: YearlyCostBreakdown;  // 연간 비용 상세
    totalCostByYear: number[];     // 연도별 누적 비용 (만원)
  };
  breakEvenYear: number | null;    // 손익분기점 (년), 없으면 null
  savingsAtEnd: number;            // 보유 기간 종료 시 절감액 (만원, 양수면 EV 이득)
}

// 차량 프리셋 타입
export interface CarPreset {
  name: string;
  price: number;
  efficiency: number;
  brand: string;           // 브랜드명
  url: string;             // 공식 홈페이지 URL
  // EV용
  batteryCapacity?: number;
  // ICE용
  displacement?: number;
}
