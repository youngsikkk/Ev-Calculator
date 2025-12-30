import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import type { CalculationResult } from '../../types/car';

interface CostComparisonChartProps {
  result: CalculationResult;
  holdingPeriod: number;
}

// 누적 비용 비교 라인 차트
export function CostComparisonChart({ result, holdingPeriod }: CostComparisonChartProps) {
  // 차트 데이터 생성 (최대 10년)
  const maxYears = Math.max(holdingPeriod, 10);
  const data = Array.from({ length: maxYears }, (_, i) => ({
    year: i + 1,
    전기차: result.ev.totalCostByYear[i],
    내연기관: result.ice.totalCostByYear[i],
  }));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
        📊 누적 비용 비교
      </h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="dark:opacity-30" />
            <XAxis
              dataKey="year"
              tickFormatter={(value) => `${value}년`}
              className="dark:fill-gray-400"
            />
            <YAxis
              tickFormatter={(value) => `${value.toLocaleString()}만`}
              className="dark:fill-gray-400"
            />
            <Tooltip
              formatter={(value) => [`${Number(value).toLocaleString()}만원`, '']}
              labelFormatter={(label) => `${label}년차`}
              contentStyle={{
                backgroundColor: 'var(--tooltip-bg, #fff)',
                border: '1px solid #ddd',
                borderRadius: '8px',
              }}
            />
            <Legend />

            {/* 손익분기점 표시 */}
            {result.breakEvenYear !== null && result.breakEvenYear > 0 && (
              <ReferenceLine
                x={Math.ceil(result.breakEvenYear)}
                stroke="#10b981"
                strokeDasharray="5 5"
                label={{
                  value: `손익분기점 ${result.breakEvenYear}년`,
                  position: 'top',
                  fill: '#10b981',
                  fontSize: 12,
                }}
              />
            )}

            {/* 보유 기간 표시 */}
            <ReferenceLine
              x={holdingPeriod}
              stroke="#6b7280"
              strokeDasharray="3 3"
              label={{
                value: `보유기간 ${holdingPeriod}년`,
                position: 'bottom',
                fill: '#6b7280',
                fontSize: 11,
              }}
            />

            <Line
              type="monotone"
              dataKey="전기차"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="내연기관"
              stroke="#f97316"
              strokeWidth={2}
              dot={{ fill: '#f97316', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
