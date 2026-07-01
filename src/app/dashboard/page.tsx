"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { 
  LogOut, 
  User, 
  LayoutDashboard, 
  Compass, 
  Settings, 
  Sparkles, 
  CheckCircle2, 
  PlayCircle, 
  Lock, 
  BookOpen, 
  TrendingUp, 
  ChevronRight,
  Menu,
  X,
  Briefcase,
  HelpCircle,
  ArrowLeftRight
} from "lucide-react";
import { mockRoadmapData, RoadmapNode } from "@/data/roadmapData";

export default function DashboardPage() {
  const { data: session } = useSession();
  
  // 1. 로드맵 데이터를 로컬 상태로 로드하여 이수 토글 및 진척도와 양방향 동기화
  const [roadmapData, setRoadmapData] = useState<RoadmapNode[]>(mockRoadmapData);
  const [selectedNodeId, setSelectedNodeId] = useState<number | null>(2); // 2단계(진행중)를 기본 선택으로 활성화
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("roadmap"); // 사이드바 활성 메뉴 상태

  // 2. 전체 태스크 수 대비 완료 태스크 수 기준의 정밀 진척도 계산
  const totalTasks = roadmapData.reduce((acc, node) => acc + node.tasks.length, 0);
  const completedTasks = roadmapData.reduce((acc, node) => acc + node.tasks.filter(t => t.isCompleted).length, 0);
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const totalNodes = roadmapData.length;
  const completedNodes = roadmapData.filter(node => node.status === "completed").length;

  // 사용자 정보 바인딩
  const userName = session?.user?.name || "라임 관리자";
  const userEmail = session?.user?.email || "admin@limefriends.com";
  const userRole = (session?.user as any)?.role || "student";
  const userImage = session?.user?.image;
  const userInitial = userName.substring(0, 1);

  // 사이드바 메뉴 구성
  const sidebarMenuItems = [
    { id: "dashboard", label: "종합 대시보드", icon: LayoutDashboard },
    { id: "roadmap", label: "코칭 로드맵", icon: Compass },
    { id: "resources", label: "추천 리소스", icon: BookOpen },
    { id: "analytics", label: "역량 진단 분석", icon: TrendingUp },
    { id: "settings", label: "계정 설정", icon: Settings },
  ];

  // 3. 활동 과제 이수 상태 토글 핸들러 (노드 상태 및 진척도 실시간 동기화)
  const handleToggleTask = (nodeId: number, taskId: string) => {
    setRoadmapData(prevData => {
      return prevData.map(node => {
        if (node.id === nodeId) {
          const updatedTasks = node.tasks.map(task => 
            task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
          );
          
          // 이수된 태스크 개수 계산
          const completedCount = updatedTasks.filter(t => t.isCompleted).length;
          const totalCount = updatedTasks.length;
          
          // 태스크 이수 상태에 따른 단계 status 자동 결정
          let newStatus: "completed" | "current" | "pending" = "pending";
          if (completedCount === totalCount) {
            newStatus = "completed";
          } else if (completedCount > 0) {
            newStatus = "current";
          } else {
            newStatus = "pending";
          }
          
          return {
            ...node,
            tasks: updatedTasks,
            status: newStatus
          };
        }
        return node;
      });
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans">
      
      {/* 1. Left Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900/60 backdrop-blur-xl border-r border-slate-800/80 justify-between py-6 px-6 shrink-0">
        <div className="space-y-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 px-1.5 hover:opacity-80 transition-opacity cursor-pointer">
            <div className="p-2.5 bg-lime-brand-500/10 rounded-xl border border-lime-brand-500/20">
              <Sparkles className="w-5 h-5 text-lime-brand-400" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-extrabold text-white tracking-tight text-sm leading-none">LIME AI ROADMAP</span>
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1.5">KPC AX ROADMAP</span>
            </div>
          </Link>

          {/* Navigation Menu */}
          <nav className="space-y-1.5">
            {sidebarMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveMenu(item.id)}
                  className={`w-full flex items-center gap-3.5 h-11 px-4.5 rounded-xl text-sm font-medium transition-all duration-300 group cursor-pointer ${
                    isActive 
                      ? "bg-lime-brand-500/10 text-lime-brand-400 border-l-2 border-lime-brand-500 pl-[16px]"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/40"
                  }`}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                    isActive ? "text-lime-brand-400 scale-105" : "text-slate-500 group-hover:text-slate-300"
                  }`} />
                  <span className="leading-none mt-[1.5px]">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Profile Card & Logout */}
        <div className="border-t border-slate-800/60 pt-6 px-1.5 space-y-4">
          {/* 컨설턴트 관리자 뷰로 전환 (admin 또는 consultant 역할일 때 노출) */}
          {(userRole === "admin" || userRole === "consultant") && (
            <Link 
              href="/consultant/home"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold bg-lime-brand-500/10 hover:bg-lime-brand-500/20 text-lime-brand-400 border border-lime-brand-500/20 rounded-xl transition-all duration-300 cursor-pointer animate-fade-in"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 flex-shrink-0 align-middle" />
              <span className="align-middle leading-none">컨설턴트 뷰로 전환</span>
            </Link>
          )}

          <div className="bg-slate-950/40 border border-slate-850 p-3.5 rounded-2xl flex items-center gap-3.5 shadow-inner">
            {userImage ? (
              <img 
                src={userImage} 
                alt={userName} 
                className="w-10 h-10 rounded-full border border-lime-brand-500/30 object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-lime-brand-500 to-emerald-600 border border-lime-brand-400/20 text-slate-950 flex items-center justify-center font-bold text-sm shadow-md flex-shrink-0">
                {userInitial}
              </div>
            )}
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-slate-200 truncate leading-snug">{userName}</span>
              <span className="text-[11px] text-slate-500 truncate leading-none mt-1">{userEmail}</span>
            </div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-xl transition-all duration-300 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 flex-shrink-0 align-middle" />
            <span className="align-middle leading-none">로그아웃</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <aside className="relative flex flex-col w-72 bg-slate-900 py-6 px-6 justify-between border-r border-slate-800 animate-slide-in">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
                  <Sparkles className="w-5 h-5 text-lime-brand-400" />
                  <span className="font-bold text-white tracking-tight text-sm">LIME AI ROADMAP</span>
                </Link>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-1.5">
                {sidebarMenuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeMenu === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveMenu(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3.5 h-11 px-4 rounded-xl text-sm font-medium transition-all ${
                        isActive 
                          ? "bg-lime-brand-500/10 text-lime-brand-400 border-l-2 border-lime-brand-500 pl-[14px]"
                          : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/40"
                      }`}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="leading-none mt-[1.5px]">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-slate-800 pt-6 space-y-4">
              {/* 모바일 컨설턴트 뷰 전환 */}
              {(userRole === "admin" || userRole === "consultant") && (
                <Link 
                  href="/consultant/home"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold bg-lime-brand-500/10 text-lime-brand-400 border border-lime-brand-500/20 rounded-xl cursor-pointer"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5 flex-shrink-0 align-middle" />
                  <span className="align-middle leading-none">컨설턴트 뷰로 전환</span>
                </Link>
              )}

              <div className="bg-slate-950/30 border border-slate-850 p-3 rounded-2xl flex items-center gap-3 shadow-inner">
                {userImage ? (
                  <img 
                    src={userImage} 
                    alt={userName} 
                    className="w-9 h-9 rounded-full border border-lime-brand-500/20 object-cover flex-shrink-0"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-lime-brand-500 to-emerald-600 text-slate-950 flex items-center justify-center font-bold text-xs flex-shrink-0">
                    {userInitial}
                  </div>
                )}
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-slate-200 truncate leading-snug">{userName}</span>
                  <span className="text-[10px] text-slate-500 truncate leading-none mt-1">{userEmail}</span>
                </div>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-xl cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 flex-shrink-0 align-middle" />
                <span className="align-middle leading-none">로그아웃</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Mobile Header */}
        <header className="lg:hidden h-16 border-b border-slate-900 bg-slate-900/40 backdrop-blur-md flex items-center justify-between px-4 shrink-0">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
            <Sparkles className="w-5 h-5 text-lime-brand-400" />
            <span className="font-bold text-white tracking-tight text-sm">LIME AI ROADMAP</span>
          </Link>
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 text-slate-300 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Scrollable Container */}
        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-8 space-y-8">
          
          {/* Main Title Section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
                <span>AI 코칭 맞춤 로드맵</span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-lime-brand-500/10 text-lime-brand-400 border border-lime-brand-500/20 animate-pulse">
                  코칭 가이드 가동 중
                </span>
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                KPC AX 로드맵 기반으로 맞춤 설계된 나의 커리어 개발 여정을 관리합니다.
              </p>
            </div>
            
            {/* Progress Card */}
            <div className="bg-slate-900/50 border border-slate-800/80 rounded-2xl p-4 w-full md:w-80 shadow-lg shadow-slate-950/20 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">전체 과제 진척도</span>
                <span className="text-sm font-bold text-lime-brand-400">{progressPercent}%</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-lime-brand-500 to-emerald-500 rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>총 {totalNodes}개 단계</span>
                <span>{completedNodes}개 마스터 완료</span>
              </div>
            </div>
          </div>

          {/* Interactive Roadmap Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            
            {/* Timeline Area (xl:col-span-6) */}
            <div className="xl:col-span-6 space-y-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold text-slate-200">로드맵 단계 흐름</h2>
                <span className="text-xs text-slate-500">단계를 클릭하여 세부 활동을 확인하세요.</span>
              </div>

              {/* Vertical Roadmap Timeline */}
              <div className="relative pl-6 md:pl-10 space-y-14 before:absolute before:inset-y-2 before:left-[19px] md:before:left-[27px] before:w-[2px] before:bg-slate-800/80">
                
                {roadmapData.map((node) => {
                  const isSelected = selectedNodeId === node.id;
                  
                  // 상태별 스타일 맵
                  let statusColor = "";
                  let statusBg = "";
                  let iconBg = "";
                  let statusLabel = "";
                  let StatusIcon = HelpCircle;

                  if (node.status === "completed") {
                    statusColor = "border-lime-brand-500/80 text-lime-brand-400";
                    statusBg = "bg-lime-brand-500/5 hover:bg-lime-brand-500/10";
                    iconBg = "bg-lime-brand-500/10 text-lime-brand-400 border border-lime-brand-500/20";
                    statusLabel = "완료";
                    StatusIcon = CheckCircle2;
                  } else if (node.status === "current") {
                    statusColor = "border-amber-500/80 text-amber-400 ring-2 ring-amber-500/20";
                    statusBg = "bg-amber-500/5 hover:bg-amber-500/10";
                    iconBg = "bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse";
                    statusLabel = "진행 중";
                    StatusIcon = PlayCircle;
                  } else {
                    statusColor = "border-slate-800 text-slate-500";
                    statusBg = "bg-slate-900/20 hover:bg-slate-900/30";
                    iconBg = "bg-slate-950 text-slate-600 border border-slate-800";
                    statusLabel = "대기";
                    StatusIcon = Lock;
                  }

                  return (
                    <div 
                      key={node.id} 
                      className={`relative group transition-all duration-300 ${node.status === "pending" ? "opacity-75" : ""}`}
                    >
                      {/* Timeline Dot Icon */}
                      <div className={`absolute left-[-32px] md:left-[-41px] top-4.5 w-7 h-7 md:w-9 md:h-9 rounded-full flex items-center justify-center z-10 transition-all duration-300 ${iconBg} ${
                        isSelected ? "scale-110 ring-4 ring-lime-brand-500/10" : ""
                      }`}>
                        <StatusIcon className="w-4 h-4 md:w-5 md:h-5" />
                      </div>

                      {/* Content Card */}
                      <button
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`w-full text-left p-5 md:p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${statusBg} ${
                          isSelected 
                            ? "border-lime-brand-500 shadow-lg shadow-lime-brand-500/5 bg-slate-900/80" 
                            : "border-slate-800/80"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="text-xs font-bold text-slate-500 tracking-wider">STAGE {node.step}</span>
                              <span className="text-slate-700 font-medium">•</span>
                              <span className="text-xs font-semibold text-slate-400">{node.duration}</span>
                            </div>
                            <h3 className="text-base md:text-lg font-bold text-white transition-colors duration-200 group-hover:text-lime-brand-400">
                              {node.title}
                            </h3>
                          </div>
                          
                          {/* Status Badge */}
                          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border transition-all duration-300 ${
                            node.status === "completed" 
                              ? "bg-lime-brand-500/10 text-lime-brand-400 border-lime-brand-500/20"
                              : node.status === "current"
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                              : "bg-slate-900 text-slate-500 border-slate-800"
                          }`}>
                            {statusLabel}
                          </span>
                        </div>

                        <p className="text-xs md:text-sm text-slate-400 mt-2.5 leading-relaxed">
                          {node.description}
                        </p>

                        {/* Inline micro-indicator if selected */}
                        {isSelected && (
                          <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-lime-brand-400 font-semibold lg:hidden">
                            <span>세부 활동 리스트 보기</span>
                            <ChevronRight className="w-4 h-4 rotate-90" />
                          </div>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Subtasks Detail Panel (xl:col-span-6) */}
            <div className="xl:col-span-6">
              <div className="sticky top-24 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-200">상세 코칭 가이드</h2>
                  <span className="text-xs text-slate-500">인터랙티브 분석</span>
                </div>

                {selectedNodeId !== null ? (
                  (() => {
                    const currentNode = roadmapData.find(n => n.id === selectedNodeId);
                    if (!currentNode) return null;

                    const isCompleted = currentNode.status === "completed";
                    const isCurrent = currentNode.status === "current";

                    return (
                      // key={currentNode.id}를 설정하여 단계 전환 시 fade-in 효과가 부드럽게 재작동하도록 함
                      <div 
                        key={currentNode.id} 
                        className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-6 animate-fade-in"
                      >
                        {/* Selected Title */}
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-lime-brand-400">STAGE {currentNode.step}</span>
                            <span className="text-slate-600">•</span>
                            <span className="text-xs text-slate-400">{currentNode.duration}</span>
                          </div>
                          <h3 className="text-xl font-bold text-white">{currentNode.title}</h3>
                        </div>

                        {/* Status Description Box */}
                        <div className={`p-4 rounded-xl border text-xs leading-relaxed transition-all duration-300 ${
                          isCompleted 
                            ? "bg-lime-brand-500/5 border-lime-brand-500/10 text-slate-300"
                            : isCurrent
                            ? "bg-amber-500/5 border-amber-500/10 text-slate-300"
                            : "bg-slate-950/40 border-slate-800 text-slate-400"
                        }`}>
                          <div className="font-semibold text-white mb-1 flex items-center gap-1.5">
                            {isCompleted && <span className="text-lime-brand-400">✓ 마스터 완료 단계</span>}
                            {isCurrent && <span className="text-amber-400">⚡ 현재 집중 역량 강화 단계</span>}
                            {!isCompleted && !isCurrent && <span className="text-slate-500">🔒 진입 대기 단계</span>}
                          </div>
                          이 단계를 이수하려면 하위 활동 목록을 완료해야 합니다. 활동 왼쪽에 있는 체크박스를 눌러 이수 상태를 직접 기록해 보세요.
                        </div>

                        {/* Sub Tasks Check list */}
                        <div className="space-y-3.5">
                          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">세부 활동 과제 목록</h4>
                          
                          <div className="space-y-2.5">
                            {currentNode.tasks.map((task) => (
                              <button 
                                key={task.id}
                                onClick={() => handleToggleTask(currentNode.id, task.id)}
                                className={`w-full text-left flex items-center justify-between p-3.5 rounded-xl border text-sm transition-all duration-300 cursor-pointer select-none group/task ${
                                  task.isCompleted
                                    ? "bg-lime-brand-500/5 border-lime-brand-500/10 text-slate-300"
                                    : "bg-slate-950/40 border-slate-800/80 text-slate-400 hover:border-slate-700/80"
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all duration-350 ${
                                    task.isCompleted 
                                      ? "bg-lime-brand-500 border-lime-brand-500 text-slate-950" 
                                      : "border-slate-700 bg-slate-900 group-hover/task:border-lime-brand-500/50"
                                  }`}>
                                    {task.isCompleted && <CheckCircle2 className="w-4 h-4 stroke-[3px]" />}
                                  </div>
                                  <span className={`transition-all duration-300 ${
                                    task.isCompleted 
                                      ? "line-through text-slate-500 decoration-slate-600" 
                                      : "text-slate-200"
                                  }`}>
                                    {task.title}
                                  </span>
                                </div>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded transition-all duration-300 ${
                                  task.isCompleted
                                    ? "bg-lime-brand-500/10 text-lime-brand-400"
                                    : "bg-slate-800 text-slate-500 group-hover/task:bg-slate-750 group-hover/task:text-slate-300"
                                }`}>
                                  {task.isCompleted ? "이수완료" : "미이수"}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Extra Coach Tip Box */}
                        <div className="pt-6 border-t border-slate-800 space-y-3">
                          <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 text-lime-brand-400" />
                            코치의 실무 코칭 팁
                          </span>
                          <p className="text-xs text-slate-400 leading-relaxed bg-slate-950/30 p-3 rounded-lg border border-slate-850">
                            {currentNode.id === 1 && "온보딩 단계에서는 앞으로 AI를 적용하고 싶은 타겟 비즈니스 업무를 구체화하는 것이 가장 핵심입니다."}
                            {currentNode.id === 2 && "기본 LLM의 응답 패턴을 실험해 보세요. 파이썬이나 API 연동 없이 프롬프트만으로 할 수 있는 것들을 먼저 찾는 기간입니다."}
                            {currentNode.id === 3 && "고급 프롬프트 패턴을 이용할 때는 입력값의 한계와 일관되지 않은 출력 결과를 잡아내는 가드를 설계하는 법을 중시하세요."}
                            {currentNode.id === 4 && "비즈니스 자동화는 Make나 Zapier와 같은 툴을 이용해, 작은 수작업을 자동화해 보며 이점(ROI)을 계산하는 것부터 출발합니다."}
                          </p>
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  <div className="bg-slate-900/30 border border-dashed border-slate-800 rounded-2xl p-8 text-center text-slate-500 min-h-[300px] flex flex-col items-center justify-center">
                    <Compass className="w-10 h-10 mb-3 animate-pulse text-slate-700" />
                    <p className="text-sm font-medium">단계를 선택하시면 코칭 상세 내역과 할 일 목록이 여기에 표시됩니다.</p>
                  </div>
                )}
              </div>
            </div>

          </div>

        </main>
      </div>

    </div>
  );
}
