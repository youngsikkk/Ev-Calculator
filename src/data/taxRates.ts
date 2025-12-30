// 자동차세 계산 함수
// 배기량 기준:
// - 1600cc 이하: cc당 80원
// - 1600cc 초과: 1600cc까지는 cc당 80원, 초과분은 cc당 200원

export function calculateICETax(displacement: number): number {
  if (displacement <= 1600) {
    // 1600cc 이하: cc당 80원
    return (displacement * 80) / 10000; // 만원 단위로 반환
  } else {
    // 1600cc 초과: 1600cc까지 80원 + 초과분 200원
    const baseTax = 1600 * 80;
    const extraTax = (displacement - 1600) * 200;
    return (baseTax + extraTax) / 10000; // 만원 단위로 반환
  }
}

// 전기차 자동차세 (고정)
export const EV_TAX_PER_YEAR = 13; // 만원 (연 13만원)

// 취등록세율
export const REGISTRATION_TAX_RATE = {
  ev: 0.04,    // 전기차: 4%
  ice: 0.07,   // 내연기관: 7%
};
