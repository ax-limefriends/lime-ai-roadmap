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
  FileText, 
  CheckSquare, 
  PenTool, 
  CheckCircle2, 
  LayoutDashboard, 
  Compass,
  FileCheck,
  ArrowLeftRight,
  LogOut,
  Menu,
  X,
  Library,
  Paperclip,
  Eye,
  Megaphone
} from "lucide-react";
import { mockNoticesData, NoticeItem } from "@/data/noticesData";

export default function NoticesPage() {
  const { data: session } = useSession();
  
  // 1. 드롭다운 및 모바일 메뉴 상태
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const workspaceRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);

  // 2. 검색 및 필터링 상태
  const [filterType, setFilterType] = useState<"title" | "writer">("title");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredNotices, setFilteredNotices] = useState<NoticeItem[]>(mockNoticesData);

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

  // 3. 검색 처리 핸들러
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setFilteredNotices(mockNoticesData);
      return;
    }

    const lowerQuery = searchQuery.toLowerCase().trim();
    const result = mockNoticesData.filter(notice => {
      if (filterType === "title") {
        return notice.title.toLowerCase().includes(lowerQuery);
      } else {
        return notice.writer.toLowerCase().includes(lowerQuery);
      }
    });
    setFilteredNotices(result);
  };

  const userName = session?.user?.name || "이창민";
  const userEmail = session?.user?.email || "bobos.digion@limefriends.com";
  const userInitial = userName.substring(0, 1);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-lime-brand-500 selection:text-slate-950">
      
      {/* 1. 글로벌 헤더 (GNB) - '공지사항' 메뉴 파란색 하이라이트 */}
      <header className="border-b border-slate-900 bg-slate-900/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Left GNB Items */}
          <div className="flex items-center gap-6 md:gap-8">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 hover:opacity-85 transition-opacity cursor-pointer">
              <div className="p-2 bg-lime-brand-500/10 rounded-lg border border-lime-brand-500/20">
                <Sparkles className="w-4 h-4 text-lime-brand-400" />
              </div>
              <span className="font-extrabold tracking-tight text-white text-sm md:text-base">KPC AI ROADMAP</span>
            </Link>

            {/* Nav Menus */}
            <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-400">
              {/* 공지사항 활성화 (둥근 모서리, 파란 보더, 파란 배경 하이라이트) */}
              <Link 
                href="/consultant/notices" 
                className="px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 font-bold transition-all duration-300 flex items-center gap-1.5"
              >
                <Megaphone className="w-3.5 h-3.5" />
                <span>공지사항</span>
              </Link>
              
              {/* Workspace Dropdown */}
              <div className="relative" ref={workspaceRef}>
                <button 
                  onClick={() => setIsWorkspaceOpen(!isWorkspaceOpen)}
                  className={`hover:text-slate-100 transition-colors flex items-center gap-1 cursor-pointer py-1.5 ${
                    isWorkspaceOpen ? "text-lime-brand-400" : ""
                  }`}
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
                    <Link href="/consultant/projects" className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all text-left">
                      <Folder className="w-3.5 h-3.5 text-slate-500" />
                      <span>담당 프로젝트</span>
                    </Link>
                    <Link href="/consultant/test-roadmap" className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all">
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
              <Link href="/consultant/notices" className="text-blue-400 font-bold" onClick={() => setIsMobileMenuOpen(false)}>공지사항</Link>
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

      {/* 2. 메인 바디 영역 */}
      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8 relative z-10">
        
        {/* Title Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <span>공지사항</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            운영자가 공유한 공지와 양식 파일을 확인합니다.
          </p>
        </div>

        {/* 3. 검색 및 필터 바 */}
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-4 bg-slate-900/35 border border-slate-850 p-4 rounded-2xl shadow-xl w-full">
          
          {/* Filter selection buttons */}
          <div className="grid grid-cols-2 bg-slate-950 p-1 rounded-xl border border-slate-850 w-full sm:w-44 shrink-0">
            <button
              type="button"
              onClick={() => setFilterType("title")}
              className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === "title"
                  ? "bg-slate-900 text-white shadow-md shadow-slate-950/50"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              제목
            </button>
            <button
              type="button"
              onClick={() => setFilterType("writer")}
              className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === "writer"
                  ? "bg-slate-900 text-white shadow-md shadow-slate-950/50"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              작성자
            </button>
          </div>

          {/* Search Input and button */}
          <div className="relative w-full flex items-center gap-3">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder={filterType === "title" ? "제목으로 검색" : "작성자명으로 검색"}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-650 focus:outline-none focus:border-lime-brand-500 focus:ring-2 focus:ring-lime-brand-500/20 text-xs transition-all duration-200"
            />
            
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-lime-brand-500 text-slate-950 hover:bg-lime-brand-400 transition-all duration-300 shadow-md shadow-lime-brand-500/10 flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>검색</span>
            </button>
          </div>

        </form>

        {/* 4. 공지사항 목록 테이블 */}
        <div className="bg-slate-900/40 border border-slate-900 rounded-3xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            {filteredNotices.length > 0 ? (
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/60 text-slate-400 uppercase tracking-wider border-b border-slate-850 font-bold">
                  <tr>
                    <th className="px-6 py-4 w-[60%]">제목</th>
                    <th className="px-6 py-4 text-center">작성자</th>
                    <th className="px-6 py-4 text-center">조회수</th>
                    <th className="px-6 py-4 text-center">작성일</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40 font-medium">
                  {filteredNotices.map((notice) => (
                    <tr key={notice.id} className="hover:bg-slate-800/15 transition-all">
                      
                      {/* Title block with file info */}
                      <td className="px-6 py-5">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                            notice.type === "공지"
                              ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                              : "bg-slate-950 text-slate-500 border border-slate-850"
                          }`}>
                            {notice.type}
                          </span>
                          <span className="font-bold text-slate-200 hover:text-lime-brand-400 transition-colors cursor-pointer text-sm">
                            {notice.title}
                          </span>
                          {notice.filesCount > 0 && (
                            <div className="inline-flex items-center gap-1 text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded">
                              <Paperclip className="w-3 h-3" />
                              <span>{notice.filesCount}</span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Author */}
                      <td className="px-6 py-5 text-center text-slate-300 font-semibold">
                        {notice.writer}
                      </td>

                      {/* Views */}
                      <td className="px-6 py-5 text-center text-slate-500">
                        <div className="inline-flex items-center gap-1 justify-center">
                          <Eye className="w-3.5 h-3.5 text-slate-600" />
                          <span>{notice.views}</span>
                        </div>
                      </td>

                      {/* Date */}
                      <td className="px-6 py-5 text-center text-slate-400">
                        {notice.date}
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-16 text-center text-slate-500 flex flex-col items-center justify-center space-y-3">
                <ShieldAlert className="w-10 h-10 text-slate-700 animate-pulse" />
                <p className="text-sm">검색 결과에 맞는 공지사항이 존재하지 않습니다.</p>
                <button 
                  onClick={() => { setSearchQuery(""); setFilteredNotices(mockNoticesData); }}
                  className="text-xs text-lime-brand-400 font-bold hover:underline"
                >
                  필터 초기화
                </button>
              </div>
            )}
          </div>
        </div>

      </main>

    </div>
  );
}

// 임시 아이콘 지원을 위해 누락 가능 방지 선언
function ShieldAlert({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <line x1="12" y1="9" x2="12" y2="13"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    </div>
  );
}
