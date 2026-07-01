export interface RoadmapTestStep {
  step: number;
  title: string;
  code: string;
  guide: string;
  sampleText: string;
  guideline: string;
}

// 7단계 구조: 로드맵 테스트용
export const roadmapTestSteps: RoadmapTestStep[] = [
  {
    step: 1,
    title: "수립 필요성",
    code: "I-1 수립 필요성",
    guide: "AI 훈련로드맵 수립을 위해 해당 과업(또는 워크플로우) 선정 이유 및 AI 적용의 필요성 작성 (5줄 내외로 간단히 기술)",
    sampleText: "당사(삼우정밀공업)는 자동차 부품 가공 전문 3차 협력사로, 최근 3년간 수출 불량 증가와 고객사 품질 요구 강화로 AI 도입이 전사 과제로 부상했다. 특히 품질검사·설비 예지보전·수요 예측 등 핵심 공정에서 수작업·경험 기반 판정이 한계에 부딪혀, 데이터 기반 분석과 AI 도구 활용 역량을 내재화해야 한다. HRD이용 진단 결과 AI기초형(Level 2)으로 분류되어, 직무별 맞춤 훈련 로드맵을 수립해 전사적 AI 활성 기반을 AI합리형(Level 3) 수준으로 끌어올리는 것이 목표다.",
    guideline: "• 작성 요령: 기업이 직면한 핵심 경영 애로사항(불량률 상승, 생산성 정체 등)을 기술하고, 이를 해결하기 위해 왜 AI 기술 교육과 훈련 로드맵이 도입되어야 하는지 당위성을 구체적으로 작성하세요."
  },
  {
    step: 2,
    title: "주요 활동",
    code: "I-2 주요 활동",
    guide: "AI 훈련로드맵 수립을 위한 주요 컨설팅 활동 일정을 입력해 주세요.",
    sampleText: "",
    guideline: "• 작성 요령: 수행 일정, 주요 핵심 협의 내용, 회의 및 대면/비대면 회의 방법과 참여 담당자명을 명확하게 명시해 주세요."
  },
  {
    step: 3,
    title: "수립 주요 결과",
    code: "I-3 수립 주요 결과",
    guide: "기업의 AI 역량 수준 진단 결과 및 로드맵 수립 과업을 선택해 주세요.",
    sampleText: "",
    guideline: "• 작성 요령: 진단된 기업 AI 성숙도 레벨을 지정하고, 훈련 로드맵의 타겟이 되는 핵심 과업들을 텍스트 형태로 나열하십시오."
  },
  {
    step: 4,
    title: "기업 요구분석",
    code: "II-1 기업 요구분석",
    guide: "기업의 분야별 요구분석 사항을 구분하여 확인 내용 및 비고를 작성해 주세요.",
    sampleText: "",
    guideline: "• 작성 요령: 부서별 인터뷰 내용이나 설문 조사 결과를 인용하고, 훈련생들이 학습하고 싶어하는 직무별 애로 해소 중심의 요구사항을 열거하세요."
  },
  {
    step: 5,
    title: "과업·워크플로우",
    code: "II-2 과업·워크플로우 분석",
    guide: "대상 직무 및 과업별 As-Is 방식, 문제점, 데이터 보유 현황, AI 필요도를 입력해 주세요.",
    sampleText: "",
    guideline: "• 작성 요령: 기존 수작업이나 전통적인 비즈니스 흐름(AS-IS)이 AI 교육 및 도구 도입을 통해 어떻게 데이터 기반의 스마트한 흐름(TO-BE)으로 전환되는지 단계별 작업 동선을 비교해 기술하세요."
  },
  {
    step: 6,
    title: "훈련대상 과업",
    code: "III-1 훈련대상 과업",
    guide: "최종 선정된 AI 훈련대상 과업과 구체적인 선정 사유, 개선 효과(As-Is, To-Be)를 입력해 주세요.",
    sampleText: "",
    guideline: "• 작성 요령: 현업에서 병목 현상이 발생하거나 AI 도입 시 파급 효과가 가장 클 것으로 판단되는 구체적인 작업(Task) 단위를 선정하여 순위별로 정렬해 보세요."
  },
  {
    step: 7,
    title: "역량 모델링",
    code: "III-2 역량 모델링",
    guide: "선정 과업에 AI 도입·활용을 위해 요구되는 역량을 정의하고, 지식·기술·태도를 작성합니다.",
    sampleText: "",
    guideline: "• 작성 요령: 6단계에서 도출한 작업을 수행하는 직무 전문가에게 필수적인 지식(K), 숙련 기술(S), 직무 수행 태도(A)를 나누어 입체적으로 모델링하세요."
  }
];

