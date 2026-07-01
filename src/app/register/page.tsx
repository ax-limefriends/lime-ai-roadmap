"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  User, 
  Lock, 
  Mail, 
  ArrowRight, 
  Sparkles, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  ShieldAlert 
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("student"); // 기본 역할은 student

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // 비밀번호 검증
    if (password !== confirmPassword) {
      setError("입력한 비밀번호가 서로 일치하지 않습니다.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "회원가입 중 오류가 발생했습니다.");
        setIsLoading(false);
      } else {
        setSuccess(true);
        setIsLoading(false);
        // 가입 완료 배너를 1.5초 띄운 후 로그인 페이지로 리다이렉트
        setTimeout(() => {
          router.push("/login");
        }, 1500);
      }
    } catch (err) {
      setError("서버와 통신하는 중 오류가 발생했습니다. 다시 시도해 주세요.");
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 overflow-hidden px-4 py-12">
      {/* Dynamic Background Blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-lime-brand-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none" />

      {/* Main card */}
      <div className="w-full max-w-md z-10">
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-8 shadow-2xl shadow-slate-950/50">
          
          {/* Header */}
          <div className="flex flex-col items-center mb-8 text-center">
            <div className="inline-flex items-center justify-center p-3 bg-lime-brand-500/10 rounded-2xl border border-lime-brand-500/20 mb-4 animate-pulse">
              <Sparkles className="w-6 h-6 text-lime-brand-400" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white mb-2">
              Sign Up
            </h1>
            <p className="text-sm text-slate-400">
              라임프렌즈 AI 코칭 로드맵의 회원이 되어보세요.
            </p>
          </div>

          {/* Success Notification */}
          {success ? (
            <div className="space-y-4 text-center py-6 animate-fade-in">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-lime-brand-500/10 border border-lime-brand-500/30 rounded-full text-lime-brand-400 mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white">회원가입 완료!</h3>
                <p className="text-xs text-slate-400">
                  잠시 후 로그인 페이지로 자동으로 이동합니다.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Alert Error Message */}
              {error && (
                <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Registration Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5" htmlFor="name">
                    이름
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="홍길동"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-650 focus:outline-none focus:border-lime-brand-500 focus:ring-2 focus:ring-lime-brand-500/20 text-sm transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5" htmlFor="email">
                    이메일 주소
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="user@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-650 focus:outline-none focus:border-lime-brand-500 focus:ring-2 focus:ring-lime-brand-500/20 text-sm transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Role selection radio group */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                    회원 권한 역할
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className={`flex items-center justify-center gap-2 p-2.5 border rounded-xl cursor-pointer text-xs font-bold transition-all ${
                      role === "student"
                        ? "bg-lime-brand-500/10 border-lime-brand-500/50 text-lime-brand-400"
                        : "border-slate-800 bg-slate-950/40 text-slate-500 hover:border-slate-700/50"
                    }`}>
                      <input 
                        type="radio" 
                        name="role" 
                        value="student" 
                        checked={role === "student"}
                        onChange={() => setRole("student")}
                        className="hidden" 
                      />
                      일반 교육생
                    </label>
                    <label className={`flex items-center justify-center gap-2 p-2.5 border rounded-xl cursor-pointer text-xs font-bold transition-all ${
                      role === "consultant"
                        ? "bg-lime-brand-500/10 border-lime-brand-500/50 text-lime-brand-400"
                        : "border-slate-800 bg-slate-950/40 text-slate-500 hover:border-slate-700/50"
                    }`}>
                      <input 
                        type="radio" 
                        name="role" 
                        value="consultant" 
                        checked={role === "consultant"}
                        onChange={() => setRole("consultant")}
                        className="hidden" 
                      />
                      컨설턴트
                    </label>
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5" htmlFor="password">
                    비밀번호
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      id="password"
                      type="password"
                      required
                      placeholder="• • • • • • • •"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-650 focus:outline-none focus:border-lime-brand-500 focus:ring-2 focus:ring-lime-brand-500/20 text-sm transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5" htmlFor="confirmPassword">
                    비밀번호 확인
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      id="confirmPassword"
                      type="password"
                      required
                      placeholder="• • • • • • • •"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-650 focus:outline-none focus:border-lime-brand-500 focus:ring-2 focus:ring-lime-brand-500/20 text-sm transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-4 mt-2 bg-gradient-to-r from-lime-brand-500 to-emerald-600 hover:from-lime-brand-600 hover:to-emerald-700 text-slate-950 font-bold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-lime-brand-500/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group text-sm"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4.5 h-4.5 animate-spin" />
                      <span>회원등록 중...</span>
                    </>
                  ) : (
                    <>
                      <span>회원가입하기</span>
                      <ArrowRight className="w-4.5 h-4.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            </>
          )}

          {/* Login Link Portal */}
          <div className="mt-6 pt-6 border-t border-slate-800/60 text-center text-xs">
            <span className="text-slate-500">이미 계정이 있으신가요? </span>
            <Link href="/login" className="text-lime-brand-400 font-bold hover:underline">
              로그인하기
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
