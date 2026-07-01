export interface StudentTask {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface StudentRoadmap {
  id: number;
  title: string;
  status: "completed" | "current" | "pending";
  tasks: StudentTask[];
}

export interface Student {
  id: string;
  name: string;
  email: string;
  currentStep: string;
  progress: number;
  lastActive: string;
  roadmap: StudentRoadmap[];
}

export const mockStudentsData: Student[] = [
  {
    id: "s1",
    name: "김민수",
    email: "minsu.kim@gmail.com",
    currentStep: "2단계: AI 기본 역량 강화",
    progress: 45,
    lastActive: "2026-06-30",
    roadmap: [
      {
        id: 1,
        title: "01. 온보딩 및 진단",
        status: "completed",
        tasks: [
          { id: "t1-1", title: "프로필 설정 및 기본 목표 구체화", isCompleted: true },
          { id: "t1-2", title: "AI 기본 리터러시 진단 평가 수행", isCompleted: true },
          { id: "t1-3", title: "담당 코치 배정 및 1:1 오프닝 콜 완료", isCompleted: true },
        ]
      },
      {
        id: 2,
        title: "02. AI 기본 역량 강화",
        status: "current",
        tasks: [
          { id: "t2-1", title: "대표적인 LLM(GPT-4o, Claude, Gemini) 기초 학습", isCompleted: true },
          { id: "t2-2", title: "텍스트/이미지/데이터 분석 모델 업무 활용 실습", isCompleted: false },
          { id: "t2-3", title: "생산성 향상을 위한 AI 툴셋 설정 가이드 이수", isCompleted: false },
        ]
      },
      {
        id: 3,
        title: "03. 맞춤형 프롬프트 설계",
        status: "pending",
        tasks: [
          { id: "t3-1", title: "Few-shot, Chain-of-Thought 등 고급 프롬프트 학습", isCompleted: false },
          { id: "t3-2", title: "실무 밀착형 프롬프트 템플릿 커스텀 제작", isCompleted: false },
          { id: "t3-3", title: "프롬프트 아웃풋 평가 및 자체 튜닝 프로세스", isCompleted: false },
        ]
      },
      {
        id: 4,
        title: "04. 비즈니스 자동화 검증",
        status: "pending",
        tasks: [
          { id: "t4-1", title: "Make, Zapier 활용 노코드 AI 자동화 연동", isCompleted: false },
          { id: "t4-2", title: "개인화 비즈니스 에이전트 설계 및 배포", isCompleted: false },
          { id: "t4-3", title: "자동화 도입 후 생산성 향상률 최종 PT", isCompleted: false },
        ]
      }
    ]
  },
  {
    id: "s2",
    name: "이지은",
    email: "jieun.lee@naver.com",
    currentStep: "3단계: 맞춤형 프롬프트 설계",
    progress: 70,
    lastActive: "2026-07-01",
    roadmap: [
      {
        id: 1,
        title: "01. 온보딩 및 진단",
        status: "completed",
        tasks: [
          { id: "t1-1", title: "프로필 설정 및 기본 목표 구체화", isCompleted: true },
          { id: "t1-2", title: "AI 기본 리터러시 진단 평가 수행", isCompleted: true },
          { id: "t1-3", title: "담당 코치 배정 및 1:1 오프닝 콜 완료", isCompleted: true },
        ]
      },
      {
        id: 2,
        title: "02. AI 기본 역량 강화",
        status: "completed",
        tasks: [
          { id: "t2-1", title: "대표적인 LLM(GPT-4o, Claude, Gemini) 기초 학습", isCompleted: true },
          { id: "t2-2", title: "텍스트/이미지/데이터 분석 모델 업무 활용 실습", isCompleted: true },
          { id: "t2-3", title: "생산성 향상을 위한 AI 툴셋 설정 가이드 이수", isCompleted: true },
        ]
      },
      {
        id: 3,
        title: "03. 맞춤형 프롬프트 설계",
        status: "current",
        tasks: [
          { id: "t3-1", title: "Few-shot, Chain-of-Thought 등 고급 프롬프트 학습", isCompleted: true },
          { id: "t3-2", title: "실무 밀착형 프롬프트 템플릿 커스텀 제작", isCompleted: false },
          { id: "t3-3", title: "프롬프트 아웃풋 평가 및 자체 튜닝 프로세스", isCompleted: false },
        ]
      },
      {
        id: 4,
        title: "04. 비즈니스 자동화 검증",
        status: "pending",
        tasks: [
          { id: "t4-1", title: "Make, Zapier 활용 노코드 AI 자동화 연동", isCompleted: false },
          { id: "t4-2", title: "개인화 비즈니스 에이전트 설계 및 배포", isCompleted: false },
          { id: "t4-3", title: "자동화 도입 후 생산성 향상률 최종 PT", isCompleted: false },
        ]
      }
    ]
  },
  {
    id: "s3",
    name: "박준영",
    email: "junyoung.park@limefriends.com",
    currentStep: "1단계: 온보딩 및 진단",
    progress: 15,
    lastActive: "2026-06-28",
    roadmap: [
      {
        id: 1,
        title: "01. 온보딩 및 진단",
        status: "current",
        tasks: [
          { id: "t1-1", title: "프로필 설정 및 기본 목표 구체화", isCompleted: true },
          { id: "t1-2", title: "AI 기본 리터러시 진단 평가 수행", isCompleted: false },
          { id: "t1-3", title: "담당 코치 배정 및 1:1 오프닝 콜 완료", isCompleted: false },
        ]
      },
      {
        id: 2,
        title: "02. AI 기본 역량 강화",
        status: "pending",
        tasks: [
          { id: "t2-1", title: "대표적인 LLM(GPT-4o, Claude, Gemini) 기초 학습", isCompleted: false },
          { id: "t2-2", title: "텍스트/이미지/데이터 분석 모델 업무 활용 실습", isCompleted: false },
          { id: "t2-3", title: "생산성 향상을 위한 AI 툴셋 설정 가이드 이수", isCompleted: false },
        ]
      },
      {
        id: 3,
        title: "03. 맞춤형 프롬프트 설계",
        status: "pending",
        tasks: [
          { id: "t3-1", title: "Few-shot, Chain-of-Thought 등 고급 프롬프트 학습", isCompleted: false },
          { id: "t3-2", title: "실무 밀착형 프롬프트 템플릿 커스텀 제작", isCompleted: false },
          { id: "t3-3", title: "프롬프트 아웃풋 평가 및 자체 튜닝 프로세스", isCompleted: false },
        ]
      },
      {
        id: 4,
        title: "04. 비즈니스 자동화 검증",
        status: "pending",
        tasks: [
          { id: "t4-1", title: "Make, Zapier 활용 노코드 AI 자동화 연동", isCompleted: false },
          { id: "t4-2", title: "개인화 비즈니스 에이전트 설계 및 배포", isCompleted: false },
          { id: "t4-3", title: "자동화 도입 후 생산성 향상률 최종 PT", isCompleted: false },
        ]
      }
    ]
  }
];
