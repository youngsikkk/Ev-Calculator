/**
 * 숫자를 천 단위 콤마가 포함된 문자열로 변환
 */
export function formatNumber(num: number): string {
  return num.toLocaleString('ko-KR');
}

/**
 * 만원 단위 숫자 포맷 (소수점 1자리까지)
 */
export function formatCurrency(num: number): string {
  return `${formatNumber(Math.round(num * 10) / 10)}만원`;
}
