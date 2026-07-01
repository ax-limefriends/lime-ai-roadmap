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
  UserCheck,
  ArrowLeftRight,
  LogOut,
  Menu,
  X,
  Library
} from "lucide-react";
import { consultantDashboardData, ConsultantStat } from "@/data/consultantData";

export default function ConsultantDashboardPage() {
  const { data: session } = useSession();
  
  // 1. 드롭다운 상태 관리
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const workspaceRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const libraryRef = useRef<HTMLDivElement>(null);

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

  const userName = session?.user?.name || "이창민";
  const userEmail = session?.user?.email || "bobos.digion@limefriends.com";
  const userInitial = userName.substring(0, 1);

  // SVG 도넛 차트 원형 수치 계산
  const radius = 50;
  const strokeWidth = 16;
  const circumference = 2 * Math.PI * radius; // 2 * 3.14159 * 50 = 314.16
  const halfCircumference = circumference / 2; // 157.08 (50%씩 등분)

  // 5대 지표 아이콘 매핑 헬퍼
  const renderStatIcon = (iconName: string, color: string) => {
    let colorClass = "text-lime-brand-400";
    if (color === "purple") colorClass = "text-purple-400";
    if (color === "blue") colorClass = "text-blue-400";
    if (color === "yellow") colorClass = "text-amber-400";
    if (color === "green") colorClass = "text-emerald-400";

    switch (iconName) {
      case "folder":
        return <Folder className={`w-5 h-5 ${colorClass}`} />;
      case "file":
        return <FileText className={`w-5 h-5 ${colorClass}`} />;
      case "checkList":
        return <CheckSquare className={`w-5 h-5 ${colorClass}`} />;
      case "pen":
        return <PenTool className={`w-5 h-5 ${colorClass}`} />;
      case "check":
        return <CheckCircle2 className={`w-5 h-5 ${colorClass}`} />;
      default:
        return <Folder className={`w-5 h-5 ${colorClass}`} />;
    }
  };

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
              <Link href="/consultant/notices" className="hover:text-slate-100 transition-colors flex items-center gap-1">공지사항</Link>
              
              {/* Workspace Dropdown */}
              <div className="relative" ref={workspaceRef}>
                <button 
                  onClick={() => setIsWorkspaceOpen(!isWorkspaceOpen)}
                  className={`hover:text-slate-100 transition-colors flex items-center gap-1 cursor-pointer ${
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

      {/* 2. Main Content Container */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8 relative z-10">
        
        {/* Greetings Section */}
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug">
            안녕하세요, {userName} 컨설턴트님
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            현재 담당 프로젝트 현황을 한눈에 확인하세요.
          </p>
        </div>

        {/* 5-Metric Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {consultantDashboardData.stats.map((stat) => {
            // 보더 포인트 색상 분기
            let borderClass = "border-l-purple-500";
            if (stat.color === "blue") borderClass = "border-l-blue-500";
            if (stat.color === "yellow") borderClass = "border-l-amber-500";
            if (stat.color === "green") borderClass = "border-l-emerald-500";

            return (
              <div 
                key={stat.id}
                className={`bg-slate-900/40 border border-slate-900 border-l-4 ${borderClass} rounded-r-2xl p-5 shadow-lg relative overflow-hidden flex items-center justify-between group hover:border-slate-800 transition-all duration-300`}
              >
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-slate-500 block">{stat.label}</span>
                  <span className="text-3xl font-extrabold text-white">{stat.value}</span>
                </div>
                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-850 group-hover:scale-105 transition-transform">
                  {renderStatIcon(stat.iconName, stat.color)}
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. 중간 영역 (2단 분할 레이아웃) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: 프로젝트 상태 분포 (lg:col-span-5) */}
          <div className="lg:col-span-5 bg-slate-900/40 border border-slate-900 rounded-3xl p-6 shadow-xl space-y-6">
            <h2 className="text-base font-extrabold text-white tracking-tight">프로젝트 상태 분포</h2>
            
            {/* SVG Doughnut chart */}
            <div className="relative flex flex-col items-center justify-center py-6">
              
              {/* Doughnut SVG Container */}
              <div className="relative w-44 h-44 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                  {/* Background base circle */}
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="transparent"
                    stroke="#1e293b"
                    strokeWidth={strokeWidth}
                  />
                  {/* First slice: 50% 파란색 (인터뷰 대기) */}
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="transparent"
                    stroke="#3b82f6"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${halfCircumference} ${circumference}`}
                    strokeDashoffset="0"
                    className="transition-all duration-700"
                  />
                  {/* Second slice: 50% 초록색 (양식 확정/로드맵 완료) */}
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="transparent"
                    stroke="#10b981"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${halfCircumference} ${circumference}`}
                    strokeDashoffset={`-${halfCircumference}`}
                    className="transition-all duration-700"
                  />
                </svg>

                {/* Center Text inside Doughnut */}
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-black text-white">2</span>
                  <span className="text-[10px] text-slate-500 font-bold tracking-tight">중 프로젝트</span>
                </div>
              </div>

              {/* Legends list */}
              <div className="w-full mt-8 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span>인터뷰 대기</span>
                  </div>
                  <span className="font-semibold text-slate-200">1건</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span>양식 확정 (로드맵 완료)</span>
                  </div>
                  <span className="font-semibold text-slate-200">1건</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right: 최근 프로젝트 테이블 (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-slate-900/40 border border-slate-900 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-white tracking-tight">최근 프로젝트</h2>
                <button className="text-xs font-semibold text-slate-400 hover:text-lime-brand-400 transition-colors">
                  전체 보기 &rarr;
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950/60 text-slate-400 uppercase tracking-wider border-b border-slate-850 font-bold">
                    <tr>
                      <th className="px-4 py-3">기업명</th>
                      <th className="px-4 py-3">업종</th>
                      <th className="px-4 py-3">규모</th>
                      <th className="px-4 py-3">상태</th>
                      <th className="px-4 py-3">최근 활동</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40 font-medium">
                    {consultantDashboardData.projects.map((project) => (
                      <tr key={project.id} className="hover:bg-slate-800/20 transition-all">
                        <td className="px-4 py-4.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-200">{project.companyName}</span>
                            <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                              {project.badgeText}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4.5 text-slate-400">{project.type}</td>
                        <td className="px-4 py-4.5 text-slate-400">{project.scale}</td>
                        <td className="px-4 py-4.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            project.status === "인터뷰 대기"
                              ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                              : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          }`}>
                            {project.status}
                          </span>
                        </td>
                        <td className="px-4 py-4.5 text-slate-500">{project.lastActive}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>

        {/* 4. 하단 영역 (최근 활동 타임라인) */}
        <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 shadow-xl space-y-6">
          <h2 className="text-base font-extrabold text-white tracking-tight">최근 활동</h2>
          
          <div className="divide-y divide-slate-800/60">
            {consultantDashboardData.activities.map((activity) => (
              <div 
                key={activity.id}
                className="flex items-center justify-between py-4.5 first:pt-0 last:pb-0 gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Activity Icon box */}
                  <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-850 flex-shrink-0">
                    {activity.iconType === "document" ? (
                      <FileText className="w-4 h-4 text-purple-400" />
                    ) : (
                      <UserCheck className="w-4 h-4 text-blue-400" />
                    )}
                  </div>
                  <span className="text-xs text-slate-350 truncate">{activity.content}</span>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0">
                  {/* Activity Category Badge */}
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                    activity.category === "로드맵"
                      ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                      : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  }`}>
                    {activity.category}
                  </span>
                  <span className="text-[10px] text-slate-600 font-medium">{activity.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
      
    </div>
  );
}
