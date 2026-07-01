"use client";

import { useState, useRef, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { 
  Sparkles, 
  ChevronDown, 
  Folder, 
  Compass,
  FileCheck,
  Save,
  ArrowLeft,
  LayoutDashboard,
  Library,
  Info,
  AlertCircle,
  FileText,
  FileSpreadsheet,
  FileCode,
  Edit2
} from "lucide-react";
import { 
  pblTestSteps, 
  samplePblActivityRows,
  PblActivityRow 
} from "@/data/pblTestData";

export default function PblTestPage() {
  const { data: session } = useSession();

  // GNB 드롭다운 상태
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const workspaceRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);

  // GNB 외부 클릭 시 드롭다운 닫기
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

  const userName = session?.user?.name || "이창민";
  const userEmail = session?.user?.email || "bobos.digion@limefriends.com";
  const userInitial = userName.substring(0, 1);

  // 1. 기업 정보 설정 상태
  const [testCompany, setTestCompany] = useState("테스트 기업");
  const [testIndustry, setTestIndustry] = useState("제조/생산");
  const [testScale, setTestScale] = useState("소기업");

  // 2. 위저드 진행 상태
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isNoticeExpanded, setIsNoticeExpanded] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isGenerated, setIsGenerated] = useState<boolean>(false);

  // 1단계: 훈련과정 개요 입력 상태
  const [companyName, setCompanyName] = useState("");
  const [courseName, setCourseName] = useState("");
  const [ncsCode, setNcsCode] = useState("");
  const [trainingHours, setTrainingHours] = useState<number>(0);
  const [trainee, setTrainee] = useState("");
  const [trainingType, setTrainingType] = useState("");
  const [trainingPeriod, setTrainingPeriod] = useState("");
  const [issueSummary, setIssueSummary] = useState("");

  // 타 단계 텍스트 보관용
  const [stepContents, setStepContents] = useState<{ [key: number]: string }>({});

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // 샘플 데이터 채우기
  const handleFillSampleData = () => {
    setCompanyName("한국생산성본부");
    setCourseName("제조업 품질관리 담당자를 위한 실무 AI 활용 및 자동화 교육");
    setNcsCode("20010702 인공지능 엔지니어링");
    setTrainingHours(40);
    setTrainee("품질보증팀 및 생산관리부 실무자 12명");
    setTrainingType("집체 교육 + 혼합형 (온라인 병행)");
    setTrainingPeriod("2026.08.01 - 2026.08.31");
    setIssueSummary(
      "제품 표면 외관 검사의 육안 판정 오차로 품질 단가가 불안정한 문제를 해소하고자, 간단한 파이썬 OpenCV 비전 전처리와 생성형 LLM을 활용한 불량 판정 보고서 자동 초안 작성 능력을 육성하여 불량 피드백 주기를 현행 3일에서 12시간 이내로 단축하고자 함."
    );

    // 기타 단계들
    const seeded: { [key: number]: string } = {};
    pblTestSteps.forEach(s => {
      if (s.step !== 1) {
        seeded[s.step] = `${s.title} 단계의 세부 컨설팅 매핑 자료 및 훈련 실습 프로젝트(PBL 과제) 모의 로직 적용.`;
      }
    });
    setStepContents(seeded);

    setTestCompany("테스트 기업");
    setTestIndustry("제조/생산");
    setTestScale("소기업");

    showToast("PBL 테스트 예시용 샘플 데이터가 성공적으로 주입되었습니다!");
  };

  const handleSave = () => {
    showToast("PBL 테스트 데이터 초안이 임시 보관되었습니다.");
  };

  const handleGenerateReport = () => {
    setIsGenerated(true);
    showToast("PBL 테스트 결과가 최종 조율되었습니다.");
  };

  const downloadReportFile = (type: string) => {
    const timestamp = new Date().toISOString().split("T")[0];
    const safeCompanyName = companyName.replace(/[^a-zA-Z0-9가-힣]/g, "_") || "PBL_Test";
    let filename = "";
    let mimeType = "";
    let content = "";

    if (type === "pdf") {
      filename = `${safeCompanyName}_PBL_교육훈련_설계서_${timestamp}.pdf`;
      mimeType = "application/pdf";
      content = `%PDF-1.4\n%...\n` +
                `==================================================\n` +
                `     [KPC AI PBL TRAINING SPECIFICATION REPORT]   \n` +
                `==================================================\n` +
                `교육 대상 기업: ${companyName || testCompany}\n` +
                `과정명: ${courseName || "미지정"}\n` +
                `시간: ${trainingHours}시간\n` +
                `기간: ${trainingPeriod}\n` +
                `해결 쟁점 이슈 요약:\n${issueSummary || "작성 내용 없음"}\n`;
    } else if (type === "excel") {
      filename = `${safeCompanyName}_PBL_수행계획_${timestamp}.csv`;
      mimeType = "text/csv;charset=utf-8;";
      content = "\uFEFF";
      content += `PBL 과정 개요\n`;
      content += `기업명,${companyName || testCompany}\n`;
      content += `훈련과정명,${courseName}\n`;
      content += `NCS코드,${ncsCode}\n`;
      content += `시간,${trainingHours}\n`;
      content += `해결쟁점,"${issueSummary.replace(/"/g, '""')}"\n`;
    } else {
      filename = `${safeCompanyName}_PBL_설계안_${timestamp}.hwpx`;
      mimeType = "application/zip";
      content = `[HWPX HANGUL PBL LOGIC]\n대상 기업: ${companyName || testCompany}\n과정명: ${courseName}`;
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

    showToast(`${type.toUpperCase()} 산출물 다운로드를 개시합니다.`);
  };

  const currentStepSpec = pblTestSteps.find(s => s.step === activeStep) || pblTestSteps[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-lime-brand-500 selection:text-slate-950">
      
      {/* 1. 상단 GNB */}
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
              
              {/* Workspace Dropdown */}
              <div className="relative" ref={workspaceRef}>
                <button 
                  onClick={() => setIsWorkspaceOpen(!isWorkspaceOpen)}
                  className="hover:text-slate-100 font-medium transition-colors flex items-center gap-1 cursor-pointer py-1.5 bg-transparent border-0"
                >
                  <span>워크스페이스</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isWorkspaceOpen ? "rotate-180" : ""}`} />
                </button>

                {isWorkspaceOpen && (
                  <div className="absolute top-8 left-0 w-48 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-xl shadow-2xl p-1.5 space-y-0.5 animate-slide-in">
                    <Link href="/consultant/home" className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all">
                      <LayoutDashboard className="w-3.5 h-3.5 text-slate-500" />
                      <span>대시보드</span>
                    </Link>
                    <Link href="/consultant/projects" className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all text-left">
                      <Folder className="w-3.5 h-3.5 text-slate-500" />
                      <span>담당 프로젝트</span>
                    </Link>
                    <Link href="/consultant/test-roadmap" className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all">
                      <Compass className="w-3.5 h-3.5 text-slate-500" />
                      <span>로드맵 테스트</span>
                    </Link>
                    <Link href="/consultant/test-pbl" className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-lime-brand-400 bg-lime-brand-500/10 rounded-lg transition-all text-left">
                      <FileCheck className="w-3.5 h-3.5 text-lime-brand-400" />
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
                  <button onClick={() => signOut({ callbackUrl: "/" })} className="w-full text-left px-3 py-2 text-xs text-rose-400 hover:bg-slate-800/60 rounded-lg transition-all bg-transparent border-0 cursor-pointer">로그아웃</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* 2. 토스트 박스 */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border-l-4 border-lime-brand-500 text-slate-200 px-5 py-3.5 rounded-r-xl shadow-2xl animate-slide-in flex items-center gap-3 max-w-sm border border-slate-800">
          <Sparkles className="w-5 h-5 text-lime-brand-400 animate-pulse flex-shrink-0" />
          <span className="text-xs font-semibold leading-tight">{toastMessage}</span>
        </div>
      )}

      {/* 3. 메인 컨텐츠 영역 */}
      {isGenerated ? (
        /* 최종 리포트 결과 뷰 */
        <main className="max-w-7xl mx-auto px-6 py-8 space-y-6 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6">
            <div className="space-y-2">
              <button onClick={() => setIsGenerated(false)} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 font-semibold cursor-pointer bg-transparent border-0">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>테스트 입력화면으로 돌아가기</span>
              </button>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                PBL 교육훈련 설계 결과서 <span className="text-lime-brand-400 text-lg font-bold ml-2">(Overview)</span>
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button onClick={() => downloadReportFile("pdf")} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-300 transition-all cursor-pointer">
                <FileText className="w-4 h-4" />
                <span>PDF 다운로드</span>
              </button>
              <button onClick={() => downloadReportFile("excel")} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 text-emerald-300 transition-all cursor-pointer">
                <FileSpreadsheet className="w-4 h-4" />
                <span>Excel 다운로드</span>
              </button>
              <button onClick={() => downloadReportFile("hwpx")} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 text-blue-300 transition-all cursor-pointer">
                <FileCode className="w-4 h-4" />
                <span>HWPX 다운로드</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 space-y-4">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <span className="w-1.5 h-3 bg-lime-brand-500 rounded-full" />
              Ⅰ. 훈련과정 개요 요약
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs bg-slate-950/40 p-5 rounded-2xl border border-slate-900">
              <div>
                <span className="text-slate-500 block font-bold mb-1">기업명</span>
                <span className="text-slate-200 font-extrabold text-sm">{companyName || testCompany}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-bold mb-1">훈련과정명</span>
                <span className="text-slate-200 font-extrabold text-sm">{courseName || "미지정"}</span>
              </div>
              <div>
                <span className="text-slate-500 block font-bold mb-1">훈련 시간 / 형태</span>
                <span className="text-slate-200 font-extrabold text-sm">{trainingHours}시간 / {trainingType || "-"}</span>
              </div>
            </div>
            <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-900 space-y-2">
              <span className="text-slate-500 block text-xs font-bold">해결 쟁점 이슈</span>
              <p className="text-xs text-slate-300 leading-relaxed font-semibold whitespace-pre-line">{issueSummary || "해결 쟁점 내용이 비어 있습니다."}</p>
            </div>
          </div>
        </main>
      ) : (
        /* 위저드 폼 뷰 */
        <main className="max-w-7xl mx-auto px-6 py-8 space-y-6 relative z-10 animate-fade-in">
          
          {/* 돌아가기 및 타이틀 */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <Link href="/consultant/projects" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 font-semibold transition-colors">
                <ArrowLeft className="w-3 h-3" />
                <span>담당 프로젝트로 돌아가기</span>
              </Link>
              <h1 className="text-2xl font-black text-white tracking-tight">PBL 테스트</h1>
              <p className="text-xs text-slate-400 font-semibold">
                산업공 방식 2번 V2 기반 PBL 인터뷰 연습 — 입력 내용은 저장되지 않습니다.
              </p>
            </div>

            <button
              onClick={handleFillSampleData}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-900/60 rounded-xl text-xs font-bold text-slate-200 transition-all cursor-pointer shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-lime-brand-400" />
              <span>샘플 데이터 채우기</span>
            </button>
          </div>

          {/* 테스트 모드 안내 배너 */}
          <div className="border border-orange-500/20 bg-orange-500/5 rounded-2xl p-5 flex items-start gap-4">
            <Info className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-extrabold text-orange-400">테스트 모드 안내</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                이 화면의 UI/UX는 실제 현장 인터뷰(PBL)와 동일합니다. II-3 가 HRD이음 PDF 첨부는 테스트 모드에서 지원되지 않습니다.
              </p>
              <p className="text-xs text-orange-500 font-bold">
                입력값은 DB에 저장되지 않으며, 페이지를 떠나면 사라집니다.
              </p>
            </div>
          </div>

          {/* 테스트 대상 기업 바 */}
          <div className="bg-slate-900/30 border border-slate-900 rounded-2xl p-4.5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-500/10 rounded-lg border border-orange-500/20">
                <AlertCircle className="w-4 h-4 text-orange-400" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400">테스트 대상 기업</span>
                <input
                  type="text"
                  value={testCompany}
                  onChange={(e) => setTestCompany(e.target.value)}
                  className="bg-slate-950 border border-slate-850 text-slate-200 text-xs px-3 py-1.5 rounded-lg focus:outline-none focus:border-slate-700 font-semibold"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select 
                value={testIndustry} 
                onChange={(e) => setTestIndustry(e.target.value)}
                className="bg-slate-950 border border-slate-850 text-slate-300 text-xs px-3 py-1.5 rounded-lg focus:outline-none cursor-pointer font-semibold"
              >
                <option value="제조/생산">제조/생산</option>
                <option value="서비스업">서비스업</option>
                <option value="IT/소프트웨어">IT/소프트웨어</option>
              </select>
              <select 
                value={testScale} 
                onChange={(e) => setTestScale(e.target.value)}
                className="bg-slate-950 border border-slate-850 text-slate-300 text-xs px-3 py-1.5 rounded-lg focus:outline-none cursor-pointer font-semibold"
              >
                <option value="소기업">소기업</option>
                <option value="중기업">중기업</option>
                <option value="대기업">대기업</option>
              </select>
            </div>
          </div>

          {/* 8개 단계 인디케이터 바 */}
          <div className="bg-slate-900/10 border border-slate-900/60 rounded-3xl p-6 overflow-x-auto">
            <div className="flex items-center justify-between min-w-[900px] relative px-4">
              <div className="absolute top-4 left-10 right-10 h-0.5 bg-slate-900 -z-10" />
              {pblTestSteps.map((s) => (
                <button
                  key={s.step}
                  onClick={() => setActiveStep(s.step)}
                  className="flex flex-col items-center gap-2 group cursor-pointer bg-transparent border-0"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-all ${
                    activeStep === s.step
                      ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20 scale-110"
                      : "bg-slate-950 border-slate-800 text-slate-400 group-hover:border-slate-700"
                  }`}>
                    {s.step}
                  </div>
                  <span className={`text-[10px] font-bold transition-colors ${
                    activeStep === s.step ? "text-blue-400" : "text-slate-500 group-hover:text-slate-400"
                  }`}>{s.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 스텝 서브 타이틀 및 배지 */}
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-black text-white">{currentStepSpec.code}</h2>
            <span className="text-[10px] font-extrabold bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-md">인터뷰 입력</span>
          </div>
          <p className="text-xs text-slate-400 font-semibold -mt-2 leading-relaxed">{currentStepSpec.guide}</p>

          {/* 1단계 훈련과정 개요 입력 양식 렌더링 */}
          <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6">
            {activeStep === 1 ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400">기업명</label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="예: 한국생산성본부"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3.5 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400">훈련과정명</label>
                    <input
                      type="text"
                      value={courseName}
                      onChange={(e) => setCourseName(e.target.value)}
                      placeholder="예: 최소형 품질관리 담당자를 위한 AI 활용 교육"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3.5 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400">NCS 훈련 코드 (선택)</label>
                    <input
                      type="text"
                      value={ncsCode}
                      onChange={(e) => setNcsCode(e.target.value)}
                      placeholder="예: 200107 인공지능"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3.5 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400">훈련시간 (시간)</label>
                    <input
                      type="number"
                      value={trainingHours}
                      onChange={(e) => setTrainingHours(Number(e.target.value))}
                      placeholder="0"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3.5 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400">훈련대상 (훈련생)</label>
                    <input
                      type="text"
                      value={trainee}
                      onChange={(e) => setTrainee(e.target.value)}
                      placeholder="예: 품질관리 실무자 15명"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3.5 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400">훈련형태</label>
                    <input
                      type="text"
                      value={trainingType}
                      onChange={(e) => setTrainingType(e.target.value)}
                      placeholder="예: 집체 - 혼합 - 온라인"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3.5 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400">훈련기간</label>
                  <input
                    type="text"
                    value={trainingPeriod}
                    onChange={(e) => setTrainingPeriod(e.target.value)}
                    placeholder="예: 2026.06.01 - 2026.07.15"
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3.5 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400">해결 쟁점 (현업 이슈 요약)</label>
                  <textarea
                    value={issueSummary}
                    onChange={(e) => setIssueSummary(e.target.value)}
                    placeholder="본 훈련이 해결하고자 하는 현업 이슈를 3~5줄로 요약하세요..."
                    rows={4}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl p-4 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700"
                  />
                </div>
              </div>
            ) : (
              /* 타 단계 가상 텍스트 입력창 */
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400">{currentStepSpec.title} 상세 설계안</label>
                <textarea
                  value={stepContents[activeStep] || ""}
                  onChange={(e) => setStepContents({ ...stepContents, [activeStep]: e.target.value })}
                  placeholder={`${currentStepSpec.title} 내용을 작성하세요...`}
                  rows={8}
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl p-4 text-xs text-slate-200 font-semibold focus:outline-none focus:border-blue-500 placeholder-slate-700"
                />
              </div>
            )}

            {/* 작성 안내 아코디언 */}
            <div className="mt-6">
              <div className="border border-slate-850 rounded-2xl overflow-hidden bg-slate-950/20">
                <button
                  type="button"
                  onClick={() => setIsNoticeExpanded(!isNoticeExpanded)}
                  className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-950/50 text-xs font-extrabold text-slate-300 focus:outline-none cursor-pointer border-0"
                >
                  <span>작성 안내</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isNoticeExpanded ? "rotate-180" : ""}`} />
                </button>
                {isNoticeExpanded && (
                  <div className="p-5 text-xs text-slate-400 leading-relaxed font-semibold bg-slate-950/10 border-t border-slate-900 whitespace-pre-line">
                    {currentStepSpec.guideline}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 하단 제어바 */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-900">
            <button
              onClick={() => activeStep > 1 && setActiveStep(activeStep - 1)}
              disabled={activeStep === 1}
              className={`px-4.5 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer bg-transparent ${
                activeStep === 1
                  ? "border-slate-900 text-slate-700 cursor-not-allowed"
                  : "border-slate-850 text-slate-300 hover:bg-slate-900/60"
              }`}
            >
              &lt; 이전
            </button>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 border border-slate-850 hover:border-slate-700 hover:bg-slate-900/60 text-slate-300 transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4 text-slate-500" />
              <span>저장</span>
            </button>

            {activeStep === 8 ? (
              <button
                onClick={handleGenerateReport}
                className="px-6 py-2.5 rounded-xl text-xs font-extrabold bg-lime-brand-500 text-slate-950 hover:bg-lime-brand-400 transition-all cursor-pointer shadow-lg shadow-lime-brand-500/10"
              >
                PBL 생성
              </button>
            ) : (
              <button
                onClick={() => activeStep < 8 && setActiveStep(activeStep + 1)}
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
