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
  ArrowLeftRight,
  LogOut,
  Menu,
  X,
  ArrowLeft,
  Calendar,
  Building2,
  Tag,
  ArrowRight,
  CheckCircle2,
  CircleDot,
  LayoutDashboard,
  Library
} from "lucide-react";

interface ProjectDetail {
  id: string;
  company: string;
  track: string;
  industry: string;
  scale: string;
  status: "컨설턴트 배정 완료" | "로드맵 최종 확정";
  date: string;
  desc: string;
}

export default function ProjectDetailPage() {
  const { data: session } = useSession();
  const params = useParams();
  const projectId = params?.projectId as string;

  // 1. GNB 상태
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const workspaceRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);

  // 2. 모의 데이터 탐색
  const projectDetails: { [key: string]: ProjectDetail } = {
    "a125a08d-b9e8-48a7-8fe3-52e1d34d6fc7": {
      id: "a125a08d-b9e8-48a7-8fe3-52e1d34d6fc7",
      company: "(주)케토그림",
      track: "로드맵",
      industry: "제조업",
      scale: "소기업",
      status: "컨설턴트 배정 완료",
      date: "2026. 6. 25.",
      desc: "삼우 계열사로서 친환경 부품 생산 공정 혁신을 위한 AI 비전 솔루션 및 작업자 역량 강화를 위해 배정된 신규 프로젝트입니다."
    },
    "p2": {
      id: "p2",
      company: "(주)정임SG",
      track: "로드맵",
      industry: "제조업",
      scale: "소기업",
      status: "로드맵 최종 확정",
      date: "2026. 5. 22.",
      desc: "제조 라인 자동 예측 스케줄링 및 센서 이상 에지 알고리즘 도입을 목표로 하며, 최종 로드맵 리포트 작성이 완결된 상태입니다."
    }
  };

  const project = projectDetails[projectId] || projectDetails["a125a08d-b9e8-48a7-8fe3-52e1d34d6fc7"];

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

  // 진행 스텝 단계
  const steps = [
    { num: 1, title: "수립 필요성", active: true },
    { num: 2, title: "주요 활동", active: project.status === "로드맵 최종 확정" },
    { num: 3, title: "수립 주요 결과", active: project.status === "로드맵 최종 확정" },
    { num: 4, title: "기업 요구분석", active: project.status === "로드맵 최종 확정" },
    { num: 5, title: "과업·워크플로우 분석", active: project.status === "로드맵 최종 확정" },
    { num: 6, title: "훈련대상 과업", active: project.status === "로드맵 최종 확정" },
    { num: 7, title: "역량 모델링", active: project.status === "로드맵 최종 확정" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-lime-brand-500 selection:text-slate-950">
      
      {/* 1. 글로벌 네비게이션 바 */}
      <header className="border-b border-slate-900 bg-slate-900/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Left GNB */}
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
                    <Link href="/consultant/projects" className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-lime-brand-400 bg-lime-brand-500/10 rounded-lg transition-all text-left">
                      <Folder className="w-3.5 h-3.5 text-lime-brand-400" />
                      <span>담당 프로젝트</span>
                    </Link>
                    <Link href="/consultant/test-roadmap" className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all">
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

          {/* Right GNB */}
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
                  <span className="text-[10px] text-slate-500 leading-none mt-1 truncate max-w-[120px]">{userEmail}</span>
                </div>
                <div className="hidden md:flex items-center gap-1.5">
                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-md bg-lime-brand-500/10 text-lime-brand-400 border border-lime-brand-500/20">컨설턴트</span>
                  <ChevronDown className="w-3 h-3 text-slate-500" />
                </div>
              </button>

              {isProfileOpen && (
                <div className="absolute top-12 right-0 w-52 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-xl shadow-2xl p-1.5 space-y-1 animate-slide-in">
                  <div className="px-3 py-2 border-b border-slate-800/60">
                    <span className="text-xs font-bold text-slate-200 block truncate">{userName}</span>
                    <span className="text-[10px] text-slate-500 block truncate">{userEmail}</span>
                  </div>
                  <Link href="/dashboard" className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all">
                    <ArrowLeftRight className="w-3.5 h-3.5 text-slate-500" />
                    <span>교육생 뷰로 전환</span>
                  </Link>
                  <button onClick={() => signOut({ callbackUrl: "/" })} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-slate-800/60 rounded-lg transition-all text-left cursor-pointer">
                    <LogOut className="w-3.5 h-3.5 text-rose-500" />
                    <span>로그아웃</span>
                  </button>
                </div>
              )}
            </div>

            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-slate-400 hover:text-white">
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* 2. 바디 영역 */}
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-8 relative z-10">
        
        {/* Back Link */}
        <Link 
          href="/consultant/projects" 
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-350 transition-colors font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>담당 프로젝트 목록으로 돌아가기</span>
        </Link>

        {/* 프로젝트 개요 */}
        <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl relative overflow-hidden">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-850 pb-5">
            <div>
              <span className="text-[10px] font-extrabold text-lime-brand-400 tracking-widest block uppercase mb-1">PROJECT DETAILS</span>
              <h2 className="text-xl md:text-2xl font-black text-white">{project.company}</h2>
            </div>
            <span className={`text-xs font-extrabold px-3.5 py-1.5 rounded-xl border self-start sm:self-auto ${
              project.status === "로드맵 최종 확정"
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                : "bg-blue-500/10 text-blue-400 border-blue-500/20"
            }`}>
              {project.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4.5 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-slate-500" />
              <span>업종: <strong className="text-slate-200">{project.industry} ({project.scale})</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-slate-500" />
              <span>트랙: <strong className="text-slate-200">{project.track}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-500" />
              <span>배정일: <strong className="text-slate-200">{project.date}</strong></span>
            </div>
          </div>

          <p className="text-xs md:text-sm text-slate-400 leading-relaxed bg-slate-950/40 p-4.5 rounded-2xl border border-slate-900 font-medium">
            {project.desc}
          </p>

        </div>

        {/* 3. 수립 액션 배너 */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-900 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-base md:text-lg font-extrabold text-white">
              {project.status === "컨설턴트 배정 완료" ? "인터뷰 양식을 수립하세요" : "AI 코칭 로드맵 수립 완료"}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold">
              {project.status === "컨설턴트 배정 완료" 
                ? "아직 로드맵 교육 설계 인터뷰가 기입되지 않았습니다. 7단계 마법사를 통해 수립을 시작하세요."
                : "로드맵 보고서 작성이 마무리되어 확정 처리되었습니다. 내용을 다시 수정하거나 결과를 열람할 수 있습니다."}
            </p>
          </div>

          <Link
            href={`/consultant/projects/${project.id}/interview`}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs font-black bg-lime-brand-500 text-slate-950 hover:bg-lime-brand-400 transition-all shadow-lg shadow-lime-brand-500/10 shrink-0 cursor-pointer group"
          >
            <span>인터뷰 입력</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4. 단계별 진행 타임라인 그래픽 */}
        <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 md:p-8 space-y-5 shadow-lg">
          <h3 className="text-sm font-extrabold text-slate-350">인터뷰 수립 프로세스 현황</h3>
          <div className="space-y-4">
            {steps.map((st) => (
              <div 
                key={st.num}
                className="flex items-center gap-4 text-xs font-semibold p-3.5 rounded-xl bg-slate-950/20 border border-slate-900/80"
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center font-extrabold text-[10px] shrink-0 ${
                  st.active 
                    ? "bg-lime-brand-500 text-slate-950" 
                    : "bg-slate-900 border border-slate-800 text-slate-600"
                }`}>
                  {st.num}
                </div>
                <span className={`flex-1 ${st.active ? "text-slate-200" : "text-slate-600"}`}>{st.title}</span>
                {st.active ? (
                  <CheckCircle2 className="w-4.5 h-4.5 text-lime-brand-400" />
                ) : (
                  <CircleDot className="w-4.5 h-4.5 text-slate-800" />
                )}
              </div>
            ))}
          </div>
        </div>

      </main>

    </div>
  );
}
