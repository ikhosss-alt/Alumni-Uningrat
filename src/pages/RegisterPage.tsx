import React, { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, ArrowLeft, User, Mail, Phone, BookOpen, Calendar, Award } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    nim: "",
    name: "",
    gender: "Laki-laki",
    faculty: "Ekonomi dan Bisnis",
    major: "Manajemen",
    graduation_year: new Date().getFullYear(),
    gpa: "",
    email: "",
    phone: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        navigate("/login");
      } else {
        setError(data.message || "Registrasi gagal.");
      }
    } catch (err) {
      setError("Kesalahan koneksi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] py-12 px-6 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/5 overflow-hidden flex flex-col md:flex-row"
      >
        {/* Left Side Info */}
        <div className="md:w-1/3 bg-[#081120] p-12 text-white relative flex flex-col justify-between">
           <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C81]/40 to-transparent pointer-events-none" />
           
           <div className="relative z-10">
             <Link to="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-12 transition-colors">
               <ArrowLeft size={16} /> Kembali
             </Link>
             <div className="w-12 h-12 bg-[#0F4C81] rounded-xl flex items-center justify-center mb-6">
                <GraduationCap size={24} />
             </div>
             <h2 className="text-3xl font-bold mb-4">Gabung <br />Komunitas Alumni</h2>
             <p className="text-gray-400 text-sm leading-relaxed">
               Daftarkan diri anda untuk tetap terhubung dengan almamater dan pantau peluang karir masa depan.
             </p>
           </div>
           
           <div className="relative z-10 pt-12 space-y-6">
             <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"><BookOpen size={18} className="text-[#0F4C81]" /></div>
               <div className="text-xs font-medium text-gray-400 uppercase tracking-widest">Akses Tracer Study</div>
             </div>
             <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"><Award size={18} className="text-[#0F4C81]" /></div>
               <div className="text-xs font-medium text-gray-400 uppercase tracking-widest">Sertifikasi & Pelatihan</div>
             </div>
           </div>
        </div>

        {/* Right Side Form */}
        <div className="md:w-2/3 p-12 bg-white relative">
          <h3 className="text-2xl font-bold text-[#081120] mb-8">Formulir Registrasi</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-xs border border-red-100 italic">
                {error}
              </div>
            )}
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-2">NIM (Nomor Induk Mahasiswa)</label>
                <input required name="nim" value={formData.nim} onChange={handleChange} type="text" placeholder="12345678" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] focus:ring-0 outline-none transition-all text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-2">Nama Lengkap</label>
                <input required name="name" value={formData.name} onChange={handleChange} type="text" placeholder="John Doe" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] focus:ring-0 outline-none transition-all text-sm" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-2">Fakultas</label>
                <select name="faculty" value={formData.faculty} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] focus:ring-0 outline-none transition-all text-sm appearance-none">
                  <option>Ekonomi dan Bisnis</option>
                  <option>Teknik dan Ilmu Komputer</option>
                  <option>Hukum dan Ilmu Politik</option>
                  <option>Keguruan dan Ilmu Pendidikan</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-2">Program Studi</label>
                <select name="major" value={formData.major} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] focus:ring-0 outline-none transition-all text-sm appearance-none">
                  <option>Informatika</option>
                  <option>Sistem Informasi</option>
                  <option>Manajemen</option>
                  <option>Akuntansi</option>
                  <option>Hukum</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-2">Tahun Lulus</label>
                <input required name="graduation_year" value={formData.graduation_year} onChange={handleChange} type="number" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] focus:ring-0 outline-none transition-all text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-2">IPK Akhir</label>
                <input required name="gpa" value={formData.gpa} onChange={handleChange} type="text" placeholder="3.75" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] focus:ring-0 outline-none transition-all text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-2">Jenis Kelamin</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] focus:ring-0 outline-none transition-all text-sm">
                  <option>Laki-laki</option>
                  <option>Perempuan</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-2">Email</label>
                <input required name="email" value={formData.email} onChange={handleChange} type="email" placeholder="example@email.com" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] focus:ring-0 outline-none transition-all text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-2">Password</label>
                <input required name="password" value={formData.password} onChange={handleChange} type="password" placeholder="••••••••" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] focus:ring-0 outline-none transition-all text-sm" />
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full py-5 bg-[#0F4C81] text-white rounded-2xl font-bold hover:bg-[#1B6CA8] transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 mt-8 active:scale-95 disabled:opacity-50"
            >
              {loading ? "Memses..." : "Daftar Akun Alumni"}
            </button>
            
            <p className="text-center text-sm text-gray-500">
               Sudah punya akun? <Link to="/login" className="text-[#0F4C81] font-bold">Login Portal</Link>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
