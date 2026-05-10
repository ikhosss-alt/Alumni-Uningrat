import React, { useState, useEffect } from "react";
import { 
  BarChart3, GraduationCap, User, FileEdit, LogOut, Menu, 
  MapPin, Briefcase, DollarSign, Calendar, Info, CheckCircle2, ChevronRight, LayoutDashboard
} from "lucide-react";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { motion } from "motion/react";

export default function AlumniDashboard({ user, onLogout }: any) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [fullData, setFullData] = useState<any>(null);

  const refreshData = () => {
    fetch(`/api/alumni/${user.nim}`)
      .then(res => res.json())
      .then(data => setFullData(data));
  };

  useEffect(() => {
    refreshData();
  }, [user.nim]);

  return (
    <div className="flex h-screen bg-[#F4F7FC] text-[#1E293B] overflow-hidden">
      {/* Sidebar */}
      <aside className={cn(
        "bg-[#0F4C81] text-white transition-all duration-300 flex flex-col z-40 relative shadow-2xl",
        isSidebarOpen ? "w-72" : "w-20"
      )}>
        <div className="p-6 flex items-center gap-4 border-b border-white/10 mb-6">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0 text-[#0F4C81]">
            <GraduationCap />
          </div>
          {isSidebarOpen && <span className="font-bold tracking-tight text-lg uppercase">Portal Alumni</span>}
        </div>

        <nav className="flex-1 px-4 space-y-2">
           <SidebarItem icon={<LayoutDashboard size={20} />} label="Overview" to="/alumni" isOpen={isSidebarOpen} />
           <SidebarItem icon={<FileEdit size={20} />} label="Tracer Study" to="/alumni/tracer" isOpen={isSidebarOpen} />
           <SidebarItem icon={<User size={20} />} label="Profil Saya" to="/alumni/profile" isOpen={isSidebarOpen} />
        </nav>

        <div className="p-4 border-t border-white/10">
           <button 
             onClick={onLogout}
             className="w-full flex items-center gap-4 px-4 py-3 text-blue-200 hover:bg-white/10 rounded-xl transition-all font-medium text-sm"
           >
             <LogOut size={20} />
             {isSidebarOpen && <span>Logout</span>}
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 shadow-sm">
           <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
             <Menu size={20} />
           </button>
           <div className="flex items-center gap-4">
             <div className="text-right">
               <div className="text-sm font-bold text-[#081120]">{user.name}</div>
               <div className="text-[10px] uppercase tracking-widest text-[#0F4C81] font-bold">Mahasiswa Lulusan</div>
             </div>
             <img src={`https://ui-avatars.com/api/?name=${user.name}&background=0F4C81&color=fff`} className="w-10 h-10 rounded-xl border-2 border-blue-50 shadow-sm" alt="Alumni" />
           </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <Routes>
            <Route index element={<AlumniOverview data={fullData} />} />
            <Route path="tracer" element={<TracerForm nim={user.nim} onComplete={refreshData} />} />
            <Route path="profile" element={<AlumniProfile user={user} data={fullData} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, to, isOpen }: any) {
    return (
      <Link to={to} className="flex items-center gap-4 px-4 py-3.5 hover:bg-white/10 rounded-xl transition-all group relative overflow-hidden">
         <div className="text-blue-100 group-hover:text-white transition-colors">{icon}</div>
         {isOpen && <span className="text-sm font-semibold text-blue-50 group-hover:text-white transition-colors">{label}</span>}
      </Link>
    );
}

function AlumniOverview({ data }: any) {
  if (!data) return <div className="flex items-center justify-center p-20"><div className="w-10 h-10 border-4 border-[#0F4C81] border-t-transparent rounded-full animate-spin" /></div>;

  const hasTracer = !!data.forward;

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-bold uppercase tracking-wider mb-3 border border-green-100">
             Status Aktif Alumni
           </div>
           <h1 className="text-3xl font-extrabold text-[#081120]">Halo, {data.name}!</h1>
           <p className="text-sm text-gray-500 mt-1">Lulus dari program studi <span className="font-bold text-[#0F4C81]">{data.major}</span> tahun {data.graduation_year}.</p>
        </div>
        {!hasTracer && (
             <Link to="/alumni/tracer" className="px-6 py-3 bg-[#0F4C81] text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-[#1B6CA8] transition-all shadow-xl shadow-blue-500/20 shadow-lg active:scale-95">
                Isi Tracer Study Baru <ChevronRight size={18} />
             </Link>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
         {/* Profile Summary Card */}
         <div className="md:col-span-2 space-y-8">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-gray-50 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full -mr-32 -mt-32 blur-3xl" />
               <h3 className="text-xl font-bold mb-8 relative flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg text-[#0F4C81]"><Info size={20} /></div>
                  Ringkasan Akademik
               </h3>
               
               <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
                  <div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">NIM</div>
                    <div className="font-bold text-lg text-[#081120]">{data.nim}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Fakultas</div>
                    <div className="font-bold text-sm text-gray-600">{data.faculty}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Gelar</div>
                    <div className="font-bold text-lg text-[#081120]">S.Kom</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">IPK</div>
                    <div className="font-bold text-2xl text-[#0F4C81]">{data.gpa}</div>
                  </div>
               </div>
            </div>

            {hasTracer ? (
              <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-gray-50">
                 <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    <div className="p-2 bg-[#0F4C81] rounded-lg text-white"><Briefcase size={20} /></div>
                    Status Karir Terakhir
                 </h3>
                 <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                       <DetailRow label="Employment Status" val={data.tracer.employment_status} />
                       <DetailRow label="Perusahaan" val={data.tracer.company} />
                       <DetailRow label="Jabatan/Role" val={data.tracer.position} />
                    </div>
                    <div className="space-y-4">
                       <DetailRow label="Bidang Kerja" val={data.tracer.field} />
                       <DetailRow label="Estimasi Gaji" val={`Rp ${data.tracer.salary.toLocaleString()}`} />
                       <DetailRow label="Masa Tunggu" val={`${data.tracer.waiting_time} Bulan`} />
                    </div>
                 </div>
              </div>
            ) : (
              <div className="bg-[#081120] rounded-[2.5rem] p-12 text-white text-center shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#0F4C81]/20 to-transparent pointer-events-none" />
                 <h3 className="text-2xl font-bold mb-4">Lengkapi Tracer Study Anda</h3>
                 <p className="text-gray-400 text-sm max-w-sm mx-auto mb-8">
                   Data anda sangat berharga bagi evaluasi kurikulum universitas kami dan akreditasi prodi.
                 </p>
                 <Link to="/alumni/tracer" className="px-8 py-4 bg-[#0F4C81] rounded-2xl font-bold hover:bg-[#1B6CA8] transition-all inline-block shadow-xl shadow-blue-500/20 active:scale-95">
                    Mulai Sekarang
                 </Link>
              </div>
            )}
         </div>

         {/* Forward Chaining Sidebar */}
         <div className="space-y-6">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-blue-900/5 border border-gray-50 h-full">
               <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
                 <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><BarChart3 size={20} /></div>
                 Analysis Engine
               </h3>
               
               {hasTracer ? (
                  <div className="space-y-8">
                     <div className="text-center">
                        <div className={cn(
                           "text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-4 border",
                           data.forward.result_category.includes("Sesuai") ? "bg-green-50 text-green-600 border-green-100" : "bg-orange-50 text-orange-600 border-orange-100"
                        )}>
                           {data.forward.result_category}
                        </div>
                        <div className="text-5xl font-black text-[#081120] mb-2">9.5 <span className="text-sm font-bold text-gray-400 uppercase">Score</span></div>
                        <p className="text-xs text-gray-500 italic">Analisis kecocokan bidang kerja berbasis Forward Chaining.</p>
                     </div>
                     
                     <div className="space-y-4 pt-8 border-t border-gray-50">
                        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sistem Reasoning:</div>
                        <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100 text-sm text-indigo-900 leading-relaxed italic">
                           "{data.forward.reasoning}"
                        </div>
                     </div>
                     
                     <div className="pt-4 flex items-center gap-2 text-[10px] text-green-600 font-bold uppercase tracking-widest">
                        <CheckCircle2 size={12} /> Hasil Terverifikasi Sistem
                     </div>
                  </div>
               ) : (
                  <div className="text-center py-10">
                     <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mx-auto mb-6">
                        <BarChart3 size={32} />
                     </div>
                     <p className="text-sm text-gray-400 italic leading-relaxed">
                        Hasil analisis forward chaining akan muncul setelah anda mengisi data tracer study.
                     </p>
                  </div>
               )}
            </div>
         </div>
      </div>
    </div>
  );
}

function TracerForm({ nim, onComplete }: any) {
  const [formData, setFormData] = useState({
    alumni_id: nim,
    employment_status: "Bekerja",
    company: "",
    position: "",
    field: "",
    salary: "",
    waiting_time: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/tracer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        onComplete();
        setTimeout(() => navigate("/alumni"), 2000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
         <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl">
            <CheckCircle2 size={48} />
         </motion.div>
         <h2 className="text-3xl font-extrabold text-[#081120]">Berhasil Terkirim!</h2>
         <p className="text-gray-500 italic max-w-sm">Data anda sedang dianalisis oleh sistem Forward Chaining kami. Mengalihkan ke dashboard...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-10 animate-in slide-in-from-bottom-4 duration-500">
       <div className="text-center">
          <h1 className="text-3xl font-extrabold text-[#081120]">Tracer Study Formulir</h1>
          <p className="text-gray-500 text-sm mt-2 font-medium">Bantu kami meningkatkan kualitas pendidikan dengan data karir anda.</p>
       </div>
       
       <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-blue-900/5 border border-gray-50 space-y-8">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-2">Status Pekerjaan Saat Ini</label>
            <select name="employment_status" value={formData.employment_status} onChange={handleChange} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] outline-none font-medium transition-all appearance-none cursor-pointer">
               <option>Bekerja</option>
               <option>Belum Bekerja</option>
               <option>Wirausaha</option>
               <option>Studi Lanjut</option>
            </select>
          </div>

          {formData.employment_status !== "Belum Bekerja" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-2">Nama Instansi / Perusahaan</label>
                  <input required name="company" value={formData.company} onChange={handleChange} type="text" placeholder="Contoh: PT. Teknologi Indonesia" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] outline-none font-medium transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-2">Jabatan / Posisi</label>
                  <input required name="position" value={formData.position} onChange={handleChange} type="text" placeholder="Contoh: Senior Developer" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] outline-none font-medium transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-2">Bidang Pekerjaan (Spesifik)</label>
                  <input required name="field" value={formData.field} onChange={handleChange} type="text" placeholder="Contoh: Pengembangan Software / Cloud Computing" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] outline-none font-medium transition-all" />
                  <p className="text-[10px] text-gray-400 italic px-2">Sistem akan mencocokkan bidang ini dengan prodi anda.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2"><DollarSign size={14} /> Gaji Bulanan</label>
                    <input required name="salary" value={formData.salary} onChange={handleChange} type="number" placeholder="Nominal angka" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] outline-none font-medium transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-2 flex items-center gap-2"><Calendar size={14} /> Masa Tunggu Kerja (Bulan)</label>
                    <input required name="waiting_time" value={formData.waiting_time} onChange={handleChange} type="number" placeholder="0 jika langsung bekerja" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-[#0F4C81] outline-none font-medium transition-all" />
                  </div>
              </div>
            </motion.div>
          )}

          <button 
            disabled={loading}
            className="w-full py-5 bg-[#0F4C81] text-white rounded-[2rem] font-bold hover:bg-[#1B6CA8] transition-all shadow-xl shadow-blue-500/20 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 mt-10"
          >
            {loading ? "Analisis Data..." : "Kirim & Analisis Forward Chaining"}
          </button>
       </form>
    </div>
  );
}