// 9단계 구조: 인터뷰 입력 양식 전용
export const roadmapInterviewSteps: RoadmapTestStep[] = [
  {
    step: 1,
    title: "수립 필요성",
    code: "I-1 수립 필요성",
    guide: "AI 훈련로드맵 수립을 위해 해당 과업(또는 워크플로우) 선정 이유 및 AI 적용의 필요성 작성 (5줄 내외로 간단히 기술)",
    sampleText: "당사(케토그림)는 자동차 부품 가공 전문 3차 협력사로, 최근 3년간 수출 불량 증가와 고객사 품질 요구 강화로 AI 도입이 전사 과제로 부상했다. 특히 품질검사·설비 예지보전·수요 예측 등 핵심 공정에서 수작업·경험 기반 판정이 한계에 부딪혀, 데이터 기반 분석과 AI 도구 활용 역량을 내재화해야 한다. HRD이용 진단 결과 AI기초형(Level 2)으로 분류되어, 직무별 맞춤 훈련 로드맵을 수립해 전사적 AI 활성 기반을 AI합리형(Level 3) 수준으로 끌어올리는 것이 목표다.",
    guideline: "• 작성 요령: 기업이 직면한 핵심 경영 애로사항(불량률 상승, 생산성 정체 등)을 기술하고, 이를 해결하기 위해 왜 AI 기술 교육과 훈련 로드맵이 도입되어야 하는지 당위성을 구체적으로 작성하세요."
  },
  {
    step: 2,
    title: "주요 활동",
    code: "I-2 주요 활동",
    guide: "AI 훈련로드맵 수립을 위한 주요 컨설팅 활동 일정을 입력해 주세요.",
    sampleText: "",
    guideline: "• 작성 요령: 수행 일정, 주요 핵심 협의 내용, 회의 및 대면/비대면 회의 방법과 참여 담당자명을 명확하게 명시해 주세요."
  },
  {
    step: 3,
    title: "수립 주요 결과",
    code: "I-3 수립 주요 결과",
    guide: "기업의 AI 역량 수준 진단 결과 및 로드맵 수립 과업을 선택해 주세요.",
    sampleText: "",
    guideline: "• 작성 요령: 진단된 기업 AI 성숙도 레벨을 지정하고, 훈련 로드맵의 타겟이 되는 핵심 과업들을 텍스트 형태로 나열하십시오."
  },
  {
    step: 4,
    title: "HRD이음 PDF",
    code: "II-1 HRD이음 진단 보고서 PDF 첨부",
    guide: "훈련수요 진단 보고서(PDF) 를 업로드하면 본문이 자동 추출되어 LLM 분석에 활용됩니다.",
    sampleText: "종합 진단 결과 'AI 기초형(Level 2)' 수준으로 판정됨. 데이터 집계 및 수집 자동화 단계는 양호하나 분석 알고리즘 활용 능력이 부족하여 이를 보완하기 위한 전사 실무 교육 훈련 로드맵 설계가 긴급히 필요함.",
    guideline: "• (양식 안내) 기업HRD이음컨설팅 보고서의 AI역량 진단 결과 내용 첨부 ㅡ 별도 작성 불요\n• 등급 매핑: (초급) AI기초형 · (중급) AI탐구형 · (고급) AI활용형·AI선도형\n• HRD이음 진단 보고서 (PDF) 1건만 업로드합니다.\n• 업로드 즉시 본문 텍스트가 자동 추출되어 LLM 프롬프트에 함께 전달됩니다.\n• 최대 10MB. PDF 외 형식은 허용되지 않습니다."
  },
  {
    step: 5,
    title: "기업 요구분석",
    code: "II-2 기업 요구분석",
    guide: "기업의 내부전문가와 면담을 통해 현재 기업의 현황과 AI 도입·활용에 대한 요구를 구조적으로 도출합니다.",
    sampleText: "",
    guideline: "• 작성 요령: 부서별 인터뷰 내용이나 설문 조사 결과를 인용하고, 훈련생들이 학습하고 싶어하는 직무별 애로 해소 중심의 요구사항을 열거하세요."
  },
  {
    step: 6,
    title: "과업·워크플로우",
    code: "II-3 과업·워크플로우 분석",
    guide: "직무별 주요 과업을 식별하고 현행 수행방식·문제점·AI 도입 필요도를 구조적으로 분석합니다.",
    sampleText: "",
    guideline: "• 기업 내부전문가와의 인터뷰를 통해 AI 도입·활용이 필요하다고 판단되는 과업 분석 (전체 과업을 모두 분석할 필요 없음 ㅡ 핵심 과업 중심)\n• 현행 수행방식(As-Is)과 문제점을 파악하고, AI 도입·활용이 가능한 데이터 발생(또는 보유) 여부 등을 감안하여 AI 도입·활용 필요도를 1점(낮음)~5점(높음) 척도로 점수 부여\n• 분석 노트 영역에는 과업·워크플로우 분석 과정 및 방법에 대한 내용을 기술합니다.\n• 직무별 주요 과업을 5개 내외로 식별하고, 각 과업의 현행 수행방식(As-Is)·문제점·관련 데이터 발생 시점/보유 현황을 구체적으로 기술합니다.\n• AI 도입·활용 필요도는 1(낮음) ~ 5(높음) 점수로 평가합니다.\n• 분석 과정에서 참고한 내부 자료가 있으면 PDF로 첨부할 수 있습니다(선택)."
  },
  {
    step: 7,
    title: "훈련대상 과업",
    code: "II-4 훈련대상 과업(Task)·워크플로우 선정",
    guide: "II-3 분석표에서 식별한 과업 중 AI훈련로드맵 수립 대상 과업을 선정하고, 선정 사유와 기대 효과를 기술합니다.",
    sampleText: "",
    guideline: "• 위 분석표에서 제시한 과업 중 AI훈련로드맵을 수립하기 위한 훈련대상 과업을 선정하고 선정사유를 작성합니다.\n• 해당 과업의 현행 수행방식(As-Is)과 AI 도입·활용을 위한 훈련 실시 후 개선(To-Be)되는 사항을 제시합니다."
  },
  {
    step: 8,
    title: "역량 모델링",
    code: "III-1 역량 모델링",
    guide: "선정된 과업에 AI 도입·활용을 위해 요구되는 역량을 정의하고, 지식·기술·태도를 작성합니다.",
    sampleText: "",
    guideline: "• 선정된 과업에 AI 도입·활용을 위해 요구되는 역량을 구분하여 정의하고, 해당 역량을 위해 필요한 지식·기술·태도를 파악합니다.\n• 국가직무능력표준(NCS) 에 해당 자료가 있는 경우 참고하여 활용하되, 대상 과업의 특성에 부합하는지 검토한 방법과 기업 특성에 맞게 수정한 내용을 기술합니다.\n• NCS 가 없는 경우 역량 분류·지식·기술·태도 도출에 검토한 내용을 기술합니다."
  },
  {
    step: 9,
    title: "인터뷰 STT",
    code: "선택 인터뷰 녹취 STT 첨부",
    guide: "현장 인터뷰 녹취 STT 텍스트를 붙여넣고 LLM 으로 6개 카테고리(추가 업무·페인포인트·숨은 니즈·조직 맥락·AI 태도·주요 인용)로 자동 정리합니다. 본 단계는 선택 입력이며, 추출 결과는 자동 저장되어 결과 생성 시 LLM 프롬프트에 반영됩니다.",
    sampleText: "[컨설턴트] 오늘 인터뷰 감사드립니다. 현재 외관 검사 공정의 가장 큰 애로사항은 무엇인가요?\n[품질팀장] 센서 감지는 잘 되는데 결국 육안으로 판정하다 보니 야간 조에 피로도가 쌓여 불량 판정 편차가 큽니다. 비전 모델을 도입해서 자동으로 불량을 스크리닝하는 시스템이 있으면 좋겠고, 직원들이 이 모델을 직접 관리할 수 있는 교육이 필요합니다.",
    guideline: "• 현장 녹취록 텍스트(.txt) 파일을 첨부하거나 직접 복사하여 편집창에 기입할 수 있습니다.\n• 업로드 시 LLM 프롬프트가 가동되어 비즈니스 요구와 직무 애로를 구조적으로 선별 요약합니다."
  }
];

