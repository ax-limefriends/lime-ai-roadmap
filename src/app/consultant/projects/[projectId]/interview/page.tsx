"use client";

import { useState, useRef, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { 
  Sparkles, 
  ChevronDown, 
  Folder, 
  Compass,
  FileCheck,
  Save,
  ArrowLeft,
  Trash2,
  LayoutDashboard,
  FileText,
  FileSpreadsheet,
  FileCode,
  Edit2,
  Upload,
  X,
  Mic,
  CheckSquare,
  Square,
  Library
} from "lucide-react";
import { 
  roadmapInterviewSteps, 
  sampleActivityRows, 
  ActivityRow,
  sampleDemandAnalysisRows,
  DemandAnalysisRow,
  sampleWorkflowAnalysisRows,
  WorkflowAnalysisRow,
  sampleWorkflowSummary,
  sampleCompetencyRows,
  CompetencyRow,
  sampleNcsUseMethod
} from "@/data/roadmapTestData";

export default function ProjectInterviewWizardPage() {
  const { data: session } = useSession();
  const params = useParams();
  const projectId = params?.projectId as string;
  
  // 1. 드롭다운 및 메뉴 상태
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const workspaceRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // 2. 폼 필드 상태
  const [companyName, setCompanyName] = useState(projectId === "p2" ? "(주)정임SG" : "(주)케토그림");
  const [industry, setIndustry] = useState("제조/생산");
  const [scale, setScale] = useState("소기업");
  
  // 1~9단계 입력값 관리
  const [activeStep, setActiveStep] = useState<number>(1);
  const [stepContents, setStepContents] = useState<{ [key: number]: string }>({
    1: ""
  });

  // 2단계 (주요 활동) 동적 테이블 상태 관리
  const [activityRows, setActivityRows] = useState<ActivityRow[]>([
    {
      id: "ar_init1",
      datetime: "",
      content: "",
      method: "대면",
      pmName: "",
      expertName: ""
    }
  ]);

  // 3단계 (수립 주요 결과) 전용 상태 관리
  const [companyAiLevel, setCompanyAiLevel] = useState<string>("");
  const [selectedTasks, setSelectedTasks] = useState<string>("");

  // 4단계 (HRD지원 PDF) 전용 상태 관리
  const [hrdPdfName, setHrdPdfName] = useState<string>("");
  const [hrdSummary, setHrdSummary] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 5단계 (기업 요구분석) 전용 상태 관리
  const [demandAnalysisRows, setDemandAnalysisRows] = useState<DemandAnalysisRow[]>([
    { id: "dar_init1", category: "기업 현황", content: "", note: "" },
    { id: "dar_init2", category: "주요 문제", content: "", note: "" },
    { id: "dar_init3", category: "추진 의지", content: "", note: "" },
    { id: "dar_init4", category: "기대 성과", content: "", note: "" }
  ]);

  // 6단계 (과업·워크플로우 분석) 전용 상태 관리
  const [workflowAnalysisRows, setWorkflowAnalysisRows] = useState<WorkflowAnalysisRow[]>([
    { id: "war_init1", job: "", task: "", asis: "", problem: "", dataStatus: "", aiNeed: 3 }
  ]);
  const [workflowSummary, setWorkflowSummary] = useState<string>("");
  const [additionalPdfName, setAdditionalPdfName] = useState<string>("");
  const additionalPdfInputRef = useRef<HTMLInputElement>(null);

  // 7단계 (훈련대상 과업) 전용 상태 관리
  const [targetTask, setTargetTask] = useState<string>("");
  const [selectionReason, setSelectionReason] = useState<string>("");
  const [effectAsIs, setEffectAsIs] = useState<string>("");
  const [effectToBe, setEffectToBe] = useState<string>("");

  // 8단계 (역량 모델링) 전용 상태 관리
  const [competencyRows, setCompetencyRows] = useState<CompetencyRow[]>([
    { id: "cr_init1", name: "", definition: "", knowledge: "", skill: "", attitude: "" }
  ]);
  const [ncsUseType, setNcsUseType] = useState<string>("NCS 미활용");
  const [ncsUseMethod, setNcsUseMethod] = useState<string>("");

  // 9단계 (인터뷰 STT) 전용 상태 관리
  const [sttFileName, setSttFileName] = useState<string>("");
  const [sttText, setSttText] = useState<string>("");

  // 최종 리포트 생성 여부 상태
  const [isGenerated, setIsGenerated] = useState<boolean>(false);
  const [isExampleExpanded, setIsExampleExpanded] = useState<boolean>(true);
  const [isLibraryOpen, setIsLibraryOpen] = useState<boolean>(false);
  const libraryRef = useRef<HTMLDivElement>(null);

  // 9단계 (인터뷰 STT) 파일 입력 Ref 및 핸들러
  const sttFileInputRef = useRef<HTMLInputElement>(null);
  
  const handleSttFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.name.toLowerCase().endsWith(".txt")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const text = event.target?.result as string;
          setSttText(text);
          setSttFileName(file.name);
          showToast(`'${file.name}' 파일이 정상 업로드되어 텍스트 전문이 연동되었습니다.`);
        };
        reader.readAsText(file);
      } else {
        showToast("txt 형식의 파일만 업로드할 수 있습니다.");
      }
    }
  };

  // 아코디언 및 알림 메시지 상태
  const [isNoticeExpanded, setIsNoticeExpanded] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // 외부 클릭 시 드롭다운 닫기
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (workspaceRef.current && !workspaceRef.current.contains(event.target as Node)) {
        setIsWorkspaceOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (libraryRef.current && !libraryRef.current.contains(event.target as Node)) {
        setIsLibraryOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 4단계 파일 업로드 핸들러
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.name.toLowerCase().endsWith(".pdf")) {
        setHrdPdfName(file.name);
        setHrdSummary("종합 진단 결과 'AI 기초형(Level 2)' 수준으로 판정됨. 데이터 집계 및 수집 자동화 단계는 양호하나 분석 알고리즘 활용 능력이 부족하여 이를 보완하기 위한 전사 실무 교육 훈련 로드맵 설계가 긴급히 필요함.");
        showToast(`'${file.name}' 보고서가 성공적으로 업로드되어 본문 텍스트가 자동 추출되었습니다.`);
      } else {
        showToast("PDF 형식의 파일만 업로드할 수 있습니다.");
      }
    }
  };

  // 6단계 추가 PDF 업로드 핸들러
  const handleAdditionalPdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.name.toLowerCase().endsWith(".pdf")) {
        setAdditionalPdfName(file.name);
        showToast(`'${file.name}' 파일이 추가 내부 자료로 정상 첨부되었습니다.`);
      } else {
        showToast("PDF 형식의 파일만 업로드할 수 있습니다.");
      }
    }
  };

  // 2단계 행 수정 핸들러
  const handleRowFieldChange = (id: string, field: keyof ActivityRow, value: string) => {
    setActivityRows(prevRows => 
      prevRows.map(row => 
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };

  // 2단계 행 추가 핸들러
  const handleAddRow = () => {
    const newRow: ActivityRow = {
      id: `ar_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      datetime: "",
      content: "",
      method: "대면",
      pmName: "",
      expertName: ""
    };
    setActivityRows([...activityRows, newRow]);
  };

  // 2단계 행 삭제 핸들러
  const handleDeleteRow = (id: string) => {
    if (activityRows.length <= 1) return;
    setActivityRows(activityRows.filter(row => row.id !== id));
  };

  // 5단계 요구분석 테이블 수정 핸들러
  const handleDemandFieldChange = (id: string, field: keyof DemandAnalysisRow, value: string) => {
    setDemandAnalysisRows(prevRows => 
      prevRows.map(row => 
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };

  // 6단계 과업분석 테이블 수정 핸들러
  const handleWorkflowFieldChange = (id: string, field: keyof WorkflowAnalysisRow, value: any) => {
    setWorkflowAnalysisRows(prevRows => 
      prevRows.map(row => 
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };

  // 6단계 행 추가 핸들러
  const handleWorkflowAddRow = () => {
    const newRow: WorkflowAnalysisRow = {
      id: `war_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      job: "",
      task: "",
      asis: "",
      problem: "",
      dataStatus: "",
      aiNeed: 3
    };
    setWorkflowAnalysisRows([...workflowAnalysisRows, newRow]);
  };

  // 6단계 행 삭제 핸들러
  const handleWorkflowDeleteRow = (id: string) => {
    if (workflowAnalysisRows.length <= 1) return;
    setWorkflowAnalysisRows(workflowAnalysisRows.filter(row => row.id !== id));
  };

  // 8단계 역량분석 테이블 수정 핸들러
  const handleCompetencyFieldChange = (id: string, field: keyof CompetencyRow, value: string) => {
    setCompetencyRows(prevRows => 
      prevRows.map(row => 
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };

  // 8단계 행 추가 핸들러
  const handleCompetencyAddRow = () => {
    const newRow: CompetencyRow = {
      id: `cr_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      name: "",
      definition: "",
      knowledge: "",
      skill: "",
      attitude: ""
    };
    setCompetencyRows([...competencyRows, newRow]);
  };

  // 8단계 행 삭제 핸들러
  const handleCompetencyDeleteRow = (id: string) => {
    if (competencyRows.length <= 1) return;
    setCompetencyRows(competencyRows.filter(row => row.id !== id));
  };

  // 로드맵 생성 완료 핸들러 (Overview 화면 전환)
  const handleGenerateRoadmap = () => {
    setIsGenerated(true);
    showToast("수립된 인터뷰 양식을 기반으로 AI 코칭 로드맵 생성이 성공적으로 완료되었습니다! (결과 요약으로 이동)");
  };

  // 문서 다운로드 핸들러
  const downloadReportFile = (type: "pdf" | "excel" | "hwpx") => {
    let content = "";
    let filename = "";
    let mimeType = "";

    const timestamp = new Date().toISOString().slice(0, 10);
    const safeCompanyName = companyName.replace(/[/\\?%*:|"<>]/g, "");

    if (type === "pdf") {
      filename = `${safeCompanyName}_AI_훈련_로드맵_보고서_${timestamp}.pdf`;
      mimeType = "application/pdf";
      
      content = `%PDF-1.4\n%...\n` +
                `==================================================\n` +
                `     [KPC AI ROADMAP CONSULTING OVERVIEW REPORT]   \n` +
                `==================================================\n` +
                `대상 기업: ${companyName}\n` +
                `업종: ${industry}\n` +
                `규모: ${scale}\n` +
                `보고서 생성일: ${timestamp}\n\n` +
                `1. AI 수립 필요성:\n${stepContents[1] || "작성 내용 없음"}\n\n` +
                `2. 컨설팅 수행 차수별 활동 요약:\n`;
      activityRows.forEach((row, idx) => {
        content += ` - ${idx + 1}차 일시: ${row.datetime || "-"} | 내용: ${row.content || "-"} | 방법: ${row.method} | PM: ${row.pmName || "-"} / 전문가: ${row.expertName || "-"}\n`;
      });
      content += `\n3. AI 역량 수준 진단 결과:\n` +
                 ` - 수준: ${companyAiLevel || "작성 내용 없음"}\n` +
                 ` - 선정 주요 과업: ${selectedTasks || "작성 내용 없음"}\n\n` +
                 `4. HRD 진단 보고서 연동 요약:\n${hrdSummary || "첨부 내역 없음"}\n\n` +
                 `5. 훈련대상 핵심 과업 (Task):\n` +
                 ` - 선정 과업명: ${targetTask || "작성 내용 없음"}\n` +
                 ` - 선정 구체적 사유: ${selectionReason || "작성 내용 없음"}\n` +
                 ` - 기대 효과 현행 (As-Is): ${effectAsIs || "작성 내용 없음"}\n` +
                 ` - 기대 효과 개선 (To-Be): ${effectToBe || "작성 내용 없음"}\n\n` +
                 `6. NCS 활용 방법:\n` +
                 ` - NCS 활용 유형: ${ncsUseType || "작성 내용 없음"}\n` +
                 ` - 매핑 설계안: ${ncsUseMethod || "작성 내용 없음"}\n\n` +
                 `7. 녹음 원본 녹취 요약:\n${sttText || "내역 없음"}\n`;
    } else if (type === "excel") {
      filename = `${safeCompanyName}_역량모델링_리포트_${timestamp}.csv`;
      mimeType = "text/csv;charset=utf-8;";
      
      content = "\uFEFF"; // UTF-8 BOM
      content += `기업 기본 정보\n`;
      content += `기업명,${companyName}\n`;
      content += `업종,${industry}\n`;
      content += `규모,${scale}\n\n`;
      content += `역량 모델링 리스트\n`;
      content += `역량명,역량 정의 (수행준거),지식 (학습·업무지식),기술 (기능),태도\n`;
      competencyRows.forEach(row => {
        content += `"${row.name.replace(/"/g, '""')}","${row.definition.replace(/"/g, '""')}","${row.knowledge.replace(/"/g, '""')}","${row.skill.replace(/"/g, '""')}","${row.attitude.replace(/"/g, '""')}"\n`;
      });
    } else if (type === "hwpx") {
      filename = `${safeCompanyName}_NCS_훈련기준_설계서_${timestamp}.hwpx`;
      mimeType = "application/zip";
      
      content = `[HWPX VIRTUAL DOCUMENT LOGIC]\n` +
                `==================================================\n` +
                `     KPC 기업 맞춤형 AI 훈련 로드맵 NCS 설계서     \n` +
                `==================================================\n` +
                `* 대상 기업: ${companyName}\n` +
                `* 업종: ${industry} / 규모: ${scale}\n\n` +
                `[NCS 분류 체계 활용 설계]\n` +
                `* NCS 활용 타입: ${ncsUseType || "미활용"}\n` +
                `* 세부 활용 설계 내용:\n${ncsUseMethod || "작성 내용 없음"}\n\n` +
                `==================================================\n` +
                `[지식/기술/태도 역량 프로필 요약]\n`;
      competencyRows.forEach((row, idx) => {
        content += ` ${idx + 1}. 역량명: ${row.name || "미지정"}\n` +
                   `   - 수행 정의: ${row.definition || "-"}\n` +
                   `   - 지식(K): ${row.knowledge || "-"}\n` +
                   `   - 기술(S): ${row.skill || "-"}\n` +
                   `   - 태도(A): ${row.attitude || "-"}\n\n`;
      });
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`${type.toUpperCase()} 리포트 문서 다운로드가 시작되었습니다!`);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const userName = session?.user?.name || "이창민";
  const userEmail = session?.user?.email || "bobos.digion@limefriends.com";
  const userInitial = userName.substring(0, 1);

  // 현재 활성 스텝 사양 추출 (9단계)
  const currentStepSpec = roadmapInterviewSteps.find(s => s.step === activeStep) || roadmapInterviewSteps[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-lime-brand-500 selection:text-slate-950">
      
      {/* 1. 글로벌 네비게이션 바 */}
      <header className="border-b border-slate-900 bg-slate-900/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 hover:opacity-85 transition-opacity cursor-pointer">
              <div className="p-2 bg-lime-brand-500/10 rounded-lg border border-lime-brand-500/20">
                <Sparkles className="w-4 h-4 text-lime-brand-400" />
              </div>
              <span className="font-extrabold tracking-tight text-white text-sm md:text-base">KPC AI ROADMAP</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-400">
              <Link href="/consultant/notices" className="hover:text-slate-100 transition-colors flex items-center gap-1 py-1.5">공지사항</Link>
              
              <div className="relative" ref={workspaceRef}>
                <button 
                  onClick={() => setIsWorkspaceOpen(!isWorkspaceOpen)}
                  className="text-lime-brand-400 font-bold transition-colors flex items-center gap-1 cursor-pointer py-1.5"
                >
                  <span>워크스페이스</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {isWorkspaceOpen && (
                  <div className="absolute top-8 left-0 w-48 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-xl shadow-2xl p-1.5 space-y-0.5 animate-slide-in">
                    <Link href="/consultant/home" className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all">
                      <LayoutDashboard className="w-3.5 h-3.5 text-slate-500" />
                      <span>대시보드</span>
                    </Link>
                    <Link href="/consultant/projects" className="flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-lime-brand-400 bg-lime-brand-500/10 rounded-lg transition-all text-left">
                      <Folder className="w-3.5 h-3.5 text-lime-brand-400" />
                      <span>담당 프로젝트</span>
                    </Link>
                    <Link href="/consultant/test-roadmap" className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all text-left">
                      <Compass className="w-3.5 h-3.5 text-slate-500" />
                      <span>로드맵 테스트</span>
                    </Link>
                    <Link href="/consultant/test-pbl" className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all text-left">
                      <FileCheck className="w-3.5 h-3.5 text-slate-500" />
                      <span>PBL 테스트</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Library Dropdown */}
              <div className="relative" ref={libraryRef}>
                <button 
                  onClick={() => setIsLibraryOpen(!isLibraryOpen)}
                  className="hover:text-slate-100 font-medium transition-colors flex items-center gap-1 cursor-pointer py-1.5 bg-transparent border-0"
                >
                  <span>라이브러리</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isLibraryOpen ? "rotate-180 text-lime-brand-400" : ""}`} />
                </button>

                {isLibraryOpen && (
                  <div className="absolute top-8 left-0 w-48 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-xl shadow-2xl p-1.5 space-y-0.5 animate-slide-in">
                    <Link href="/consultant/gallery" className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all text-left">
                      <Library className="w-3.5 h-3.5 text-slate-500" />
                      <span>로드맵·PBL 갤러리</span>
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 bg-slate-900/60 hover:bg-slate-900 border border-slate-800/60 pl-3.5 pr-2.5 py-1.5 rounded-full transition-all cursor-pointer group"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-lime-brand-500 to-emerald-600 text-slate-950 flex items-center justify-center font-bold text-xs shadow-md shrink-0">
                  {userInitial}
                </div>
                <div className="hidden md:flex flex-col text-left">
                  <span className="text-xs font-bold text-slate-200 leading-none">{userName}</span>
                  <span className="text-[10px] text-slate-500 block truncate max-w-[120px]">{userEmail}</span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>
              {isProfileOpen && (
                <div className="absolute top-12 right-0 w-52 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-xl shadow-2xl p-1.5 space-y-1 animate-slide-in">
                  <Link href="/dashboard" className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all">교육생 뷰 전환</Link>
                  <button onClick={() => signOut({ callbackUrl: "/" })} className="w-full text-left px-3 py-2 text-xs text-rose-455 hover:bg-slate-800/60 rounded-lg transition-all">로그아웃</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Toast Alert Box */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border-l-4 border-lime-brand-500 text-slate-200 px-5 py-3.5 rounded-r-xl shadow-2xl animate-slide-in flex items-center gap-3 max-w-sm border border-slate-850">
          <Sparkles className="w-5 h-5 text-lime-brand-400 animate-pulse flex-shrink-0" />
          <span className="text-xs font-semibold leading-tight">{toastMessage}</span>
        </div>
      )}

      {/* 2. 메인 바디 영역 */}
      {isGenerated ? (
        /* 최종 결과 보고서 Overview 화면 */
        <main className="max-w-7xl mx-auto px-6 py-8 space-y-6 relative z-10 animate-fade-in">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6">
            <div className="space-y-2">
              <button 
                onClick={() => setIsGenerated(false)} 
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-355 transition-colors font-semibold cursor-pointer bg-transparent border-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>편집 모드로 돌아가기</span>
              </button>
              
              <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                AI 훈련 로드맵 수립 결과 보고서 <span className="text-lime-brand-400 text-lg font-bold ml-2">(Overview)</span>
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button onClick={() => downloadReportFile("pdf")} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-300 transition-all cursor-pointer shadow-md">
                <FileText className="w-4 h-4" />
                <span>PDF 다운로드</span>
              </button>
              <button onClick={() => downloadReportFile("excel")} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 text-emerald-300 transition-all cursor-pointer shadow-md">
                <FileSpreadsheet className="w-4 h-4" />
                <span>Excel 다운로드</span>
              </button>
              <button onClick={() => downloadReportFile("hwpx")} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 text-blue-300 transition-all cursor-pointer shadow-md">
                <FileCode className="w-4 h-4" />
                <span>HWPX 다운로드</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-900/30 border border-slate-900 rounded-2xl p-5 text-xs">
            <div className="space-y-1">
              <span className="text-slate-500 font-bold block">대상 기업</span>
              <span className="text-slate-200 font-extrabold text-sm block">{companyName}</span>
            </div>
            <div className="space-y-1 border-t md:border-t-0 md:border-l border-slate-900 pt-3 md:pt-0 md:pl-5">
              <span className="text-slate-500 font-bold block">업종 분류</span>
              <span className="text-slate-200 font-extrabold text-sm block">{industry}</span>
            </div>
            <div className="space-y-1 border-t md:border-t-0 md:border-l border-slate-900 pt-3 md:pt-0 md:pl-5">
              <span className="text-slate-500 font-bold block">기업 규모</span>
              <span className="text-slate-200 font-extrabold text-sm block">{scale}</span>
            </div>
            <div className="space-y-1 border-t md:border-t-0 md:border-l border-slate-900 pt-3 md:pt-0 md:pl-5">
              <span className="text-slate-500 font-bold block">진단 역량 수준</span>
              <span className="text-blue-400 font-extrabold text-sm block">{companyAiLevel || "미지정"}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-slate-900/40 border border-slate-900 rounded-3xl p-6 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <span className="w-1.5 h-3 bg-lime-brand-500 rounded-full" />
                I-1. AI 교육 로드맵 수립 필요성
              </h3>
              <p className="text-xs text-slate-350 leading-relaxed whitespace-pre-line font-medium bg-slate-950/40 p-4 rounded-xl border border-slate-900">
                {stepContents[1] || "작성된 수립 필요성 설명이 없습니다."}
              </p>
            </div>

            <div className="lg:col-span-5 bg-slate-900/40 border border-slate-900 rounded-3xl p-6 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <span className="w-1.5 h-3 bg-lime-brand-500 rounded-full" />
                I-2. 주요 컨설팅 수행 활동
              </h3>
              <div className="overflow-hidden border border-slate-900 rounded-xl">
                <table className="w-full text-left text-[11px] text-slate-400 border-collapse">
                  <thead className="bg-slate-950/80 font-bold text-slate-550 border-b border-slate-900">
                    <tr>
                      <th className="px-3 py-2 text-center w-12">차수</th>
                      <th className="px-3 py-2">수행 내용</th>
                      <th className="px-3 py-2 w-16">방법</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900/60 font-medium bg-slate-950/10">
                    {activityRows.map((row, idx) => (
                      <tr key={row.id}>
                        <td className="px-3 py-2.5 text-center font-bold text-slate-300">{idx + 1}차</td>
                        <td className="px-3 py-2.5 truncate max-w-[200px]">{row.content || "(미입력)"}</td>
                        <td className="px-3 py-2.5 text-slate-400">{row.method}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {hrdSummary && (
            <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <span className="w-1.5 h-3 bg-lime-brand-500 rounded-full" />
                II-1. HRD이음 AI역량 진단 분석 결과 (PDF 추출 요약)
              </h3>
              <p className="text-xs text-slate-350 leading-relaxed font-semibold bg-slate-950/60 p-4.5 rounded-xl border border-slate-900 whitespace-pre-line">
                {hrdSummary}
              </p>
            </div>
          )}

          <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 space-y-4">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <span className="w-1.5 h-3 bg-lime-brand-500 rounded-full" />
              II-2. 기업 핵심 요구사항
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {demandAnalysisRows.map((row) => (
                <div key={row.id} className="bg-slate-950/30 border border-slate-900 rounded-xl p-3.5 space-y-1">
                  <span className="text-[10px] font-extrabold text-blue-400">{row.category}</span>
                  <p className="text-slate-300 leading-relaxed font-semibold">{row.content || "(내용 없음)"}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 space-y-4">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <span className="w-1.5 h-3 bg-lime-brand-500 rounded-full" />
              II-3. 식별 직무 과업 및 As-Is 분석
            </h3>
            <div className="overflow-x-auto border border-slate-900 rounded-xl">
              <table className="w-full text-left text-[11px] text-slate-400 border-collapse min-w-[700px]">
                <thead className="bg-slate-950/80 font-bold text-slate-550 border-b border-slate-900">
                  <tr>
                    <th className="px-3 py-2 w-24">직무</th>
                    <th className="px-3 py-2 w-28">식별 과업 (Task)</th>
                    <th className="px-3 py-2">현행 방식 (As-Is)</th>
                    <th className="px-3 py-2 w-20 text-center">AI 필요도</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/60 font-medium bg-slate-950/10">
                  {workflowAnalysisRows.map((row) => (
                    <tr key={row.id}>
                      <td className="px-3 py-2.5 font-bold text-slate-200">{row.job || "-"}</td>
                      <td className="px-3 py-2.5 text-slate-300 font-bold">{row.task || "-"}</td>
                      <td className="px-3 py-2.5 text-slate-450 truncate max-w-[200px]">{row.asis || "-"}</td>
                      <td className="px-3 py-2.5 text-center font-bold text-amber-500">{row.aiNeed}점</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {workflowSummary && (
              <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-900 text-xs text-slate-400 leading-relaxed font-semibold">
                {workflowSummary}
              </div>
            )}
          </div>

          <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 space-y-6">
            <h3 className="text-sm font-black text-white">II-4. 최종 선정 훈련대상 과업: <strong className="text-lime-brand-400">{targetTask || "미지정"}</strong></h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
              <div className="bg-slate-950/30 border border-slate-900 rounded-2xl p-4.5 space-y-2">
                <span className="text-[10px] text-slate-500 block">선정 사유</span>
                <p className="text-slate-355 font-semibold leading-relaxed">{selectionReason || "-"}</p>
              </div>
              <div className="bg-slate-950/30 border border-slate-900 rounded-2xl p-4.5 space-y-2">
                <span className="text-[10px] text-slate-500 block">현행 (As-Is)</span>
                <p className="text-slate-355 font-semibold leading-relaxed">{effectAsIs || "-"}</p>
              </div>
              <div className="bg-slate-950/30 border border-slate-900 rounded-2xl p-4.5 space-y-2">
                <span className="text-[10px] text-slate-500 block">개선 (To-Be)</span>
                <p className="text-slate-355 font-semibold leading-relaxed">{effectToBe || "-"}</p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-900">
              <h4 className="text-xs font-extrabold text-slate-450 uppercase tracking-wider">III-1. 요구 역량 모델링 결과 (KSA)</h4>
              <div className="overflow-x-auto border border-slate-900 rounded-2xl bg-slate-950/20">
                <table className="w-full text-left text-xs text-slate-400 border-collapse min-w-[900px]">
                  <thead className="bg-slate-950/80 font-bold border-b border-slate-900">
                    <tr>
                      <th className="px-4 py-3 w-48 text-slate-500">역량명</th>
                      <th className="px-4 py-3 w-60 text-slate-500">역량 정의</th>
                      <th className="px-4 py-3 text-center text-slate-500 border-l border-slate-900 w-52">지식 (K)</th>
                      <th className="px-4 py-3 text-center text-slate-500 border-l border-slate-900 w-52">기술 (S)</th>
                      <th className="px-4 py-3 text-center text-slate-500 border-l border-slate-900 w-52">태도 (A)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900/60 font-medium">
                    {competencyRows.map((row) => (
                      <tr key={row.id} className="align-top hover:bg-slate-900/5 transition-colors">
                        <td className="px-4 py-3.5 font-bold text-slate-200">{row.name}</td>
                        <td className="px-4 py-3.5 text-slate-355 leading-relaxed">{row.definition}</td>
                        <td className="px-4 py-3.5 border-l border-slate-900 text-slate-400 text-[11px]">{row.knowledge}</td>
                        <td className="px-4 py-3.5 border-l border-slate-900 text-slate-400 text-[11px]">{row.skill}</td>
                        <td className="px-4 py-3.5 border-l border-slate-900 text-slate-400 text-[11px]">{row.attitude}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4 border-t border-slate-900 text-xs">
              <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900">
                <span className="text-[10px] text-slate-550 block mb-1">NCS 활용 유형</span>
                <span className="text-lime-brand-400 font-bold block">{ncsUseType}</span>
              </div>
              <div className="md:col-span-3 bg-slate-950/40 p-4 rounded-xl border border-slate-900">
                <span className="text-[10px] text-slate-550 block mb-1">
                  {ncsUseType === "NCS 활용" ? "NCS 활용 방법" : "역량별 도출 방법"}
                </span>
                <p className="text-slate-300 leading-relaxed font-semibold">{ncsUseMethod}</p>
              </div>
            </div>
          </div>

          {sttText && (
            <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <span className="w-1.5 h-3 bg-lime-brand-500 rounded-full" />
                III-3. 현장 인터뷰 녹취록 분석 (STT 전문)
              </h3>
              <p className="text-xs text-slate-350 leading-relaxed font-semibold bg-slate-950/60 p-4.5 rounded-xl border border-slate-900 whitespace-pre-line">
                {sttText}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between pt-4">
            <button onClick={() => setIsGenerated(false)} className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-xs font-bold border border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-900/60 cursor-pointer bg-transparent">
              <Edit2 className="w-3.5 h-3.5 text-lime-brand-400" />
              <span>편집기 복귀</span>
            </button>
            <button onClick={() => showToast("정식 로드맵이 최종 전송되었습니다.")} className="px-6 py-2.5 rounded-xl text-xs font-extrabold bg-lime-brand-500 text-slate-950 hover:bg-lime-brand-400 transition-all cursor-pointer">
              로드맵 확정 및 전송
            </button>
          </div>
        </main>
      ) : (
        /* 1~9단계 입력 마법사 화면 */
        <main className="max-w-7xl mx-auto px-6 py-8 space-y-6 relative z-10 animate-fade-in">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <button 
                onClick={() => window.history.back()} 
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-350 transition-colors font-semibold cursor-pointer bg-transparent border-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>담당 프로젝트 상세로 돌아가기</span>
              </button>
              
              <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">AI훈련로드맵 인터뷰</h1>
              <p className="text-slate-400 text-xs mt-0.5 font-semibold">
                산업공 양식 8개 필과 선택 항목인 STT 전부를 포함해 총 9개 스텝으로 진행합니다.
              </p>
            </div>
          </div>

          {/* 스텝 바 */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-6 overflow-x-auto shadow-md">
            <div className="flex items-center justify-between min-w-[960px] relative px-4">
              <div className="absolute top-4.5 left-8 right-8 h-0.5 bg-slate-850 z-0" />
              <div className="absolute top-4.5 left-8 h-0.5 bg-blue-500 transition-all duration-300 z-0" style={{ width: `${((activeStep - 1) / 8) * 98}%` }} />
              {roadmapInterviewSteps.map((s) => (
                <button key={s.step} onClick={() => setActiveStep(s.step)} className="flex flex-col items-center gap-2.5 relative z-10 cursor-pointer focus:outline-none w-[90px] group">
                  <div className={`w-9.5 h-9.5 rounded-full border-2 flex items-center justify-center text-xs font-extrabold transition-all ${activeStep === s.step ? "bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-500/30 scale-105" : "bg-slate-900 border-slate-850 text-slate-500 hover:border-slate-700"}`}>{s.step}</div>
                  <span className={`text-[10px] font-bold text-center leading-tight whitespace-nowrap ${activeStep === s.step ? "text-blue-400" : "text-slate-500"}`}>{s.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 작성 폼 영역 */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            
            {/* 스텝 헤더 및 배지 렌더링 */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-900 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black text-white">{currentStepSpec.code}</h2>
                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase tracking-wider animate-pulse">
                    {activeStep === 4 ? "PDF 첨부" : activeStep === 8 ? "인터뷰 입력 → 결과 페이지" : "인터뷰 입력"}
                  </span>
                </div>
                <p className="text-slate-400 text-xs md:text-sm font-semibold">{currentStepSpec.guide}</p>
              </div>
            </div>

            {/* 조건부 입력 양식 */}
            {activeStep === 1 ? (
              <textarea 
                value={stepContents[1] || ""} 
                onChange={(e) => setStepContents({ ...stepContents, 1: e.target.value })} 
                placeholder="수립 필요성을 자유롭게 기술하세요..." 
                className="w-full bg-slate-950 border border-slate-850 rounded-2xl p-5 text-slate-100 text-xs font-semibold focus:outline-none focus:border-blue-500 transition-all placeholder-slate-700" 
                rows={6} 
              />
            ) : activeStep === 2 ? (
              <div className="space-y-4">
                <div className="overflow-x-auto border border-slate-800/80 rounded-2xl bg-slate-950/20">
                  <table className="w-full text-left text-xs text-slate-350 border-collapse min-w-[700px]">
                    <thead className="bg-slate-950/80 font-bold border-b border-slate-850">
                      <tr>
                        <th className="px-4 py-3 text-center w-16">수행 차수</th>
                        <th className="px-4 py-3 w-44">수행 일시</th>
                        <th className="px-4 py-3">수행 내용</th>
                        <th className="px-4 py-3 w-36">수행 방법</th>
                        <th className="px-4 py-3 text-center w-48" colSpan={2}>참석자</th>
                        <th className="px-4 py-3 w-12"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 font-medium">
                      {activityRows.map((row, idx) => (
                        <tr key={row.id} className="align-middle">
                          <td className="px-4 py-3 text-center font-bold text-slate-200">{idx + 1}차</td>
                          <td className="px-4 py-3"><textarea value={row.datetime} onChange={(e) => handleRowFieldChange(row.id, "datetime", e.target.value)} rows={2} className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2 text-xs text-slate-100 font-semibold focus:outline-none focus:border-blue-500" /></td>
                          <td className="px-4 py-3"><textarea value={row.content} onChange={(e) => handleRowFieldChange(row.id, "content", e.target.value)} rows={2} className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2 text-xs text-slate-100 font-semibold focus:outline-none focus:border-blue-500" /></td>
                          <td className="px-4 py-3">
                            <select value={row.method} onChange={(e) => handleRowFieldChange(row.id, "method", e.target.value as any)} className="w-full bg-slate-950 border border-slate-855 rounded-lg p-2.5 text-xs text-slate-355 font-semibold cursor-pointer focus:outline-none">
                              <option value="대면">대면</option>
                              <option value="비대면(화상회의)">비대면(화상회의)</option>
                              <option value="워크숍">워크숍</option>
                            </select>
                          </td>
                          <td className="px-4 py-3" colSpan={2}>
                            <div className="space-y-2 text-[10px] font-semibold">
                              <div className="flex items-center gap-1.5">
                                <span className="w-10 shrink-0 text-slate-400">PM</span>
                                <input 
                                  type="text" 
                                  value={row.pmName} 
                                  onChange={(e) => handleRowFieldChange(row.id, "pmName", e.target.value)} 
                                  className="bg-slate-950 border border-slate-850 rounded px-2 py-1 text-slate-200 w-24 focus:outline-none" 
                                />
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="w-10 shrink-0 text-slate-400">전문가</span>
                                <input 
                                  type="text" 
                                  value={row.expertName} 
                                  onChange={(e) => handleRowFieldChange(row.id, "expertName", e.target.value)} 
                                  className="bg-slate-950 border border-slate-850 rounded px-2 py-1 text-slate-200 w-24 focus:outline-none" 
                                />
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <button type="button" onClick={() => handleDeleteRow(row.id)} disabled={activityRows.length <= 1} className="p-1.5 border border-slate-850 rounded hover:border-rose-500/20 text-slate-500 hover:text-rose-400 cursor-pointer bg-transparent"><Trash2 className="w-3.5 h-3.5" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button type="button" onClick={handleAddRow} className="px-4.5 py-2 border border-dashed border-slate-800 rounded-xl text-xs font-bold text-slate-500 hover:border-slate-700 transition-colors cursor-pointer bg-transparent">+ 차수 추가</button>
              </div>
            ) : activeStep === 3 ? (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-355">기업 AI 역량 수준</h3>
                  <div className="flex flex-col gap-2">
                    {["초급 (AI기초형)", "중급 (AI탐구형)", "고급 (AI활용형·선도형)"].map((lvl) => (
                      <label key={lvl} className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-all ${companyAiLevel === lvl ? "border-blue-500 bg-blue-500/5 text-slate-100" : "border-slate-850 text-slate-550"}`}>
                        <input type="radio" value={lvl} checked={companyAiLevel === lvl} onChange={() => setCompanyAiLevel(lvl)} className="w-4 h-4 text-blue-600 focus:outline-none cursor-pointer" />
                        <span className="text-xs font-bold leading-none">{lvl}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-355">선정 과업</h3>
                  <textarea value={selectedTasks} onChange={(e) => setSelectedTasks(e.target.value)} className="w-full bg-slate-950 border border-slate-850 rounded-xl p-4 text-xs font-semibold text-slate-200 focus:outline-none focus:border-blue-500 placeholder-slate-700" rows={4} placeholder="선정된 주요 수립 과업을 입력해 주세요..." />
                </div>
              </div>
            ) : activeStep === 4 ? (
              /* HRD지원 PDF */
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-400">진단 보고서 PDF 파일 업로드</h3>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    accept=".pdf" 
                    className="hidden" 
                    onChange={handleFileChange} 
                  />
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border border-dashed border-slate-800 bg-slate-950/20 rounded-2xl p-7 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-950/30 hover:border-slate-700 transition-colors"
                  >
                    <Upload className="w-8 h-8 text-slate-500" />
                    <span className="text-xs text-slate-350 font-bold">PDF 파일을 드래그하거나 클릭하여 선택</span>
                    <span className="text-[10px] text-slate-500">허용: .pdf</span>
                    
                    {hrdPdfName && (
                      <div className="mt-3 flex items-center gap-2 bg-lime-brand-500/10 border border-lime-brand-500/20 px-3.5 py-1.5 rounded-lg" onClick={(e) => e.stopPropagation()}>
                        <FileText className="w-4 h-4 text-lime-brand-400" />
                        <span className="text-xs font-extrabold text-lime-brand-400">{hrdPdfName}</span>
                        <button type="button" onClick={() => setHrdPdfName("")} className="text-slate-500 hover:text-rose-400 ml-1 cursor-pointer bg-transparent border-0">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-400">추출 분석 내용 (자동 생성)</h3>
                  <textarea 
                    value={hrdSummary} 
                    onChange={(e) => setHrdSummary(e.target.value)} 
                    placeholder="PDF 업로드 시 텍스트 내용이 여기에 자동으로 채워지며 필요시 편집할 수 있습니다..." 
                    rows={5} 
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl p-4 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700" 
                  />
                </div>
              </div>
            ) : activeStep === 5 ? (
              /* 기업 요구분석 */
              <div className="overflow-x-auto border border-slate-800/80 rounded-2xl bg-slate-950/20">
                <table className="w-full text-left text-xs border-collapse min-w-[700px]">
                  <thead className="bg-slate-950/80 text-slate-400 font-bold border-b border-slate-850">
                    <tr><th className="px-4 py-3 w-24">구분</th><th className="px-4 py-3">확인 내용</th><th className="px-4 py-3 w-60">비고</th></tr>
                  </thead>
                  <tbody>
                    {demandAnalysisRows.map((row) => (
                      <tr key={row.id} className="align-top hover:bg-slate-900/10">
                        <td className="px-4 py-5 font-bold text-slate-200 text-center">{row.category}</td>
                        <td className="px-4 py-3">
                          <textarea 
                            value={row.content} 
                            onChange={(e) => handleDemandFieldChange(row.id, "content", e.target.value)} 
                            placeholder={`${row.category}을 서술하세요...`}
                            rows={3} 
                            className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-slate-100 font-semibold focus:outline-none focus:border-blue-500 transition-all placeholder-slate-700" 
                          />
                        </td>
                        <td className="px-4 py-3">
                          <textarea 
                            value={row.note} 
                            onChange={(e) => handleDemandFieldChange(row.id, "note", e.target.value)} 
                            placeholder="특이사항·예외 케이스 등 (선택)"
                            rows={3}
                            className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 transition-all placeholder-slate-700" 
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : activeStep === 6 ? (
              /* 과업·워크플로우 */
              <div className="space-y-6">
                <div className="overflow-x-auto border border-slate-850 rounded-2xl bg-slate-950/20">
                  <table className="w-full text-left text-xs min-w-[1000px] border-collapse">
                    <thead className="bg-slate-950/80 border-b border-slate-850 text-slate-400 font-bold">
                      <tr>
                        <th className="p-3.5">직무</th>
                        <th className="p-3.5">과업(Task)</th>
                        <th className="p-3.5">현행 방식 (As-Is)</th>
                        <th className="p-3.5">문제점</th>
                        <th className="p-3.5">데이터 발생 시점 / 보유 현황</th>
                        <th className="p-3.5 w-32 text-center">AI 필요도 (1~5)</th>
                        <th className="p-3.5 w-12"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {workflowAnalysisRows.map((row) => (
                        <tr key={row.id} className="align-top hover:bg-slate-900/10">
                          <td className="p-3"><textarea value={row.job} onChange={(e) => handleWorkflowFieldChange(row.id, "job", e.target.value)} placeholder="직무" rows={3} className="w-full bg-slate-950 border border-slate-850 p-2.5 text-xs rounded-lg text-slate-100 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700" /></td>
                          <td className="p-3"><textarea value={row.task} onChange={(e) => handleWorkflowFieldChange(row.id, "task", e.target.value)} placeholder="과업" rows={3} className="w-full bg-slate-950 border border-slate-850 p-2.5 text-xs rounded-lg text-slate-100 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700" /></td>
                          <td className="p-3"><textarea value={row.asis} onChange={(e) => handleWorkflowFieldChange(row.id, "asis", e.target.value)} placeholder="현행 수행방식" rows={3} className="w-full bg-slate-950 border border-slate-850 p-2.5 text-xs rounded-lg text-slate-100 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700" /></td>
                          <td className="p-3"><textarea value={row.problem} onChange={(e) => handleWorkflowFieldChange(row.id, "problem", e.target.value)} placeholder="문제점" rows={3} className="w-full bg-slate-950 border border-slate-850 p-2.5 text-xs rounded-lg text-slate-100 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700" /></td>
                          <td className="p-3"><textarea value={row.dataStatus} onChange={(e) => handleWorkflowFieldChange(row.id, "dataStatus", e.target.value)} placeholder="데이터 발생 시점/보유 현황" rows={3} className="w-full bg-slate-950 border border-slate-850 p-2.5 text-xs rounded-lg text-slate-100 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700" /></td>
                          <td className="p-3 text-center align-middle"><input type="number" min={1} max={5} value={row.aiNeed || 3} onChange={(e) => handleWorkflowFieldChange(row.id, "aiNeed", Number(e.target.value))} className="w-16 bg-slate-950 border border-slate-850 p-2 text-center text-slate-200 rounded-lg font-semibold focus:outline-none focus:border-blue-500" /></td>
                          <td className="p-3 text-center align-middle"><button type="button" onClick={() => handleWorkflowDeleteRow(row.id)} disabled={workflowAnalysisRows.length <= 1} className="p-1.5 border border-slate-850 rounded-lg hover:text-rose-400 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button type="button" onClick={handleWorkflowAddRow} className="px-4.5 py-2 border border-dashed border-slate-800 rounded-xl text-xs font-bold text-slate-500 hover:border-slate-750 transition-colors cursor-pointer">+ 행 추가</button>
                
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-400">분석내용</h3>
                  <textarea 
                    value={workflowSummary} 
                    onChange={(e) => setWorkflowSummary(e.target.value)} 
                    placeholder="과업·워크플로우 분석 결과에 대한 총평 및 시사점을 자유롭게 서술하세요..." 
                    rows={4} 
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl p-4 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 transition-all placeholder-slate-700" 
                  />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-400">추가 내부 자료 <span className="text-slate-500 font-medium">(선택·PDF)</span></h3>
                  <input 
                    type="file" 
                    ref={additionalPdfInputRef} 
                    accept=".pdf" 
                    className="hidden" 
                    onChange={handleAdditionalPdfChange} 
                  />
                  <div 
                    onClick={() => additionalPdfInputRef.current?.click()}
                    className="border border-dashed border-slate-800 bg-slate-950/20 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-950/30 hover:border-slate-700 transition-colors"
                  >
                    <Upload className="w-8 h-8 text-slate-500" />
                    <span className="text-xs text-slate-350 font-bold">PDF 파일을 드래그하거나 클릭하여 선택</span>
                    <span className="text-[10px] text-slate-500">허용: .pdf</span>
                    
                    {additionalPdfName && (
                      <div className="mt-2 flex items-center gap-2 bg-lime-brand-500/10 border border-lime-brand-500/20 px-3.5 py-1.5 rounded-lg" onClick={(e) => e.stopPropagation()}>
                        <FileText className="w-4 h-4 text-lime-brand-400" />
                        <span className="text-xs font-extrabold text-lime-brand-400">{additionalPdfName}</span>
                        <button type="button" onClick={() => setAdditionalPdfName("")} className="text-slate-500 hover:text-rose-450 ml-1 cursor-pointer">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : activeStep === 7 ? (
              /* 훈련대상 과업 */
              <div className="border border-slate-800/80 rounded-2xl bg-slate-950/20 divide-y divide-slate-855 text-xs font-semibold">
                <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] divide-slate-855 align-top">
                  <div className="bg-slate-950/80 px-5 py-5 font-bold text-slate-300 flex items-center">훈련대상 과업</div>
                  <div className="p-4 bg-slate-900/10">
                    <textarea 
                      value={targetTask} 
                      onChange={(e) => setTargetTask(e.target.value)} 
                      placeholder="훈련대상 과업명"
                      rows={2} 
                      className="w-full bg-slate-950 border border-slate-855 rounded-lg p-2.5 text-xs text-slate-100 font-semibold focus:outline-none focus:border-blue-500 transition-all placeholder-slate-700" 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] divide-slate-855 align-top">
                  <div className="bg-slate-950/80 px-5 py-5 font-bold text-slate-300 flex items-center">선정 사유</div>
                  <div className="p-4 bg-slate-900/10">
                    <textarea 
                      value={selectionReason} 
                      onChange={(e) => setSelectionReason(e.target.value)} 
                      placeholder="II-3 과업 분석을 기반으로 한 선정 사유"
                      rows={3} 
                      className="w-full bg-slate-950 border border-slate-855 rounded-lg p-2.5 text-xs text-slate-100 font-semibold focus:outline-none focus:border-blue-500 transition-all placeholder-slate-700" 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] divide-slate-855 align-top">
                  <div className="bg-slate-950/80 px-5 py-5 font-bold text-slate-300 flex items-center">기대 효과</div>
                  <div className="p-4 bg-slate-900/10 space-y-3">
                    <div className="flex gap-3 items-center">
                      <span className="w-20 shrink-0 text-slate-400">현행 (As-Is)</span>
                      <textarea 
                        value={effectAsIs} 
                        onChange={(e) => setEffectAsIs(e.target.value)} 
                        placeholder="현행 수행방식 (As-Is)"
                        rows={2} 
                        className="w-full bg-slate-950 border border-slate-855 rounded-lg p-2.5 text-xs text-slate-100 font-semibold focus:outline-none focus:border-blue-500 transition-all placeholder-slate-700" 
                      />
                    </div>
                    <div className="flex gap-3 items-center">
                      <span className="w-20 shrink-0 text-slate-400">개선 (To-Be)</span>
                      <textarea 
                        value={effectToBe} 
                        onChange={(e) => setEffectToBe(e.target.value)} 
                        placeholder="AI 도입·활용 훈련 후 개선 (To-Be)"
                        rows={2} 
                        className="w-full bg-slate-950 border border-slate-855 rounded-lg p-2.5 text-xs text-slate-100 font-semibold focus:outline-none focus:border-blue-500 transition-all placeholder-slate-700" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : activeStep === 8 ? (
              /* 역량 모델링 */
              <div className="space-y-6">
                <div className="overflow-x-auto border border-slate-855 rounded-2xl bg-slate-950/20">
                  <table className="w-full text-left text-xs min-w-[1000px] border-collapse">
                    <thead className="bg-slate-950/80 border-b border-slate-850 text-slate-400 font-bold">
                      <tr>
                        <th rowSpan={2} className="p-3.5 align-middle w-48">역량명</th>
                        <th rowSpan={2} className="p-3.5 align-middle w-60">역량 정의 (수행준거)</th>
                        <th colSpan={3} className="text-center p-3 border-l border-slate-850">필요 지식·기술·태도</th>
                        <th rowSpan={2} className="w-12 align-middle"></th>
                      </tr>
                      <tr className="border-t border-slate-850 text-[10px] text-slate-500 bg-slate-950/20">
                        <th className="p-2 text-center border-l border-slate-850 font-bold">지식<br/><span className="text-[9px] font-medium text-slate-500">(학습·업무지식)</span></th>
                        <th className="p-2 text-center font-bold">기술<br/><span className="text-[9px] font-medium text-slate-500">(기능)</span></th>
                        <th className="p-2 text-center font-bold">태도</th>
                      </tr>
                    </thead>
                    <tbody className="font-medium">
                      {competencyRows.map((row) => (
                        <tr key={row.id} className="align-top hover:bg-slate-900/10">
                          <td className="p-3"><textarea value={row.name} onChange={(e) => handleCompetencyFieldChange(row.id, "name", e.target.value)} placeholder="역량명" rows={3} className="w-full bg-slate-950 border border-slate-850 p-2.5 text-xs rounded-lg text-slate-100 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700" /></td>
                          <td className="p-3"><textarea value={row.definition} onChange={(e) => handleCompetencyFieldChange(row.id, "definition", e.target.value)} placeholder="역량 정의 (수행준거)" rows={3} className="w-full bg-slate-950 border border-slate-850 p-2.5 text-xs rounded-lg text-slate-100 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700" /></td>
                          <td className="p-3 border-l border-slate-850"><textarea value={row.knowledge} onChange={(e) => handleCompetencyFieldChange(row.id, "knowledge", e.target.value)} placeholder="필요 지식" rows={3} className="w-full bg-slate-950 border border-slate-850 p-2.5 text-xs rounded-lg text-slate-100 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700" /></td>
                          <td className="p-3 border-l border-slate-850"><textarea value={row.skill} onChange={(e) => handleCompetencyFieldChange(row.id, "skill", e.target.value)} placeholder="필요 기술" rows={3} className="w-full bg-slate-950 border border-slate-850 p-2.5 text-xs rounded-lg text-slate-100 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700" /></td>
                          <td className="p-3 border-l border-slate-850"><textarea value={row.attitude} onChange={(e) => handleCompetencyFieldChange(row.id, "attitude", e.target.value)} placeholder="필요 태도" rows={3} className="w-full bg-slate-950 border border-slate-850 p-2.5 text-xs rounded-lg text-slate-100 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700" /></td>
                          <td className="p-3 text-center align-middle"><button type="button" onClick={() => handleCompetencyDeleteRow(row.id)} disabled={competencyRows.length <= 1} className="p-1.5 border border-slate-850 rounded-lg hover:text-rose-400 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button type="button" onClick={handleCompetencyAddRow} className="px-4.5 py-2 border border-dashed border-slate-800 rounded-xl text-xs font-bold text-slate-500 hover:border-slate-750 transition-colors cursor-pointer">+ 역량 추가</button>
                
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-slate-400">NCS 활용 여부 (택1)</h3>
                  <div className="flex gap-6">
                    {["NCS 활용", "NCS 미활용"].map((type) => (
                      <button 
                        key={type} 
                        type="button"
                        onClick={() => setNcsUseType(type)} 
                        className="flex items-center gap-2.5 text-xs font-bold text-slate-300 hover:text-slate-100 transition-colors bg-transparent border-0 cursor-pointer"
                      >
                        {ncsUseType === type ? (
                          <CheckSquare className="w-5 h-5 text-blue-500 fill-blue-500/10" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-700" />
                        )}
                        <span>{type}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-400">
                    {ncsUseType === "NCS 활용" ? "NCS 활용 방법" : "역량별 도출 방법"}
                  </h3>
                  <textarea 
                    value={ncsUseMethod} 
                    onChange={(e) => setNcsUseMethod(e.target.value)} 
                    placeholder={
                      ncsUseType === "NCS 활용" 
                        ? "선정된 과업에 맞춤 적용하기 위해 NCS 분류 체계의 능력단위를 참조하여 훈련 로드맵을 설계하는 방안을 기술하세요..."
                        : "NCS 없이 역량을 어떻게 도출했는지 서술하세요..."
                    }
                    rows={4} 
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl p-4 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 transition-all placeholder-slate-700" 
                  />
                </div>
              </div>
            ) : (
              /* 9단계 인터뷰 STT 양식 */
              <div className="space-y-6">
                <input 
                  type="file" 
                  ref={sttFileInputRef} 
                  accept=".txt" 
                  className="hidden" 
                  onChange={handleSttFileChange} 
                />
                <div 
                  onClick={() => sttFileInputRef.current?.click()}
                  className="border border-dashed border-slate-800 bg-slate-950/20 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-slate-950/30 hover:border-slate-700 transition-colors animate-fade-in"
                >
                  <Upload className="w-6 h-6 text-slate-500" />
                  <span className="text-xs text-slate-350 font-bold">.txt 파일을 클릭하여 업로드 (최대 500KB)</span>
                  
                  {sttFileName && (
                    <div className="mt-3 flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-lg" onClick={(e) => e.stopPropagation()}>
                      <FileCode className="w-4 h-4 text-blue-400" />
                      <span className="text-xs font-extrabold text-blue-400">{sttFileName}</span>
                      <button type="button" onClick={() => { setSttFileName(""); setSttText(""); }} className="text-slate-500 hover:text-rose-400 ml-1 cursor-pointer bg-transparent border-0">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {sttText && (
                  <div className="space-y-2 animate-fade-in">
                    <h3 className="text-xs font-bold text-slate-400">업로드 텍스트 본문 (STT 전문)</h3>
                    <textarea 
                      value={sttText} 
                      onChange={(e) => setSttText(e.target.value)} 
                      rows={6}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl p-4 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700"
                    />
                  </div>
                )}
              </div>
            )}

            {/* 작성 안내 아코디언 */}
            <div className="space-y-4">
              {(activeStep === 5 || activeStep === 6) && (
                <div className="border border-slate-850 rounded-2xl overflow-hidden bg-slate-950/20">
                  <button onClick={() => setIsExampleExpanded(!isExampleExpanded)} className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-950/50 text-xs font-extrabold text-slate-300 focus:outline-none cursor-pointer">
                    <span className="text-amber-500 font-bold">(예시) 양식 원문</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExampleExpanded ? "rotate-180" : ""}`} />
                  </button>
                  {isExampleExpanded && (
                    <div className="p-5 text-xs text-slate-355 leading-relaxed font-semibold bg-slate-950/10 border-t border-slate-900 whitespace-pre-line space-y-1.5">
                      {activeStep === 5 ? (
                        <>
                          <div>• <strong className="text-slate-200">기업 현황</strong> — 업종, 생산품, AI 도입·활용 현황, 훈련 이력 등</div>
                          <div>• <strong className="text-slate-200">주요 문제</strong> — 현행 공정 프로세스, 설비 관리 등의 문제점 파악</div>
                          <div>• <strong className="text-slate-200">추진 의지</strong> — AI 도입·활용 및 훈련 실시 의지 파악</div>
                          <div>• <strong className="text-slate-200">기대 성과</strong> — AI 도입·활용 훈련으로 인한 개선 목표 등</div>
                        </>
                      ) : (
                        <div>(추가 업로드 자료 예시) 공정 분석</div>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="border border-slate-850 rounded-2xl overflow-hidden bg-slate-950/20">
                <button onClick={() => setIsNoticeExpanded(!isNoticeExpanded)} className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-950/50 text-xs font-extrabold text-slate-300 focus:outline-none cursor-pointer">
                  <span>작성 안내</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isNoticeExpanded ? "rotate-180" : ""}`} />
                </button>
                {isNoticeExpanded && <div className="p-5 text-xs text-slate-400 leading-relaxed font-semibold bg-slate-950/10 border-t border-slate-900 whitespace-pre-line">{currentStepSpec.guideline}</div>}
              </div>
            </div>

          </div>

          {/* 하단 제어바 */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-900">
            <button 
              onClick={() => activeStep > 1 && setActiveStep(activeStep - 1)} 
              disabled={activeStep === 1} 
              className={`px-4.5 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                activeStep === 1 
                  ? "border-slate-900 text-slate-700 cursor-not-allowed bg-transparent" 
                  : "border-slate-850 text-slate-300 hover:bg-slate-900/60 bg-transparent"
              }`}
            >
              &lt; 이전
            </button>

            <button 
              onClick={() => showToast(`인터뷰 내용 임시 보관 완료!`)} 
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 border border-slate-850 hover:border-slate-700 hover:bg-slate-900/60 text-slate-300 transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4 text-slate-500" />
              <span>저장</span>
            </button>

            {activeStep === 9 ? (
              <button 
                onClick={handleGenerateRoadmap} 
                className="px-6 py-2.5 rounded-xl text-xs font-extrabold bg-black text-white border border-slate-800 hover:bg-slate-900 transition-all cursor-pointer shadow-lg"
              >
                최종 제출
              </button>
            ) : (
              <button 
                onClick={() => activeStep < 9 && setActiveStep(activeStep + 1)} 
                className="px-4.5 py-2.5 rounded-xl border border-slate-850 text-slate-300 hover:bg-slate-900/60 transition-colors cursor-pointer font-bold bg-transparent"
              >
                다음 &gt;
              </button>
            )}
          </div>

        </main>
      )}

    </div>
  );
}