function DetailRow({ label, val }: any) {
  return (
    <div className="flex flex-col">
       <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{label}</span>
       <span className="text-sm font-bold text-[#081120]">{val || "-"}</span>
    </div>
  );
}

function AlumniProfile({ data }: any) {
    if (!data) return null;
    return (
      <div className="max-w-2xl mx-auto space-y-10 animate-in zoom-in-95 duration-500">
         <div className="text-center">
           <h1 className="text-3xl font-extrabold text-[#081120]">Profil Alumni</h1>
           <p className="text-sm text-gray-500 mt-2">Data resmi yang terdaftar di database UNINGRAT.</p>
         </div>
         
         <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-blue-900/5 border border-gray-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0F4C81]/10 rounded-bl-[5rem] pointer-events-none" />
            
            <div className="flex flex-col items-center mb-12">
               <img src={`https://ui-avatars.com/api/?name=${data.name}&background=0F4C81&color=fff&size=200`} className="w-32 h-32 rounded-[2.5rem] shadow-xl border-4 border-white mb-6" alt="" />
               <h3 className="text-3xl font-black text-[#081120]">{data.name}</h3>
               <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0F4C81] mt-1">Class of {data.graduation_year}</span>
            </div>
            
            <div className="space-y-6">
                <ProfileField label="NIM / ID" val={data.nim} />
                <ProfileField label="Program Studi" val={data.major} />
                <ProfileField label="Email Kampus" val={data.email} />
                <ProfileField label="Nomor WhatsApp" val={data.phone} />
                <ProfileField label="IPK Lulus" val={data.gpa} />
            </div>
            
            <button className="w-full py-5 bg-[#081120] text-white rounded-2xl font-bold mt-12 hover:bg-[#1B6CA8] transition-all shadow-xl active:scale-95">
                Update Data Kontak
            </button>
         </div>
      </div>
    );
}

function ProfileField({ label, val }: any) {
    return (
      <div className="flex justify-between items-center py-4 border-b border-gray-50 group">
         <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</span>
         <span className="text-sm font-bold text-[#081120] group-hover:text-[#0F4C81] transition-colors">{val}</span>
      </div>
    );
}
