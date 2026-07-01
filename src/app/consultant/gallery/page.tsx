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
  LogOut,
  Menu,
  X,
  LayoutDashboard,
  Library,
  BookOpen,
  Check
} from "lucide-react";

export default function ConsultantGalleryPage() {
  const { data: session } = useSession();

  // GNB 드롭다운 상태
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const workspaceRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);

  // 갤러리 필터 상태
  const [tabType, setTabType] = useState<"ALL" | "ROADMAP" | "PBL">("ALL");
  const [tabScope, setTabScope] = useState<"ALL" | "MY">("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [industryFilter, setIndustryFilter] = useState("모든 업종");
  const [sortOrder, setSortOrder] = useState("최신순");

  // 커스텀 드롭다운 팝업 상태 및 Ref
  const [isIndustryDropdownOpen, setIsIndustryDropdownOpen] = useState(false);
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);

  const industryDropdownRef = useRef<HTMLDivElement>(null);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  // 업종/정렬 데이터셋
  const industries = [
    "모든 업종",
    "제조업",
    "서비스업",
    "유통/물류",
    "IT/소프트웨어",
    "금융/보험",
    "건설/부동산",
    "의료/헬스케어",
    "에너지/환경",
    "농업/식품",
    "교육",
    "공공/정부",
    "기타"
  ];

  const sorts = ["최신순", "인기순", "과업 많은 순"];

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
      if (industryDropdownRef.current && !industryDropdownRef.current.contains(event.target as Node)) {
        setIsIndustryDropdownOpen(false);
      }
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setIsSortDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
                    <button className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all text-left bg-transparent border-0">
                      <FileCheck className="w-3.5 h-3.5 text-slate-500" />
                      <span>PBL 테스트</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Library Dropdown */}
              <div className="relative" ref={libraryRef}>
                <button 
                  onClick={() => setIsLibraryOpen(!isLibraryOpen)}
                  className="text-lime-brand-400 font-bold transition-colors flex items-center gap-1 cursor-pointer py-1.5 bg-transparent border-0"
                >
                  <span>라이브러리</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isLibraryOpen ? "rotate-180 text-lime-brand-400" : ""}`} />
                </button>

                {isLibraryOpen && (
                  <div className="absolute top-8 left-0 w-48 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-xl shadow-2xl p-1.5 space-y-0.5 animate-slide-in">
                    <Link href="/consultant/gallery" className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-lime-brand-400 bg-lime-brand-500/10 rounded-lg transition-all text-left">
                      <Library className="w-3.5 h-3.5 text-lime-brand-400" />
                      <span>로드맵·PBL 갤러리</span>
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Right GNB Items */}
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
                  <button 
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all text-left bg-transparent border-0 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>로그아웃</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-white bg-transparent border-0 cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-900 bg-slate-950 px-6 py-4 space-y-4 animate-slide-in">
            <nav className="flex flex-col gap-3.5 text-sm font-semibold text-slate-400">
              <Link href="/consultant/notices" className="hover:text-slate-100 transition-colors">공지사항</Link>
              <div className="h-px bg-slate-900 my-1" />
              <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">워크스페이스</div>
              <Link href="/consultant/home" className="hover:text-slate-100 pl-2">대시보드</Link>
              <Link href="/consultant/projects" className="hover:text-slate-100 pl-2">담당 프로젝트</Link>
              <Link href="/consultant/test-roadmap" className="hover:text-slate-100 pl-2">로드맵 테스트</Link>
              <div className="h-px bg-slate-900 my-1" />
              <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">라이브러리</div>
              <Link href="/consultant/gallery" className="text-lime-brand-400 font-bold pl-2">로드맵·PBL 갤러리</Link>
            </nav>
          </div>
        )}
      </header>

      {/* 2. 메인 바디 영역 */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6 relative z-10 animate-fade-in">
        
        {/* 타이틀 헤더 */}
        <div className="space-y-1 pb-4 border-b border-slate-900">
          <h1 className="text-2xl font-black text-white tracking-tight">로드맵·PBL 갤러리</h1>
          <p className="text-xs text-slate-400 font-medium">
            다른 컨설턴트가 공유한 로드맵과 PBL 보고서를 탐색하고 활용할 수 있습니다.
          </p>
        </div>

        {/* 필터 제어 영역 */}
        <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-4.5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            
            {/* 좌측 세그먼트 버튼 그룹 */}
            <div className="flex flex-wrap items-center gap-3">
              
              {/* 전체 / 로드맵 / PBL 구분 */}
              <div className="flex bg-slate-950 p-1.5 rounded-xl border border-slate-850/80">
                {(["ALL", "ROADMAP", "PBL"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setTabType(type)}
                    className={`px-4.5 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer border-0 ${
                      tabType === type
                        ? "bg-slate-900 text-white shadow-md border border-slate-800"
                        : "text-slate-500 hover:text-slate-300 bg-transparent"
                    }`}
                  >
                    {type === "ALL" ? "전체" : type === "ROADMAP" ? "로드맵" : "PBL"}
                  </button>
                ))}
              </div>

              {/* 전체 갤러리 / 내 산출물 범위 구분 */}
              <div className="flex bg-slate-950 p-1.5 rounded-xl border border-slate-850/80">
                {(["ALL", "MY"] as const).map((scope) => (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => setTabScope(scope)}
                    className={`px-4.5 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer border-0 ${
                      tabScope === scope
                        ? "bg-slate-900 text-white shadow-md border border-slate-800"
                        : "text-slate-500 hover:text-slate-300 bg-transparent"
                    }`}
                  >
                    {scope === "ALL" ? "전체 갤러리" : "내 산출물"}
                  </button>
                ))}
              </div>
            </div>

            {/* 우측 정렬 필터 */}
            <div className="flex items-center gap-2">
              
              {/* 업종 커스텀 드롭다운 필터 */}
              <div className="relative" ref={industryDropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    setIsIndustryDropdownOpen(!isIndustryDropdownOpen);
                    setIsSortDropdownOpen(false);
                  }}
                  className="bg-slate-950 border border-slate-850/80 hover:border-slate-700 text-slate-300 text-xs px-3.5 py-2 rounded-xl focus:outline-none cursor-pointer flex items-center gap-1.5 font-semibold transition-all bg-transparent"
                >
                  <span>{industryFilter}</span>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${isIndustryDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {isIndustryDropdownOpen && (
                  <div className="absolute top-11 left-0 z-50 w-48 bg-white rounded-2xl border border-slate-200 shadow-2xl p-1.5 py-2.5 text-[11px] text-slate-800 text-left font-semibold space-y-0.5 animate-slide-in">
                    {industries.map((ind) => (
                      <button
                        key={ind}
                        type="button"
                        onClick={() => {
                          setIndustryFilter(ind);
                          setIsIndustryDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer text-left border-0 ${
                          industryFilter === ind
                            ? "bg-slate-50 text-slate-950 font-bold"
                            : "text-slate-600 hover:text-slate-900 hover:bg-slate-50/60 font-medium"
                        }`}
                      >
                        <span>{ind}</span>
                        {industryFilter === ind && <Check className="w-3.5 h-3.5 text-slate-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 정렬 커스텀 드롭다운 필터 */}
              <div className="relative" ref={sortDropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    setIsSortDropdownOpen(!isSortDropdownOpen);
                    setIsIndustryDropdownOpen(false);
                  }}
                  className="bg-slate-950 border border-slate-850/80 hover:border-slate-700 text-slate-300 text-xs px-3.5 py-2 rounded-xl focus:outline-none cursor-pointer flex items-center gap-1.5 font-semibold transition-all bg-transparent"
                >
                  <span>{sortOrder}</span>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${isSortDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {isSortDropdownOpen && (
                  <div className="absolute top-11 right-0 z-50 w-40 bg-white rounded-2xl border border-slate-200 shadow-2xl p-1.5 py-2.5 text-[11px] text-slate-800 text-left font-semibold space-y-0.5 animate-slide-in">
                    {sorts.map((sort) => (
                      <button
                        key={sort}
                        type="button"
                        onClick={() => {
                          setSortOrder(sort);
                          setIsSortDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer text-left border-0 ${
                          sortOrder === sort
                            ? "bg-slate-50 text-slate-950 font-bold"
                            : "text-slate-600 hover:text-slate-900 hover:bg-slate-50/60 font-medium"
                        }`}
                      >
                        <span>{sort}</span>
                        {sortOrder === sort && <Check className="w-3.5 h-3.5 text-slate-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* 중앙 검색 필드 */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="검색 (기업명, 업종, 키워드...)"
              className="w-full bg-slate-950 border border-slate-850/80 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-200 font-semibold focus:outline-none focus:border-slate-700 transition-all placeholder-slate-700"
            />
          </div>

        </div>

        {/* 산출물 데이터 리스트 영역 (Empty State 매핑) */}
        <div className="bg-slate-900/20 border border-slate-900/60 rounded-3xl p-16 flex flex-col items-center justify-center gap-4 text-center min-h-[320px] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/20 pointer-events-none" />
          
          <div className="p-4 bg-slate-900/40 rounded-full border border-slate-850/60 shadow-lg animate-pulse">
            <BookOpen className="w-8 h-8 text-slate-500" />
          </div>

          <div className="space-y-1 relative z-10">
            <h3 className="text-sm font-extrabold text-slate-200 tracking-tight">아직 공유된 산출물이 없습니다</h3>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">
              산출물을 확정한 후 갤러리에 공유해보세요.
            </p>
          </div>
        </div>

      </main>

    </div>
  );
}
