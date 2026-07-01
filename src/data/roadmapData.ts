export interface TaskItem {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface RoadmapNode {
  id: number;
  step: string;
  title: string;
  description: string;
  status: "completed" | "current" | "pending";
  duration: string;
  tasks: TaskItem[];
}

export const mockRoadmapData: RoadmapNode[] = [
  {
    id: 1,
    step: "01",
    title: "온보딩 및 진단",
    description: "학습 목표와 현재 수준을 파악하고 맞춤형 코칭 패스를 설정하기 위한 첫 진단 단계입니다.",
    status: "completed",
    duration: "1주차",
    tasks: [
      { id: "t1-1", title: "프로필 설정 및 기본 목표 구체화", isCompleted: true },
      { id: "t1-2", title: "AI 기본 리터러시 진단 평가 수행", isCompleted: true },
      { id: "t1-3", title: "담당 코치 배정 및 1:1 오프닝 콜 완료", isCompleted: true },
    ]
  },
  {
    id: 2,
    step: "02",
    title: "AI 기본 역량 강화",
    description: "다양한 LLM의 특성을 배우고 업무 생산성 혁신을 위한 핵심 AI 기술을 습득하는 과정입니다.",
    status: "current",
    duration: "2-3주차",
    tasks: [
      { id: "t2-1", title: "대표적인 LLM(GPT-4o, Claude 3.5, Gemini) 기초 학습", isCompleted: true },
      { id: "t2-2", title: "텍스트/이미지/데이터 분석 모델의 업무 활용 실습", isCompleted: false },
      { id: "t2-3", title: "생산성 향상을 위한 AI 툴셋 설정 가이드 이수", isCompleted: false },
    ]
  },
  {
    id: 3,
    step: "03",
    title: "맞춤형 프롬프트 설계",
    description: "원하는 비즈니스 성과를 창출하기 위해 고급 프롬프트 엔지니어링 기법을 마스터합니다.",
    status: "pending",
    duration: "4-5주차",
    tasks: [
      { id: "t3-1", title: "Few-shot, Chain-of-Thought 등 고급 프롬프트 기법 학습", isCompleted: false },
      { id: "t3-2", title: "실무 밀착형 프롬프트 템플릿(RFP 생성, 보고서 초안) 커스텀 제작", isCompleted: false },
      { id: "t3-3", title: "프롬프트 아웃풋 평가 및 자체 튜닝 프로세스 적용", isCompleted: false },
    ]
  },
  {
    id: 4,
    step: "04",
    title: "비즈니스 자동화 검증",
    description: "프롬프트를 넘어 워크플로우를 설계하고 AI 자동화 에이전트를 실무에 직접 이식해 검증합니다.",
    status: "pending",
    duration: "6-8주차",
    tasks: [
      { id: "t4-1", title: "Make, Zapier 등을 활용한 노코드 AI 자동화 워크플로우 연동", isCompleted: false },
      { id: "t4-2", title: "개인화 비즈니스 에이전트(GPTs 등) 설계 및 배포", isCompleted: false },
      { id: "t4-3", title: "자동화 도입 후 생산성 향상률(ROI) 최종 프레젠테이션", isCompleted: false },
    ]
  }
];