export interface ActivityRow {
  id: string;
  datetime: string;
  content: string;
  method: "대면" | "비대면(화상회의)" | "워크숍";
  pmName: string;
  expertName: string;
}

export const sampleActivityRows: ActivityRow[] = [
  {
    id: "ar1",
    datetime: "2026-04-20\n14:00~16:00",
    content: "현장 방문 · HRD 담당자 인터뷰 (현황 파악, 훈련요구 확인)",
    method: "대면",
    pmName: "김컨설턴트",
    expertName: "이전문가"
  },
  {
    id: "ar2",
    datetime: "2026-05-02\n10:00~12:00",
    content: "현업 실무자 면담 (AS-IS 프로세스 확인, 직무 애로사항 수집)",
    method: "대면",
    pmName: "김컨설턴트",
    expertName: "이전문가"
  },
  {
    id: "ar3",
    datetime: "2026-05-15\n14:00~15:30",
    content: "핵심 과업 선정 및 AI 교육 수요 우선순위 조정 협의",
    method: "비대면(화상회의)",
    pmName: "김컨설턴트",
    expertName: "이전문가"
  }
];

export interface DemandAnalysisRow {
  id: string;
  category: string;
  content: string;
  note: string;
}

export const sampleDemandAnalysisRows: DemandAnalysisRow[] = [
  {
    id: "dar1",
    category: "기업 현황",
    content: "완제품 외관 품질검사를 여전히 100% 육안에 의존하고 있어, 검사자 숙련도와 교대근무 피로도에 따라 불량 유출이 주기적으로 발생함. 디지털 전환 의지가 높으나 내부 개발 인력 없음.",
    note: "인터뷰 기반 작성"
  },
  {
    id: "dar2",
    category: "주요 문제",
    content: "검사 과정에서 판정 데이터가 시스템에 기록되지 않고 수기 체크시트로 관리되어 통계적 분석 불가능. 신입 사원 품질 판정 교육에 최소 3개월 소요되어 인력난 심화.",
    note: "인터뷰 기반 작성"
  },
  {
    id: "dar3",
    category: "추진 의지",
    content: "경영진 수준에서 Vision AI 스크리닝 시범 사업 및 외부 전문 교육 훈련비 예산 확보 완료. 품질부서 팀장과 실무자 역시 학습 참여 의지가 매우 높음.",
    note: "의지 확인됨"
  },
  {
    id: "dar4",
    category: "기대 성과",
    content: "Vision AI 도구를 도입하여 1차 자동 스크리닝을 진행해 검사 피로도를 50% 이상 낮추고, 훈련생들이 기초 프롬프트/AI 제어 실무 역량을 확보하는 것.",
    note: "KPI 반영 대상"
  }
];

