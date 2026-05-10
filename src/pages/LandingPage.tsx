import { motion } from "motion/react";
import { GraduationCap, BarChart3, Database, Users, ChevronRight, MapPin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#1E293B] font-sans selection:bg-[#0F4C81] selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0F4C81] rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <GraduationCap size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#081120]">UNINGRAT <span className="text-[#0F4C81]">ALUMNI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-[#0F4C81] transition-colors">Fitur</a>
            <a href="#about" className="hover:text-[#0F4C81] transition-colors">Tentang</a>
            <Link to="/login" className="px-6 py-2.5 bg-[#0F4C81] text-white rounded-full hover:bg-[#1B6CA8] transition-all shadow-md shadow-blue-500/20 active:scale-95">
              Login Portal
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-1/2 bg-gradient-to-bl from-blue-100/50 to-transparent blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/3 bg-gradient-to-tr from-[#0F4C81]/10 to-transparent blur-3xl opacity-50" />
        
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-[#0F4C81] text-xs font-bold uppercase tracking-widest mb-6 border border-blue-100">
                Premium Alumni System
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-[#081120] leading-[1.1] mb-8 tracking-tight">
                Sistem Informasi <br />
                <span className="text-[#0F4C81] bg-clip-text">Manajemen Alumni</span>
              </h1>
              <p className="text-lg text-gray-600 mb-10 max-w-xl leading-relaxed">
                Platform modern untuk pelacakan karir alumni UNINGRAT berbasis 
                <span className="font-semibold text-[#0F4C81]"> Forward Chaining </span> 
                untuk analisis tracer study yang akurat dan terintegrasi.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/login" className="group px-8 py-4 bg-[#0F4C81] text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-[#1B6CA8] transition-all shadow-xl shadow-blue-500/20 active:scale-95">
                  Portal Utama <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/register" className="px-8 py-4 bg-white text-[#1E293B] border border-gray-200 rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-sm active:scale-95">
                  Registrasi Alumni
                </Link>
              </div>
            </motion.div>
          </div>
          
          <div className="md:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10"
            >
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative">
                <img 
                   src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop" 
                   alt="Campus" 
                   className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0F4C81]/40 to-transparent" />
              </div>
              
              {/* Glass Stats Overlay */}
              <div className="absolute -bottom-6 -left-6 backdrop-blur-xl bg-white/80 p-6 rounded-3xl shadow-xl border border-white/50 max-w-[200px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <BarChart3 size={20} />
                  </div>
                  <span className="text-sm font-bold text-gray-800">85% Match</span>
                </div>
                <p className="text-xs text-gray-500 leading-tight">Alumni bekerja sesuai bidang keahlian ilmu.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#081120] mb-4">Fitur Utama Sistem</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Kami menghadirkan teknologi cerdas untuk memetakan kesuksesan lulusan kami di dunia industri.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Users />, title: "Manajemen Data", desc: "Digitalisasi database alumni dengan integrasi NIM dan biodata lengkap." },
              { icon: <Database />, title: "Tracer Study", desc: "Pantau perkembangan karir, masa tunggu, dan sebaran industri alumni." },
              { icon: <BarChart3 />, title: "Forward Chaining", desc: "Analisis cerdas kecocokan kompetensi lulusan dengan dunia kerja." }
            ].map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-[2rem] bg-[#F4F7FC] border border-gray-100 hover:border-[#0F4C81]/30 transition-all hover:shadow-xl group"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#0F4C81] mb-6 shadow-sm group-hover:bg-[#0F4C81] group-hover:text-white transition-all">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-[#081120] mb-4">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081120] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#0F4C81] rounded-xl flex items-center justify-center">
                <GraduationCap size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight">UNINGRAT</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              Membangun jembatan komunikasi antara universitas dan alumni untuk menciptakan ekosistem akademik yang berkelanjutan.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Kontak Kami</h4>
            <div className="space-y-4 text-gray-400 text-sm">
              <div className="flex items-center gap-3"><MapPin size={18} className="text-[#0F4C81]" /> Tual, Maluku, Indonesia</div>
              <div className="flex items-center gap-3"><Mail size={18} className="text-[#0F4C81]" /> info@uningrat.ac.id</div>
              <div className="flex items-center gap-3"><Phone size={18} className="text-[#0F4C81]" /> +62 811 0000 0000</div>
            </div>
          </div>
          
          <div>
             <h4 className="text-lg font-bold mb-6">Tautan Cepat</h4>
             <ul className="space-y-4 text-gray-400 text-sm">
               <li><a href="#" className="hover:text-white transition-colors">Beranda</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Statistik</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Lowongan Kerja</a></li>
               <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
             </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-16 border-t border-white/5 mt-16 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Universitas Doktor Husni Ingratubun Tual. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
