import React, { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, Eye, EyeOff, Lock, User, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/src/lib/utils";

export default function LoginPage({ onLogin }: { onLogin: (user: any) => void }) {
  const [role, setRole] = useState<"admin" | "alumni">("alumni");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role })
      });
      const data = await res.json();
      
      if (data.success) {
        onLogin(data.user);
        navigate(role === "admin" ? "/admin" : "/alumni");
      } else {
        setError(data.message || "Login gagal. Periksa kembali NIM/Username dan Password anda.");
      }
    } catch (err) {
      setError("Terjadi kesalahan koneksi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-[#081120]">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[10%] left-[10%] w-[40%] h-[40%] bg-[#0F4C81]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] bg-[#1B6CA8]/10 rounded-full blur-[120px]" />
      </div>

      <Link to="/" className="absolute top-8 left-8 text-white/50 hover:text-white flex items-center gap-2 text-sm transition-all group">
         <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Kembali ke Beranda
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[2.5rem] p-10 shadow-2xl overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C81]/10 to-transparent pointer-events-none" />
          
          <div className="text-center mb-10 relative">
            <div className="w-16 h-16 bg-[#0F4C81] rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-blue-500/20">
              <GraduationCap size={32} />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Selamat Datang</h1>
            <p className="text-gray-400 text-sm">Masuk ke sistem informasi alumni UNINGRAT</p>
          </div>

          <div className="flex bg-white/5 p-1.5 rounded-2xl mb-8 border border-white/5">
            <button 
              onClick={() => setRole("alumni")}
              className={cn(
                "flex-1 py-3 text-sm font-bold rounded-xl transition-all",
                role === "alumni" ? "bg-[#0F4C81] text-white shadow-lg" : "text-gray-400 hover:text-white"
              )}
            >
              Portal Alumni
            </button>
            <button 
              onClick={() => setRole("admin")}
              className={cn(
                "flex-1 py-3 text-sm font-bold rounded-xl transition-all",
                role === "admin" ? "bg-[#0F4C81] text-white shadow-lg" : "text-gray-400 hover:text-white"
              )}
            >
              Administrator
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs p-4 rounded-xl text-center">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-4">
                {role === "admin" ? "Username" : "NIM Alumni"}
              </label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#0F4C81] transition-colors" size={20} />
                <input 
                  type="text" 
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={role === "admin" ? "admin" : "Contoh: 12345678"}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-500 outline-none focus:border-[#0F4C81] focus:bg-white/10 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-4">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#0F4C81] transition-colors" size={20} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-white placeholder-gray-500 outline-none focus:border-[#0F4C81] focus:bg-white/10 transition-all font-medium"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between px-2 pt-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded bg-white/10 border-white/10 text-[#0F4C81] focus:ring-0" />
                <span className="text-sm text-gray-400 group-hover:text-gray-300">Ingat Saya</span>
              </label>
              <a href="#" className="text-sm text-[#0F4C81] font-bold hover:text-[#1B6CA8]">Lupa Password?</a>
            </div>

            <button 
              disabled={loading}
              className="w-full py-4 bg-[#0F4C81] text-white rounded-2xl font-bold hover:bg-[#1B6CA8] transition-all shadow-xl shadow-blue-500/20 active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                "Masuk Sekarang"
              )}
            </button>
          </form>

          {role === "alumni" && (
            <p className="text-center text-gray-400 text-sm mt-8">
              Belum terdaftar? <Link to="/register" className="text-[#0F4C81] font-bold hover:text-[#1B6CA8]">Daftar Disini</Link>
            </p>
          )}
        </div>
        
        <p className="text-center text-gray-600 text-xs mt-8 uppercase tracking-[0.2em] font-medium italic">
          UNINGRAT • QUALITY • INTEGRITY • EXCELLENCE
        </p>
      </motion.div>
    </div>
  );
}