export interface WorkflowAnalysisRow {
  id: string;
  job: string;
  task: string;
  asis: string;
  problem: string;
  dataStatus: string;
  aiNeed: number;
}

export const sampleWorkflowAnalysisRows: WorkflowAnalysisRow[] = [
  {
    id: "war1",
    job: "품질 관리",
    task: "완제품 외관 검사",
    asis: "최종 포장 전 조명 박스 아래서 검사자가 부품을 이리저리 돌려보며 흠집이나 스크래치 유무를 판정하고 수기대장에 불량 개수 기입",
    problem: "주관적 판정으로 유출 발생, 야간 조 검사 신뢰도 저하",
    dataStatus: "불량 유형 이미지 데이터 약 500장 폴더로 분류 보관 중",
    aiNeed: 5
  },
  {
    id: "war2",
    job: "설비 관리",
    task: "가공 프레스 예지보전",
    asis: "모터 소리나 작동 진동을 감으로 체크하고, 매달 정기 점검일에 부품을 분해 청소하여 예방 정비 진행",
    problem: "비정기적 긴급 고장 발생 시 라인 전체 셧다운으로 손실",
    dataStatus: "PLC 데이터 미구축, 온도/진동 센서 도입 예정 단계",
    aiNeed: 3
  }
];

export const sampleWorkflowSummary = "가장 시급하며 AI 도입 가능성이 높은 핵심 업무는 '완제품 외관 검사' 공정으로, 기존 이미지 불량 자료가 확보되어 있어Vision AI 기술과 연계한 맞춤형 AI 활용 훈련 로드맵 작성이 최적의 솔루션으로 진단됩니다.";

