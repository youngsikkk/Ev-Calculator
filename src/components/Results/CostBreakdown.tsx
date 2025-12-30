import type { CalculationResult } from '../../types/car';

interface CostBreakdownProps {
  result: CalculationResult;
  holdingPeriod: number;
}

// 비용 상세 분석 카드
export function CostBreakdown({ result, holdingPeriod }: CostBreakdownProps) {
  // 보유 기간 동안의 총 비용
  const evTotal = result.ev.totalCostByYear[holdingPeriod - 1] || 0;
  const iceTotal = result.ice.totalCostByYear[holdingPeriod - 1] || 0;

  // 보유 기간 동안의 총 연료비, 세금
  const evTotalFuel = result.ev.yearlyBreakdown.fuelCost * holdingPeriod;
  const evTotalTax = result.ev.yearlyBreakdown.tax * holdingPeriod;
  const iceTotalFuel = result.ice.yearlyBreakdown.fuelCost * holdingPeriod;
  const iceTotalTax = result.ice.yearlyBreakdown.tax * holdingPeriod;

  // 더 저렴한 쪽 확인
  const isEVCheaper = evTotal < iceTotal;
  const isICECheaper = iceTotal < evTotal;

  // 비용 차이 계산
  const fuelDiff = iceTotalFuel - evTotalFuel;
  const taxDiff = iceTotalTax - evTotalTax;
  const initialDiff = result.ice.initialCost - result.ev.initialCost;

  return (
    <div className="space-y-6">
      {/* 비용 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 전기차 카드 */}
        <div className={`bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl p-5 border-2 transition-all
                        ${isEVCheaper
                          ? 'border-blue-500 dark:border-blue-400 ring-2 ring-blue-500/20'
                          : 'border-blue-200 dark:border-blue-700'}`}>
          <h4 className="text-lg font-bold text-blue-700 dark:text-blue-300 mb-4 flex items-center gap-2">
            🔋 전기차
            {isEVCheaper && (
              <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full">
                더 저렴
              </span>
            )}
          </h4>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">초기비용</span>
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {result.ev.initialCost.toLocaleString()}만원
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">
                연료비 ({holdingPeriod}년)
              </span>
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {Math.round(evTotalFuel).toLocaleString()}만원
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">
                세금 ({holdingPeriod}년)
              </span>
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {Math.round(evTotalTax).toLocaleString()}만원
              </span>
            </div>
            <hr className="border-blue-200 dark:border-blue-600" />
            <div className="flex justify-between text-lg font-bold">
              <span className="text-blue-700 dark:text-blue-300">{holdingPeriod}년 총비용</span>
              <span className="text-blue-700 dark:text-blue-300">
                {Math.round(evTotal).toLocaleString()}만원
              </span>
            </div>
          </div>
        </div>

        {/* 내연기관 카드 */}
        <div className={`bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30 rounded-xl p-5 border-2 transition-all
                        ${isICECheaper
                          ? 'border-orange-500 dark:border-orange-400 ring-2 ring-orange-500/20'
                          : 'border-orange-200 dark:border-orange-700'}`}>
          <h4 className="text-lg font-bold text-orange-700 dark:text-orange-300 mb-4 flex items-center gap-2">
            ⛽ 내연기관
            {isICECheaper && (
              <span className="text-xs bg-orange-500 text-white px-2 py-0.5 rounded-full">
                더 저렴
              </span>
            )}
          </h4>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">초기비용</span>
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {result.ice.initialCost.toLocaleString()}만원
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">
                연료비 ({holdingPeriod}년)
              </span>
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {Math.round(iceTotalFuel).toLocaleString()}만원
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">
                세금 ({holdingPeriod}년)
              </span>
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {Math.round(iceTotalTax).toLocaleString()}만원
              </span>
            </div>
            <hr className="border-orange-200 dark:border-orange-600" />
            <div className="flex justify-between text-lg font-bold">
              <span className="text-orange-700 dark:text-orange-300">{holdingPeriod}년 총비용</span>
              <span className="text-orange-700 dark:text-orange-300">
                {Math.round(iceTotal).toLocaleString()}만원
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 연간 비용 비교 테이블 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-200 dark:border-gray-700">
        <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          📋 항목별 비용 비교
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-2 text-gray-600 dark:text-gray-400">항목</th>
                <th className="text-right py-2 text-blue-600 dark:text-blue-400">전기차</th>
                <th className="text-right py-2 text-orange-600 dark:text-orange-400">내연기관</th>
                <th className="text-right py-2 text-gray-600 dark:text-gray-400">차이</th>
              </tr>
            </thead>
            <tbody className="text-gray-900 dark:text-gray-100">
              <tr className="border-b border-gray-100 dark:border-gray-700/50">
                <td className="py-2">초기비용</td>
                <td className="text-right">{result.ev.initialCost.toLocaleString()}만원</td>
                <td className="text-right">{result.ice.initialCost.toLocaleString()}만원</td>
                <td className={`text-right font-medium ${initialDiff > 0 ? 'text-green-600 dark:text-green-400' : initialDiff < 0 ? 'text-red-600 dark:text-red-400' : ''}`}>
                  {initialDiff > 0 ? '+' : ''}{Math.round(initialDiff).toLocaleString()}만원
                </td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-700/50">
                <td className="py-2">연료비/년</td>
                <td className="text-right">{Math.round(result.ev.yearlyBreakdown.fuelCost).toLocaleString()}만원</td>
                <td className="text-right">{Math.round(result.ice.yearlyBreakdown.fuelCost).toLocaleString()}만원</td>
                <td className={`text-right font-medium ${fuelDiff > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {fuelDiff > 0 ? '-' : '+'}{Math.abs(Math.round(result.ice.yearlyBreakdown.fuelCost - result.ev.yearlyBreakdown.fuelCost)).toLocaleString()}만원
                </td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-gray-700/50">
                <td className="py-2">세금/년</td>
                <td className="text-right">{Math.round(result.ev.yearlyBreakdown.tax).toLocaleString()}만원</td>
                <td className="text-right">{Math.round(result.ice.yearlyBreakdown.tax).toLocaleString()}만원</td>
                <td className={`text-right font-medium ${taxDiff > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {taxDiff > 0 ? '-' : '+'}{Math.abs(Math.round(result.ice.yearlyBreakdown.tax - result.ev.yearlyBreakdown.tax)).toLocaleString()}만원
                </td>
              </tr>
              <tr className="font-bold">
                <td className="py-2">{holdingPeriod}년 총비용</td>
                <td className="text-right text-blue-600 dark:text-blue-400">{Math.round(evTotal).toLocaleString()}만원</td>
                <td className="text-right text-orange-600 dark:text-orange-400">{Math.round(iceTotal).toLocaleString()}만원</td>
                <td className={`text-right ${result.savingsAtEnd > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {result.savingsAtEnd > 0 ? '-' : '+'}{Math.abs(Math.round(result.savingsAtEnd)).toLocaleString()}만원
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
          * 차이 열: 양수(초록)는 전기차 유리, 음수(빨강)는 내연기관 유리
        </p>
      </div>
    </div>
  );
}
