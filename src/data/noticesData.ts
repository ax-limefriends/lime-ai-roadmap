export interface NoticeItem {
  id: string;
  type: "공지" | "일반";
  title: string;
  writer: string;
  views: number;
  date: string;
  filesCount: number;
}

export const mockNoticesData: NoticeItem[] = [
  {
    id: "n1",
    type: "공지",
    title: "중소기업 AI훈련 확산센터 훈련코치 안내자료 및 서식자료",
    writer: "손준성",
    views: 28,
    date: "2026. 5. 21.",
    filesCount: 11
  },
  {
    id: "n2",
    type: "일반",
    title: "KPC AX 로드맵 코칭 매뉴얼 및 가이드라인 v1.2",
    writer: "이창민",
    views: 15,
    date: "2026. 6. 15.",
    filesCount: 3
  },
  {
    id: "n3",
    type: "일반",
    title: "중소기업 업무 생산성 진단 리포트 양식 공유",
    writer: "손준성",
    views: 9,
    date: "2026. 6. 18.",
    filesCount: 1
  },
  {
    id: "n4",
    type: "공지",
    title: "2026년도 하반기 디지털 혁신 역량 진단 툴 가동 공지",
    writer: "관리자",
    views: 42,
    date: "2026. 6. 28.",
    filesCount: 2
  }
];