export interface CompetencyRow {
  id: string;
  name: string;
  definition: string;
  knowledge: string;
  skill: string;
  attitude: string;
}

export const sampleCompetencyRows: CompetencyRow[] = [
  {
    id: "cr1",
    name: "AI 비전 알고리즘 기본 활용",
    definition: "Vision AI(YOLOv8 등)와 기초 이미지 처리 라이브러리를 활용해 제품 스크래치 유무를 식별하고 정합성을 체크할 수 있는 기술",
    knowledge: "합성곱 신경망(CNN) 기초 개념, 이미지 라벨링 기법, 파이썬 OpenCV 기본 문법",
    skill: "Roboflow를 활용한 이미지 어노테이션, YOLO 오픈소스 전이 학습 가동",
    attitude: "품질 판정 오차 최소화를 위한 분석적 태도, 데이터 무결성 준수"
  },
  {
    id: "cr2",
    name: "품질 검사 AI 데이터 전처리",
    definition: "Vision 검사 장비에서 유입되는 다량의 이미지 파일을 품질 기준에 맞춰 정형화하고 AI 학습용 구조화 폴더에 적재하는 직무 능력",
    knowledge: "이미지 포맷별 압축률, 데이터 증강(Augment) 파이프라인, 클래스 불균형 해소 전략",
    skill: "파이썬 스크립트를 통한 이미지 크기 표준화 및 밝기 보정 자동 처리",
    attitude: "원천 품질 데이터 보안 규정 준수, 세밀한 데이터 검토 주의력"
  }
];

export const sampleNcsUseMethod = "선정된 과업에 맞춤 적용하기 위해 '정보기술' 분류의 '빅데이터 분석' 및 '인공지능 서비스' NCS 개발 훈련 기준의 능력단위를 참조 융합하여, 당사 특화 교육과정(파이썬 기초 + 이미지 전처리 + Vision AI 전이학습 프로젝트)을 설계합니다.";
