import { useState } from 'react';
import type { UserConditions, EVInfo, ICEInfo } from './types/car';
import { useCalculation } from './hooks/useCalculation';
import { useValidation } from './hooks/useValidation';
import { MyConditions, EVInputs, ICEInputs } from './components/InputPanel';
import { CostComparisonChart, CostBreakdown, Summary } from './components/Results';
import { ErrorDisplay } from './components/ErrorDisplay';

// 기본값 설정
const defaultUserConditions: UserConditions = {
  annualDistance: 15000,    // 연간 15,000km
  holdingPeriod: 5,         // 5년 보유
  gasPrice: 1650,           // 휘발유 1,650원/L
  electricityPrice: 150,    // 전기료 150원/kWh (가정 충전 기준)
  region: '',               // 지역 미선택
  homeChargingRatio: 100,   // 가정 충전 100%
};

const defaultEVInfo: EVInfo = {
  price: 5000,            // 5,000만원
  subsidy: 700,           // 보조금 700만원
  efficiency: 5.5,        // 전비 5.5km/kWh
  batteryCapacity: 60,    // 배터리 60kWh
};

const defaultICEInfo: ICEInfo = {
  price: 3500,            // 3,500만원
  efficiency: 12,         // 연비 12km/L
  displacement: 2000,     // 2000cc
};

function App() {
  // 상태 관리
  const [userConditions, setUserConditions] = useState<UserConditions>(defaultUserConditions);
  const [evInfo, setEVInfo] = useState<EVInfo>(defaultEVInfo);
  const [iceInfo, setICEInfo] = useState<ICEInfo>(defaultICEInfo);

  // 보조금 변경 핸들러 (지역 선택 시 호출)
  const handleSubsidyChange = (subsidy: number) => {
    setEVInfo((prev) => ({ ...prev, subsidy }));
  };

  // 입력값 검증
  const validationErrors = useValidation(userConditions, evInfo, iceInfo);
  const hasErrors = validationErrors.length > 0;

  // 비용 계산
  const result = useCalculation(userConditions, evInfo, iceInfo);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* 헤더 */}
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            🚗 전기차 vs 내연기관 총비용 비교기
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            몇 년 타면 전기차가 이득일까요? TCO(총소유비용)를 계산해보세요!
          </p>
        </header>

        {/* 입력 패널 */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <MyConditions
            conditions={userConditions}
            onChange={setUserConditions}
            onSubsidyChange={handleSubsidyChange}
          />
          <EVInputs evInfo={evInfo} onChange={setEVInfo} />
          <ICEInputs iceInfo={iceInfo} onChange={setICEInfo} />
        </section>

        {/* 에러 표시 */}
        <ErrorDisplay errors={validationErrors} />

        {/* 결과 섹션 */}
        <section className={`space-y-6 ${hasErrors ? 'opacity-50 pointer-events-none' : ''}`}>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            📊 비용 비교 결과
          </h2>

          {/* 결론 요약 */}
          <Summary result={result} holdingPeriod={userConditions.holdingPeriod} />

          {/* 누적 비용 차트 */}
          <CostComparisonChart result={result} holdingPeriod={userConditions.holdingPeriod} />

          {/* 비용 상세 */}
          <CostBreakdown result={result} holdingPeriod={userConditions.holdingPeriod} />
        </section>

        {/* 안내 문구 */}
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>
            ※ 계산 결과는 참고용이며, 실제 비용은 차량 상태, 운전 습관, 지역 등에 따라 달라질 수 있습니다.
          </p>
          <p className="mt-1">
            취등록세: 전기차 4%, 내연기관 7% | 자동차세: 전기차 연 13만원, 내연기관 배기량 기준
          </p>
        </div>

        {/* 푸터 */}
        <footer className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center text-sm text-gray-500 dark:text-gray-400">
            <p className="mb-2">
              서비스 이용에 불편한 점이나 개선 의견이 있으시면 알려주세요!
            </p>
            <p>
              If you have any suggestions or feedback, please email us at{' '}
              <a
                href="mailto:hys7309.dev@gmail.com"
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline font-medium"
              >
                hys7309.dev@gmail.com
              </a>
            </p>
          </div>

          {/* 저작권 표시 */}
          <div className="text-center text-xs text-gray-400 dark:text-gray-500 mt-4">
            © 2024 전기차 vs 내연기관 비교기. All rights reserved.
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
