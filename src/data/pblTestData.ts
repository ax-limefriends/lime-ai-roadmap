export interface PblStepSpec {
  step: number;
  title: string;
  code: string;
  guide: string;
  sampleText?: string;
  guideline: string;
}

export const pblTestSteps: PblStepSpec[] = [
  {
    step: 1,
    title: "훈련과정 개요",
    code: "Ⅰ 훈련과정 개요",
    guide: "기업 기본 정보와 훈련과정 기본 속성을 입력합니다. 신청서에서 자동 불러오는 항목(주소·권한 등)은 결과 화면에서 별도로 비인딩됩니다.",
    guideline: "• 작성 안내\n- 기업명과 과정명은 필수 기입 사항입니다.\n- NCS 코드 선택 시 인공지능 관련 분류 코드를 참조해 입력해 주시면 프롬프트 매핑 효율이 향상됩니다.\n- 현업 이슈 해결 쟁점은 가급적 구체적인 현업의 병목(Bottleneck) 현상을 3줄 이상으로 기입하십시오."
  },
  {
    step: 2,
    title: "기업 환경 이념",
    code: "Ⅱ 기업 환경 이념",
    guide: "기업의 경영철학, 인재상 및 비즈니스 환경 분석 내용을 입력합니다.",
    guideline: "• 작성 안내\n- 기업이 추구하는 AI 전환(AX)의 궁극적인 비전과 경영 방향성을 서술합니다.\n- 임직원이 갖추어야 할 지향적 인재 요건 및 훈련 시너지를 기술하십시오."
  },
  {
    step: 3,
    title: "훈련환경",
    code: "Ⅲ 훈련환경",
    guide: "사내 훈련 장비, 소프트웨어 인프라 및 강사 확보 현황을 진단합니다.",
    guideline: "• 작성 안내\n- 실습이 가능한 PC 사양, 클라우드 컴퓨팅 사용성, 필요 AI 툴 및 모델 라이선스 준비 상황을 진단합니다.\n- 멘토 및 내부 튜터 강사진 구성 가능 여부를 기술합니다."
  },
  {
    step: 4,
    title: "기대효과·요구분석",
    code: "Ⅳ 기대효과·요구분석",
    guide: "훈련 후 기대하는 정량적/정성적 성과와 현업 부서의 요구사항을 분석합니다.",
    guideline: "• 작성 안내\n- 교육 수료 후 현업 복귀 시 기대되는 정량적 업무 단축 비율(%) 또는 정성적 만족도 개선 목표치를 입력합니다.\n- 현업 부서장 및 관리자 인터뷰를 기반으로 도출된 필수 훈련 요구 리스트를 작성하십시오."
  },
  {
    step: 5,
    title: "과정 개발 필요성",
    code: "Ⅴ 과정 개발 필요성",
    guide: "기존 교육과정의 한계점과 신규 AI 기술 도입 훈련의 시급성을 설명합니다.",
    guideline: "• 작성 안내\n- 기존 직무 교육이 디지털 전환 및 생성형 AI 실무 적용에 주지 못했던 한계 상황을 지적하십시오.\n- 본 훈련이 지금 반드시 실행되어야 하는 비즈니스적 시급성과 기술적 필요성을 강조합니다."
  },
  {
    step: 6,
    title: "수행활동",
    code: "Ⅵ 수행활동",
    guide: "훈련 중 수행할 주요 실습 프로젝트, PBL 과제 및 멘토링 활동을 구성합니다.",
    guideline: "• 작성 안내\n- 단순 이론 교육을 탈피하여 현업 데이터 혹은 가상 시나리오를 바탕으로 수행할 실전 PBL 과제 스펙을 입력합니다.\n- 실습 산출물의 최종 평가 방식을 구체화하십시오."
  },
  {
    step: 7,
    title: "문제·우선순위",
    code: "Ⅶ 문제·우선순위",
    guide: "현업 이슈 중 AI 솔루션 적용으로 해결 가능한 우선순위 문제를 정의합니다.",
    guideline: "• 작성 안내\n- 도출된 여러 가지 문제점(Pain Point) 중 이번 PBL 과정을 통해 우선적으로 해결해야 할 핵심 우선순위를 1~3순위로 정의합니다.\n- 우선순위 선정의 시급성 및 파급성 근거를 기술하십시오."
  },
  {
    step: 8,
    title: "훈련대상 AI수준",
    code: "Ⅷ 훈련대상 AI수준",
    guide: "훈련생들의 사전 AI 활용 수준(기초/활용/선도)을 진단하고 매칭 방안을 확정합니다.",
    guideline: "• 작성 안내\n- 훈련 대상 실무진의 사전 코딩 지식, 생성형 AI 활용 능력(프롬프팅 등)의 현주소를 진단하여 분반 설계에 활용합니다.\n- 맞춤형 수준별 보완 교육 및 튜터링 계획을 기술합니다."
  }
];

export interface PblActivityRow {
  id: string;
  datetime: string;
  content: string;
  method: "대면" | "비대면";
  pmName: string;
  expertName: string;
}

export const samplePblActivityRows: PblActivityRow[] = [
  {
    id: "par1",
    datetime: "2026. 06. 10. (수) 14:00",
    content: "PBL 개발 요구 분석 및 훈련과정 기본 방향성 기획을 위한 대면 워크숍 진행",
    method: "대면",
    pmName: "이창민 PM",
    expertName: "정성욱 교수"
  },
  {
    id: "par2",
    datetime: "2026. 06. 18. (목) 16:00",
    content: "1차 과정개요서 작성 및 사내 PC 사양 등 환경 진단용 비대면 실무 미팅",
    method: "비대면",
    pmName: "이창민 PM",
    expertName: "박지원 수석연구원"
  }
];
