import type { CalculationResult } from '../../types/car';

interface SummaryProps {
  result: CalculationResult;
  holdingPeriod: number;
}

// 결론 요약 컴포넌트
export function Summary({ result, holdingPeriod }: SummaryProps) {
  const { breakEvenYear, savingsAtEnd } = result;
  const isEVBetter = savingsAtEnd > 0;

  // 결론 메시지 생성
  const getMessage = () => {
    if (breakEvenYear === null) {
      // 손익분기점 없음 (EV 연간 비용이 더 높음)
      return {
        icon: '❌',
        title: '손익분기점 도달 어려움',
        description: `현재 조건에서는 내연기관이 더 경제적입니다. ${holdingPeriod}년 보유 시 내연기관이 ${Math.abs(savingsAtEnd).toLocaleString()}만원 더 저렴합니다.`,
        color: 'red',
      };
    } else if (breakEvenYear > 30) {
      // 30년 초과 (사실상 도달 불가)
      return {
        icon: '❌',
        title: `손익분기점 도달 어려움 (${breakEvenYear}년)`,
        description: `현재 조건에서는 내연기관이 더 경제적입니다. ${holdingPeriod}년 보유 시 내연기관이 ${Math.abs(savingsAtEnd).toLocaleString()}만원 더 저렴합니다.`,
        color: 'red',
      };
    } else if (breakEvenYear === 0) {
      // 즉시 이득
      return {
        icon: '🎉',
        title: '전기차가 즉시 경제적!',
        description: `전기차의 초기비용이 더 저렴합니다. ${holdingPeriod}년 보유 시 ${savingsAtEnd.toLocaleString()}만원 절약!`,
        color: 'green',
      };
    } else if (breakEvenYear <= holdingPeriod) {
      // 보유 기간 내 손익분기점 도달
      return {
        icon: '✅',
        title: `${breakEvenYear}년 후부터 전기차가 경제적!`,
        description: `${holdingPeriod}년 보유 시 총 ${savingsAtEnd.toLocaleString()}만원 절약됩니다.`,
        color: 'green',
      };
    } else {
      // 보유 기간 초과하지만 30년 내 도달 가능
      return {
        icon: '⚠️',
        title: `설정한 ${holdingPeriod}년 내에는 손익분기점 미도달`,
        description: `손익분기점까지 약 ${breakEvenYear}년 소요 예상. ${holdingPeriod}년 보유 시에는 내연기관이 ${Math.abs(savingsAtEnd).toLocaleString()}만원 더 저렴합니다.`,
        color: 'yellow',
      };
    }
  };

  const message = getMessage();

  const colorClasses = {
    green: 'bg-green-50 dark:bg-green-900/30 border-green-300 dark:border-green-700 text-green-800 dark:text-green-200',
    yellow: 'bg-yellow-50 dark:bg-yellow-900/30 border-yellow-300 dark:border-yellow-700 text-yellow-800 dark:text-yellow-200',
    red: 'bg-red-50 dark:bg-red-900/30 border-red-300 dark:border-red-700 text-red-800 dark:text-red-200',
  };

  return (
    <div className={`rounded-xl p-5 border-2 ${colorClasses[message.color as keyof typeof colorClasses]}`}>
      <div className="flex items-start gap-3">
        <span className="text-3xl">{message.icon}</span>
        <div>
          <h4 className="text-xl font-bold mb-1">{message.title}</h4>
          <p className="text-base opacity-90">{message.description}</p>
        </div>
      </div>

      {/* 비용 차이 시각화 */}
      <div className="mt-4 flex items-center gap-4">
        <div className={`flex-1 h-3 rounded-full overflow-hidden ${isEVBetter ? 'bg-blue-200 dark:bg-blue-800' : 'bg-orange-200 dark:bg-orange-800'}`}>
          <div
            className={`h-full ${isEVBetter ? 'bg-blue-500' : 'bg-orange-500'}`}
            style={{
              width: `${Math.min(Math.abs(savingsAtEnd) / 500 * 100, 100)}%`,
            }}
          />
        </div>
        <span className="font-bold whitespace-nowrap">
          {isEVBetter ? '🔋' : '⛽'} {Math.abs(savingsAtEnd).toLocaleString()}만원 {isEVBetter ? '절약' : '차이'}
        </span>
      </div>
    </div>
  );
}
