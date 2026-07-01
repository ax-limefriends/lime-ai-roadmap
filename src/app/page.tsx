"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { 
  Sparkles, 
  Compass, 
  BookOpen, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  PlayCircle, 
  Lock, 
  Briefcase, 
  Cpu, 
  Workflow, 
  Zap, 
  ChevronDown,
  HelpCircle
} from "lucide-react";
import { mockRoadmapData, RoadmapNode } from "@/data/roadmapData";

export default function LandingPage() {
  const { data: session, status } = useSession();
  
  // 1. 데모용 독립 로컬 상태 선언 (비로그인 유저의 가상 체험용)
  const [demoRoadmap, setDemoRoadmap] = useState<RoadmapNode[]>(mockRoadmapData);
  const [selectedNodeId, setSelectedNodeId] = useState<number | null>(2); // 2단계를 기본 활성화

  // 데모 진척률 계산
  const totalTasks = demoRoadmap.reduce((acc, node) => acc + node.tasks.length, 0);
  const completedTasks = demoRoadmap.reduce((acc, node) => acc + node.tasks.filter(t => t.isCompleted).length, 0);
  const demoProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const totalNodes = demoRoadmap.length;
  const completedNodes = demoRoadmap.filter(node => node.status === "completed").length;

  // 데모 과제 토글 핸들러
  const handleToggleDemoTask = (nodeId: number, taskId: string) => {
    setDemoRoadmap(prevData => {
      return prevData.map(node => {
        if (node.id === nodeId) {
          const updatedTasks = node.tasks.map(task => 
            task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
          );
          
          const completedCount = updatedTasks.filter(t => t.isCompleted).length;
          const totalCount = updatedTasks.length;
          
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

  // 로그인 상태 여부에 따른 타겟 URL 결정
  const isLoggedIn = status === "authenticated";
  const userRole = session?.user?.role;
  const dashboardUrl = userRole === "admin" || userRole === "consultant" ? "/consultant/home" : "/dashboard";
  const ctaUrl = isLoggedIn ? dashboardUrl : "/login";
  const ctaText = isLoggedIn ? "대시보드로 이동" : "코칭 시작하기";

  // 특장점 데이터
  const features = [
    {
      title: "1:1 AI 진단 및 목표 수립",
      description: "개인의 직무 배경과 현재 기술 수준을 측정하여 가장 적합한 교육 로드맵 패스를 생성합니다.",
      icon: Cpu,
      color: "text-lime-brand-400 bg-lime-brand-500/10 border-lime-brand-500/20"
    },
    {
      title: "실무 밀착 프롬프트 템플릿",
      description: "단순 대화 수준을 넘어 문서 작성, 분석, 기획안 초안 수립 등에 바로 쓸 수 있는 프롬프트를 배웁니다.",
      icon: Zap,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20"
    },
    {
      title: "노코드 업무 자동화 파이프라인",
      description: "Make, Zapier 등의 자동화 허브에 AI 엔진을 탑재해 반복 수작업을 100% 자동화하는 방법을 배웁니다.",
      icon: Workflow,
      color: "text-sky-400 bg-sky-500/10 border-sky-500/20"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-lime-brand-500 selection:text-slate-950">
      
      {/* 1. Header (Navbar) */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="p-2 bg-lime-brand-500/10 rounded-lg border border-lime-brand-500/20">
              <Sparkles className="w-5 h-5 text-lime-brand-400" />
            </div>
            <span className="font-extrabold tracking-tight text-white text-sm md:text-base">LIME AI ROADMAP</span>
          </div>

          {/* Menus */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-slate-100 transition-colors">서비스 특징</a>
            <a href="#curriculum" className="hover:text-slate-100 transition-colors">코칭 커리큘럼</a>
            <a href="#demo" className="hover:text-slate-100 transition-colors">인터랙티브 데모</a>
          </nav>

          {/* CTA Action button */}
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <Link 
                href={dashboardUrl}
                className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-lime-brand-500 text-slate-950 hover:bg-lime-brand-400 transition-all duration-300 shadow-md shadow-lime-brand-500/10 flex items-center gap-1.5 cursor-pointer leading-none"
              >
                <span>대시보드로 이동</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <>
                <Link 
                  href="/login"
                  className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white border border-slate-800 transition-all duration-300 flex items-center gap-1.5 cursor-pointer leading-none"
                >
                  <span>로그인</span>
                </Link>
                <Link 
                  href="/register"
                  className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-lime-brand-500 text-slate-950 hover:bg-lime-brand-400 transition-all duration-300 shadow-md shadow-lime-brand-500/10 flex items-center gap-1.5 cursor-pointer leading-none"
                >
                  <span>회원가입</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-28 md:py-36 px-6 border-b border-slate-900 bg-slate-950">
        {/* Cinematic Radial Gradients */}
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-lime-brand-500/5 blur-[150px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-emerald-500/5 blur-[150px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-full text-xs font-semibold text-lime-brand-400 tracking-wide animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>2026 라임프렌즈 맞춤형 AI 코칭 가이드 개정판</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15] md:leading-[1.12]">
            AI 코칭으로 가속하는 <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-lime-brand-400 to-emerald-500 bg-clip-text text-transparent">
              실무 생산성 혁신 로드맵
            </span>
          </h1>

          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
            막막한 AI 도입, 실무에 어떻게 이식할지 고민이신가요? <br className="hidden sm:inline" />
            KPC AX 가이드를 반영한 1:1 개인화 로드맵을 따라 실제 성과로 이어지는 AI 역량을 확보하세요.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {isLoggedIn ? (
              <Link 
                href={dashboardUrl}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold bg-gradient-to-r from-lime-brand-500 to-emerald-600 text-slate-950 hover:from-lime-brand-400 hover:to-emerald-500 transition-all duration-300 shadow-xl shadow-lime-brand-500/10 flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>대시보드로 이동</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            ) : (
              <>
                <Link 
                  href="/login"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold bg-slate-900 text-slate-200 hover:bg-slate-850 hover:text-white border border-slate-800 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>로그인하기</span>
                </Link>
                <Link 
                  href="/register"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold bg-gradient-to-r from-lime-brand-500 to-emerald-600 text-slate-950 hover:from-lime-brand-400 hover:to-emerald-500 transition-all duration-300 shadow-xl shadow-lime-brand-500/10 flex items-center justify-center gap-2 cursor-pointer group animate-pulse"
                >
                  <span>회원가입하기</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </>
            )}
            <a 
              href="#demo"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold bg-slate-900/60 hover:bg-slate-900 text-slate-300 border border-slate-800 transition-all duration-300 flex items-center justify-center gap-1.5"
            >
              <span>데모 먼저 체험하기</span>
              <ChevronDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Features Section (#features) */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">라임프렌즈 코칭의 강력한 혜택</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
            단순 강의 시청을 넘어 실제 비즈니스 가치 창출과 업무 효율 향상에 특화된 솔루션을 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div 
                key={idx}
                className="bg-slate-900/40 border border-slate-900 hover:border-slate-800/80 rounded-2xl p-8 transition-all duration-300 group hover:shadow-xl hover:shadow-slate-950/30"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-105 ${feature.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-lime-brand-400 transition-colors duration-200">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Curriculum Section (#curriculum) */}
      <section id="curriculum" className="py-24 px-6 bg-slate-900/20 border-y border-slate-900">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">4단계 핵심 커리큘럼</h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
              기초 진단부터 자동화 가동까지 점진적으로 발전하는 최적의 AI 엔지니어 코스입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockRoadmapData.map((node) => (
              <div 
                key={node.id}
                className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-lime-brand-500/5 blur-xl rounded-full" />
                <span className="text-[10px] font-bold text-lime-brand-400 uppercase tracking-widest block mb-2">STAGE {node.step}</span>
                <h3 className="text-base font-bold text-white mb-2">{node.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">{node.description}</p>
                <span className="text-[11px] font-semibold text-slate-500 bg-slate-950 border border-slate-900 px-2 py-0.5 rounded-full">{node.duration}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Demo Section (#demo) */}
      <section id="demo" className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">인터랙티브 데모 체험</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
            로그인 없이도 대시보드 및 로드맵 관리 기능을 가상으로 체험해 볼 수 있습니다. 단계를 클릭해 보세요!
          </p>
        </div>

        {/* Demo Dashboard Shell */}
        <div className="bg-slate-900/30 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
          
          {/* Mock Dashboard Top Indicator */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-slate-900 pb-6">
            <div>
              <span className="text-[10px] font-bold text-lime-brand-400 uppercase tracking-widest block mb-0.5">PREVIEW DEMO</span>
              <h3 className="text-xl font-extrabold text-white">데모 코칭 로드맵 패널</h3>
            </div>
            
            {/* Progress status bar */}
            <div className="bg-slate-950 border border-slate-900 rounded-2xl p-4 w-full md:w-80 shadow-inner flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400">진척도 (체험 실시간 반영)</span>
                <span className="text-xs font-bold text-lime-brand-400">{demoProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-lime-brand-500 to-emerald-500 rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${demoProgress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[9px] text-slate-500 leading-none">
                <span>총 {totalNodes}개 단계</span>
                <span>{completedNodes}개 완료</span>
              </div>
            </div>
          </div>

          {/* Layout Grid (6:6) */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            
            {/* Left: Interactive Timeline Card List (xl:col-span-6) */}
            <div className="xl:col-span-6 space-y-12 pl-6 md:pl-10 relative before:absolute before:inset-y-2 before:left-[19px] md:before:left-[27px] before:w-[2px] before:bg-slate-800/80">
              {demoRoadmap.map((node) => {
                const isSelected = selectedNodeId === node.id;
                
                let statusBg = "";
                let iconBg = "";
                let statusLabel = "";
                let StatusIcon = HelpCircle;

                if (node.status === "completed") {
                  statusBg = "bg-lime-brand-500/5 hover:bg-lime-brand-500/10";
                  iconBg = "bg-lime-brand-500/10 text-lime-brand-400 border border-lime-brand-500/20";
                  statusLabel = "완료";
                  StatusIcon = CheckCircle2;
                } else if (node.status === "current") {
                  statusBg = "bg-amber-500/5 hover:bg-amber-500/10";
                  iconBg = "bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse";
                  statusLabel = "진행 중";
                  StatusIcon = PlayCircle;
                } else {
                  statusBg = "bg-slate-900/20 hover:bg-slate-900/30";
                  iconBg = "bg-slate-950 text-slate-600 border border-slate-800";
                  statusLabel = "대기";
                  StatusIcon = Lock;
                }

                return (
                  <div key={node.id} className="relative group transition-all">
                    {/* Dot */}
                    <div className={`absolute left-[-32px] md:left-[-41px] top-4.5 w-7 h-7 md:w-9 md:h-9 rounded-full flex items-center justify-center z-10 transition-all ${iconBg}`}>
                      <StatusIcon className="w-4 h-4 md:w-5 md:h-5" />
                    </div>

                    <button
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`w-full text-left p-5 md:p-6 rounded-2xl border transition-all cursor-pointer ${statusBg} ${
                        isSelected 
                          ? "border-lime-brand-500 bg-slate-900/80 shadow-lg shadow-lime-brand-500/5" 
                          : "border-slate-800/80"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-[10px] font-extrabold text-slate-500 tracking-wider">STAGE {node.step}</span>
                            <span className="text-slate-700">•</span>
                            <span className="text-xs text-slate-400">{node.duration}</span>
                          </div>
                          <h4 className="text-base font-bold text-white transition-colors duration-200 group-hover:text-lime-brand-400">
                            {node.title}
                          </h4>
                        </div>
                        
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          node.status === "completed" 
                            ? "bg-lime-brand-500/10 text-lime-brand-400 border-lime-brand-500/20"
                            : node.status === "current"
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                            : "bg-slate-900 text-slate-500 border-slate-800"
                        }`}>
                          {statusLabel}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">{node.description}</p>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right: Subtasks Preview Panel (xl:col-span-6) */}
            <div className="xl:col-span-6">
              {selectedNodeId !== null && (() => {
                const currentNode = demoRoadmap.find(n => n.id === selectedNodeId);
                if (!currentNode) return null;

                const isCompleted = currentNode.status === "completed";
                const isCurrent = currentNode.status === "current";

                return (
                  <div 
                    key={currentNode.id}
                    className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-6 animate-fade-in"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-lime-brand-400">STAGE {currentNode.step}</span>
                        <span className="text-slate-650">•</span>
                        <span className="text-xs text-slate-400">{currentNode.duration}</span>
                      </div>
                      <h4 className="text-lg font-bold text-white">{currentNode.title}</h4>
                    </div>

                    <div className={`p-4 rounded-xl border text-xs leading-relaxed transition-all duration-300 ${
                      isCompleted 
                        ? "bg-lime-brand-500/5 border-lime-brand-500/10 text-slate-300"
                        : isCurrent
                        ? "bg-amber-500/5 border-amber-500/10 text-slate-300"
                        : "bg-slate-950/40 border-slate-800 text-slate-400"
                    }`}>
                      <span className="font-bold text-white block mb-1">
                        {isCompleted && "✓ 완료 상태"}
                        {isCurrent && "⚡ 진행 중 상태"}
                        {!isCompleted && !isCurrent && "🔒 대기 상태"}
                      </span>
                      할 일 항목을 직접 클릭해 보세요. 모든 과제가 체크 완료되면 해당 단계 카드가 실시간으로 **완료(라임색)** 처리됩니다.
                    </div>

                    <div className="space-y-3.5">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">세부 활동 과제 목록</span>
                      <div className="space-y-2.5">
                        {currentNode.tasks.map((task) => (
                          <button
                            key={task.id}
                            onClick={() => handleToggleDemoTask(currentNode.id, task.id)}
                            className={`w-full text-left flex items-center justify-between p-3.5 rounded-xl border text-xs transition-all duration-300 cursor-pointer select-none group/task ${
                              task.isCompleted
                                ? "bg-lime-brand-500/5 border-lime-brand-500/10 text-slate-300"
                                : "bg-slate-950/40 border-slate-800/80 text-slate-400 hover:border-slate-700/80"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-4.5 h-4.5 rounded-md flex items-center justify-center border transition-all ${
                                task.isCompleted 
                                  ? "bg-lime-brand-500 border-lime-brand-500 text-slate-950" 
                                  : "border-slate-700 bg-slate-900 group-hover/task:border-lime-brand-500/50"
                              }`}>
                                {task.isCompleted && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3px]" />}
                              </div>
                              <span className={`transition-all duration-350 ${
                                task.isCompleted ? "line-through text-slate-500" : "text-slate-200"
                              }`}>
                                {task.title}
                              </span>
                            </div>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                              task.isCompleted ? "bg-lime-brand-500/10 text-lime-brand-400" : "bg-slate-800 text-slate-500"
                            }`}>
                              {task.isCompleted ? "이수완료" : "미이수"}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Tip Divider */}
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
              })()}
            </div>
            
          </div>

          {/* CTA under demo box */}
          <div className="mt-12 text-center relative z-10">
            <Link 
              href={ctaUrl}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-bold bg-lime-brand-500 text-slate-950 hover:bg-lime-brand-400 transition-all cursor-pointer shadow-lg shadow-lime-brand-500/10"
            >
              <span>로드맵 생성 및 정식 코칭 신청하기</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12 px-6 text-center text-xs text-slate-650 space-y-2">
        <div className="flex items-center justify-center gap-2 text-slate-500 mb-2">
          <Sparkles className="w-4 h-4 text-lime-brand-400" />
          <span className="font-semibold text-slate-350">LIME AI ROADMAP</span>
        </div>
        <p>&copy; {new Date().getFullYear()} Limefriends. All rights reserved.</p>
        <p className="text-slate-700">라임프렌즈 AI 코칭 로드맵 개발 프로젝트 데모 버전</p>
      </footer>

    </div>
  );
}
