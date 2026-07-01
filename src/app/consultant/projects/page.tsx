"use client";

import { useState, useRef, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { 
  Sparkles, 
  Search, 
  Bell, 
  ChevronDown, 
  Folder, 
  Compass,
  FileCheck,
  ArrowLeftRight,
  LogOut,
  Menu,
  X,
  Sparkle,
  LayoutDashboard,
  Library
} from "lucide-react";

interface ProjectItem {
  id: string;
  company: string;
  track: string;
  industry: string;
  scale: string;
  status: "컨설턴트 배정 완료" | "로드맵 최종 확정";
  date: string;
}

export default function ConsultantProjectsPage() {
  const { data: session } = useSession();

  // 1. 드롭다운 및 모바일 메뉴 상태
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const workspaceRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);

  // 2. 검색 및 필터 상태
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("모든 상태");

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

  // 3. 프로젝트 모의 데이터 (상세 이동을 위해 케토그림 ID 일치화)
  const [projects] = useState<ProjectItem[]>([
    {
      id: "a125a08d-b9e8-48a7-8fe3-52e1d34d6fc7",
      company: "(주)케토그림",
      track: "로드맵",
      industry: "제조업",
      scale: "소기업",
      status: "컨설턴트 배정 완료",
      date: "2026. 6. 25."
    },
    {
      id: "p2",
      company: "(주)정임SG",
      track: "로드맵",
      industry: "제조업",
      scale: "소기업",
      status: "로드맵 최종 확정",
      date: "2026. 5. 22."
    }
  ]);

  // 실시간 필터링 (인터뷰 필요, 완료 등 스크린샷 콤보박스 기준)
  const filteredProjects = projects.filter(pj => {
    const matchesSearch = 
      pj.company.toLowerCase().includes(searchTerm.toLowerCase()) || 
      pj.industry.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesStatus = false;
    if (statusFilter === "모든 상태") {
      matchesStatus = true;
    } else if (statusFilter === "인터뷰 필요") {
      matchesStatus = pj.status === "컨설턴트 배정 완료";
    } else if (statusFilter === "완료") {
      matchesStatus = pj.status === "로드맵 최종 확정";
    } else if (statusFilter === "인터뷰 완료") {
      matchesStatus = false;
    } else if (statusFilter === "로드맵 초안") {
      matchesStatus = false;
    }

    return matchesSearch && matchesStatus;
  });

  const userName = session?.user?.name || "이창민";
  const userEmail = session?.user?.email || "bobos.digion@limefriends.com";
  const userInitial = userName.substring(0, 1);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-lime-brand-500 selection:text-slate-950">
      
      {/* 1. 상단 글로벌 네비게이션 바 (GNB) */}
      <header className="border-b border-slate-900 bg-slate-900/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Left GNB Items */}
          <div className="flex items-center gap-8">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 hover:opacity-85 transition-opacity cursor-pointer">
              <div className="p-2 bg-lime-brand-500/10 rounded-lg border border-lime-brand-500/20">
                <Sparkles className="w-4 h-4 text-lime-brand-400" />
              </div>
              <span className="font-extrabold tracking-tight text-white text-sm md:text-base">KPC AI ROADMAP</span>
            </Link>

            {/* Nav Menus */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-400">
              <Link href="/consultant/notices" className="hover:text-slate-100 transition-colors flex items-center gap-1 py-1.5">공지사항</Link>
              
              {/* Workspace Dropdown */}
              <div className="relative" ref={workspaceRef}>
                <button 
                  onClick={() => setIsWorkspaceOpen(!isWorkspaceOpen)}
                  className="text-lime-brand-400 font-bold transition-colors flex items-center gap-1 cursor-pointer py-1.5"
                >
                  <span>워크스페이스</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isWorkspaceOpen ? "rotate-180 text-lime-brand-400" : ""}`} />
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

          {/* Right GNB Items */}
          <div className="flex items-center gap-4">
            
            {/* Search/Alarm icons */}
            <div className="hidden sm:flex items-center gap-3 text-slate-400">
              <button className="p-2 hover:bg-slate-900 rounded-lg hover:text-white transition-all">
                <Search className="w-4.5 h-4.5" />
              </button>
              <button className="p-2 hover:bg-slate-900 rounded-lg hover:text-white transition-all">
                <Bell className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Profile Dropdown */}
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
                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-md bg-lime-brand-500/10 text-lime-brand-400 border border-lime-brand-500/20">
                    컨설턴트
                  </span>
                  <ChevronDown className="w-3 h-3 text-slate-500 group-hover:text-slate-350 transition-colors" />
                </div>
              </button>

              {isProfileOpen && (
                <div className="absolute top-12 right-0 w-52 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-xl shadow-2xl p-1.5 space-y-1 animate-slide-in">
                  <div className="px-3 py-2 border-b border-slate-800/60">
                    <span className="text-xs font-bold text-slate-200 block truncate">{userName}</span>
                    <span className="text-[10px] text-slate-500 block truncate">{userEmail}</span>
                  </div>
                  <Link 
                    href="/dashboard"
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5 text-slate-500" />
                    <span>교육생 뷰로 전환</span>
                  </Link>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-slate-800/60 rounded-lg transition-all text-left cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5 text-rose-500" />
                    <span>로그아웃</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-white"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation overlay */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-t border-slate-800 py-4 px-6 space-y-4 animate-slide-in">
            <nav className="flex flex-col gap-3.5 text-sm font-semibold text-slate-300">
              <Link href="/consultant/notices" onClick={() => setIsMobileMenuOpen(false)}>공지사항</Link>
              <button 
                onClick={() => setIsWorkspaceOpen(!isWorkspaceOpen)}
                className="text-left flex items-center justify-between"
              >
                <span>워크스페이스</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {isWorkspaceOpen && (
                <div className="pl-4 flex flex-col gap-2.5 text-xs text-slate-400 border-l border-slate-800 py-1">
                  <Link href="/consultant/home" onClick={() => setIsMobileMenuOpen(false)}>대시보드</Link>
                  <Link href="/consultant/projects" onClick={() => setIsMobileMenuOpen(false)}>담당 프로젝트</Link>
                  <Link href="/consultant/test-roadmap" onClick={() => setIsMobileMenuOpen(false)}>로드맵 테스트</Link>
                  <a href="#pbl" onClick={() => setIsMobileMenuOpen(false)}>PBL 테스트</a>
                </div>
              )}
              <a href="#library" onClick={() => setIsMobileMenuOpen(false)}>라이브러리</a>
            </nav>
            <div className="pt-4 border-t border-slate-800 flex flex-col gap-2">
              <Link 
                href="/dashboard"
                className="flex items-center justify-center gap-2 py-2 text-xs font-semibold bg-lime-brand-500/10 text-lime-brand-400 border border-lime-brand-500/20 rounded-xl"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>교육생 뷰로 전환</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* 2. 메인 콘텐츠 영역 */}
      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8 relative z-10">
        
        {/* 타이틀 및 소개글 */}
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">담당 프로젝트</h1>
          <p className="text-slate-400 text-xs md:text-sm font-semibold">
            {userName}님의 담당 프로젝트 목록입니다.
          </p>
        </div>

        {/* 3. 검색 및 필터 박스 */}
        <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-5 shadow-lg flex flex-col sm:flex-row items-center gap-4">
          {/* 검색창 */}
          <div className="relative w-full sm:flex-1">
            <Search className="absolute left-4.5 top-3.5 w-4.5 h-4.5 text-slate-500" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="기업명 또는 업종 검색..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-3 text-xs text-slate-200 placeholder-slate-650 focus:outline-none focus:border-lime-brand-500 transition-all font-semibold"
            />
          </div>

          {/* 상태 필터 */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-48 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-350 focus:outline-none focus:border-lime-brand-500 transition-all font-semibold cursor-pointer"
          >
            <option value="모든 상태">모든 상태</option>
            <option value="인터뷰 필요">인터뷰 필요</option>
            <option value="인터뷰 완료">인터뷰 완료</option>
            <option value="로드맵 초안">로드맵 초안</option>
            <option value="완료">완료</option>
          </select>
        </div>

        {/* 총 건수 표시 */}
        <div className="text-xs font-bold text-slate-400">
          총 {filteredProjects.length}개의 프로젝트
        </div>

        {/* 4. 프로젝트 목록 테이블 */}
        <div className="bg-slate-900/40 border border-slate-900 rounded-3xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-350 border-collapse min-w-[800px]">
              <thead className="bg-slate-950/80 text-slate-400 font-bold border-b border-slate-900">
                <tr>
                  <th className="px-6 py-4.5">기업명</th>
                  <th className="px-6 py-4.5">트랙</th>
                  <th className="px-6 py-4.5">업종</th>
                  <th className="px-6 py-4.5">규모</th>
                  <th className="px-6 py-4.5">상태</th>
                  <th className="px-6 py-4.5">배정일</th>
                  <th className="px-6 py-4.5 text-center w-28">작업</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/60 font-medium">
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((pj) => (
                    <tr 
                      key={pj.id} 
                      className="hover:bg-slate-900/10 transition-colors align-middle"
                    >
                      {/* 기업명 */}
                      <td className="px-6 py-5 font-bold text-slate-200">
                        {pj.company}
                      </td>
                      {/* 트랙 배지 */}
                      <td className="px-6 py-5">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          {pj.track}
                        </span>
                      </td>
                      {/* 업종 */}
                      <td className="px-6 py-5 text-slate-400">
                        {pj.industry}
                      </td>
                      {/* 규모 */}
                      <td className="px-6 py-5 text-slate-400">
                        {pj.scale}
                      </td>
                      {/* 상태 배지 */}
                      <td className="px-6 py-5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                          pj.status === "로드맵 최종 확정"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                        }`}>
                          {pj.status}
                        </span>
                      </td>
                      {/* 배정일 */}
                      <td className="px-6 py-5 text-slate-400">
                        {pj.date}
                      </td>
                      {/* 작업 링크 */}
                      <td className="px-6 py-5 text-center">
                        <Link
                          href={`/consultant/projects/${pj.id}`}
                          className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer hover:underline"
                        >
                          상세 보기
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-slate-500 font-semibold">
                      검색 조건에 부합하는 담당 프로젝트가 존재하지 않습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </main>

    </div>
  );
}
