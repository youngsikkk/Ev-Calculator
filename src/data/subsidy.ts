// 지역별 전기차 보조금 데이터 (2024년 기준 참고용)
export interface SubsidyInfo {
  national: number;  // 국비 보조금 (만원)
  local: number;     // 지방비 보조금 (만원)
  total: number;     // 총 보조금 (만원)
}

export const subsidyByRegion: Record<string, SubsidyInfo> = {
  '서울': { national: 680, local: 180, total: 860 },
  '부산': { national: 680, local: 300, total: 980 },
  '대구': { national: 680, local: 400, total: 1080 },
  '인천': { national: 680, local: 350, total: 1030 },
  '광주': { national: 680, local: 450, total: 1130 },
  '대전': { national: 680, local: 500, total: 1180 },
  '울산': { national: 680, local: 350, total: 1030 },
  '세종': { national: 680, local: 600, total: 1280 },
  '경기': { national: 680, local: 300, total: 980 },
  '강원': { national: 680, local: 540, total: 1220 },
  '충북': { national: 680, local: 600, total: 1280 },
  '충남': { national: 680, local: 600, total: 1280 },
  '전북': { national: 680, local: 650, total: 1330 },
  '전남': { national: 680, local: 700, total: 1380 },
  '경북': { national: 680, local: 600, total: 1280 },
  '경남': { national: 680, local: 500, total: 1180 },
  '제주': { national: 680, local: 400, total: 1080 },
};

// 지역 목록
export const regions = Object.keys(subsidyByRegion);
