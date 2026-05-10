import { useState, useEffect, useRef } from "react";
import { 
  BarChart3, Users, GraduationCap, FileText, Settings, 
  LogOut, Menu, Search, Filter, Trash2, Edit, ChevronDown, Plus, Download, Printer, TrendingUp, CheckCircle, Clock, Zap
} from "lucide-react";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { useReactToPrint } from "react-to-print";
import { ReportDocument } from "../components/ReportDocument";

export default function AdminDashboard({ user, onLogout }: any) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [stats, setStats] = useState<any>({ total: 0, working: 0, notWorking: 0, fits: 0, notFits: 0 });
  const [alumniList, setAlumniList] = useState<any[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef,
    documentTitle: "Laporan_Alumni_UNINGRAT",
  });

  const fetchData = () => {
    fetch("/api/stats").then(res => res.json()).then(data => setStats(data));
    fetch("/api/alumni").then(res => res.json()).then(data => setAlumniList(data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (nim: string) => {
      if (confirm(`Apakah anda yakin ingin menghapus data alumni dengan NIM ${nim}?`)) {
          await fetch(`/api/alumni/${nim}`, { method: 'DELETE' });
          fetchData();
      }
  };

  return (
    <div className="flex h-screen bg-[#F4F7FC] text-[#1E293B] overflow-hidden">
      {/* Hidden Report for Printing */}
      <div className="hidden">
        <ReportDocument ref={contentRef} stats={stats} alumniList={alumniList} />
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "bg-[#081120] text-white transition-all duration-300 flex flex-col z-40 relative shadow-2xl",
        isSidebarOpen ? "w-72" : "w-20"
      )}>
        <div className="p-6 flex items-center gap-4 border-b border-white/5 mb-6">
          <div className="w-10 h-10 bg-[#0F4C81] rounded-xl flex items-center justify-center flex-shrink-0">
            <GraduationCap />
          </div>
          {isSidebarOpen && <span className="font-bold tracking-tight text-lg">UNINGRAT <span className="text-[#0F4C81]">ADMIN</span></span>}
        </div>

        <nav className="flex-1 px-4 space-y-2">
           <SidebarItem icon={<BarChart3 size={20} />} label="Dashboard" to="/admin" isOpen={isSidebarOpen} />
           <SidebarItem icon={<Users size={20} />} label="Data Alumni" to="/admin/alumni" isOpen={isSidebarOpen} />
           <SidebarItem icon={<Zap size={20} />} label="Forward Chaining" to="/admin/forward" isOpen={isSidebarOpen} />
           <SidebarItem icon={<FileText size={20} />} label="Laporan" to="/admin/reports" isOpen={isSidebarOpen} />
           <SidebarItem icon={<Settings size={20} />} label="Profil Admin" to="/admin/profile" isOpen={isSidebarOpen} />
        </nav>

        <div className="p-4 border-t border-white/5">
           <button 
             onClick={onLogout}
             className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all font-medium text-sm"
           >
             <LogOut size={20} />
             {isSidebarOpen && <span>Keluar Sistem</span>}
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 shadow-sm">
           <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
             <Menu size={20} />
           </button>
           <div className="flex items-center gap-4">
             <div className="text-right">
               <div className="text-sm font-bold text-[#081120]">{user.name}</div>
               <div className="text-[10px] uppercase tracking-widest text-[#0F4C81] font-bold">Main Superintendent</div>
             </div>
             <img src={`https://ui-avatars.com/api/?name=${user.name}&background=0F4C81&color=fff`} className="w-10 h-10 rounded-xl border-2 border-blue-50 shadow-sm" alt="Admin" />
           </div>
        </header>

        {/* Dynamic Route View */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <Routes>
            <Route index element={<DashboardSummary stats={stats} />} />
            <Route path="alumni" element={<AlumniListPage alumniList={alumniList} onDelete={handleDelete} />} />
            <Route path="forward" element={<ForwardChainingAdmin stats={stats} />} />
            <Route path="reports" element={<AdminReports stats={stats} onPrint={handlePrint} />} />
            <Route path="profile" element={<AdminProfile user={user} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

// ... SidebarItem and other existing functions remain similar but with added/updated logic ...

function AlumniListPage({ alumniList, onDelete }: any) {
  const [search, setSearch] = useState("");

  const filteredAlumni = alumniList.filter((a: any) => 
    a.name.toLowerCase().includes(search.toLowerCase()) || 
    a.nim.includes(search) ||
    a.major.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-[#081120]">Manajemen Alumni</h1>
          <p className="text-sm text-gray-500">Kelola database alumni UNINGRAT.</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-blue-900/5 border border-gray-50">
        <div className="flex items-center gap-4 mb-8">
           <div className="flex-1 relative group">
             <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#0F4C81] transition-colors" />
             <input 
               type="text" 
               placeholder="Cari Alumni (NIM, Nama, Prodi)..." 
               value={search}
               onChange={(e) => setSearch(e.target.value)}
               className="w-full bg-gray-50 border border-gray-100 py-3.5 pl-12 pr-4 rounded-2xl text-sm outline-none focus:border-[#0F4C81] focus:bg-white transition-all shadow-sm"
             />
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
                <th className="pb-6 pl-2">Alumni</th>
                <th className="pb-6">Fakultas / Prodi</th>
                <th className="pb-6 text-center">Status</th>
                <th className="pb-6 text-right pr-2">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredAlumni.map((a: any) => (
                <tr key={a.nim} className="border-b border-gray-50 group hover:bg-blue-50/30 transition-colors">
                  <td className="py-6 pl-2">
                    <div className="flex items-center gap-4">
                      <img src={`https://ui-avatars.com/api/?name=${a.name}&background=random`} className="w-10 h-10 rounded-xl" alt="" />
                      <div>
                        <div className="font-bold text-[#081120]">{a.name}</div>
                        <div className="text-xs text-[#0F4C81] font-bold">{a.nim}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-6">
                    <div className="font-medium text-gray-600">{a.faculty}</div>
                    <div className="text-[10px] text-gray-400 uppercase font-bold">{a.major}</div>
                  </td>
                  <td className="py-6 text-center">
                     <span className="px-3 py-1 bg-green-50 text-green-600 border border-green-100 rounded-full text-[10px] font-bold uppercase tracking-wider">Aktif</span>
                  </td>
                  <td className="py-6 text-right pr-2">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => onDelete(a.nim)} className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ForwardChainingAdmin({ stats }: any) {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
       <div className="bg-[#081120] rounded-[2.5rem] p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#0F4C81]/20 rounded-full blur-[120px] -mr-48 -mt-48" />
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
             <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F4C81]/30 border border-[#0F4C81]/50 rounded-xl text-blue-400 text-xs font-black uppercase tracking-widest mb-6">
                   Reasoning Engine Active
                </div>
                <h1 className="text-4xl font-extrabold mb-6">Metode <br /><span className="text-[#0F4C81]">Forward Chaining</span></h1>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                   Sistem menggunakan aturan deduktif untuk memetakan status pekerjaan alumni berdasarkan data tracer study dan mencocokkannya dengan profil akademik.
                </p>
                <div className="flex gap-12">
                   <div>
                      <div className="text-3xl font-black text-white">{stats.fits}</div>
                      <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Sesuai Bidang</div>
                   </div>
                   <div className="w-px h-12 bg-white/10" />
                   <div>
                      <div className="text-3xl font-black text-white">{stats.notFits}</div>
                      <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Lainnya</div>
                   </div>
                </div>
             </div>
             
             <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl space-y-6">
                <h3 className="font-bold text-lg mb-4 text-[#0F4C81]">Rule Base System</h3>
                <RuleItem rule="IF Bekerja + (Field/Pos MATCH Major)" result="Bekerja Sesuai Bidang" />
                <RuleItem rule="IF Bekerja + (Field/Pos NO MATCH Major)" result="Bekerja Tidak Sesuai" />
                <RuleItem rule="IF Status = Belum Bekerja" result="Belum Bekerja" />
             </div>
          </div>
       </div>

       <div className="bg-white rounded-3xl p-8 shadow-xl shadow-blue-900/5 border border-gray-50">
          <h3 className="text-xl font-bold mb-6">Statistik Kepuasan Kurikulum</h3>
          <div className="p-10 text-center border-2 border-dashed border-gray-100 rounded-[2rem]">
             <BarChart3 size={48} className="text-gray-200 mx-auto mb-4" />
             <p className="text-sm text-gray-400">Analisis tren kurikulum tahun {new Date().getFullYear()} sedang dihitung secara real-time.</p>
          </div>
       </div>
    </div>
  );
}

function RuleItem({ rule, result }: any) {
  return (
    <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/5">
       <div className="text-[10px] font-mono text-gray-400">{rule}</div>
       <div className="text-[10px] font-bold text-white bg-[#0F4C81] px-3 py-1 rounded-lg uppercase tracking-wider">{result}</div>
    </div>
  );
}

function SidebarItem({ icon, label, to, isOpen }: any) {
  return (
    <Link to={to} className="flex items-center gap-4 px-4 py-3.5 hover:bg-white/5 rounded-xl transition-all group relative overflow-hidden">
       <div className="text-blue-400 group-hover:text-white transition-colors">{icon}</div>
       {isOpen && <span className="text-sm font-semibold text-gray-400 group-hover:text-white transition-colors">{label}</span>}
    </Link>
  );
}

function AdminReports({ stats, onPrint }: any) {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-[#081120]">Laporan & Statistik</h1>
          <p className="text-sm text-gray-500">Export data alumni untuk kebutuhan universitas.</p>
        </div>
        <button onClick={onPrint} className="flex items-center gap-2 px-5 py-3 bg-[#0F4C81] text-white rounded-2xl text-sm font-bold shadow-lg active:scale-95 transition-all">
          <Printer size={18} /> Cetak Laporan Penuh
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
         <ReportCard title="Laporan Data Alumni" desc="Daftar rekapitulasi seluruh alumni kampus." count={stats.total} icon={<Users className="text-blue-500" />} />
         <ReportCard title="Hasil Tracer Study" desc="Statistik keterserapan kerja alumni." count={stats.working} icon={<TrendingUp className="text-green-500" />} />
         <ReportCard title="Forward Chaining" desc="Hasil sinkronisasi industri & kurikulum." count={stats.fits} icon={<Zap className="text-indigo-500" />} />
         <ReportCard title="Waiting List" desc="Alumni dalam masa transisi pasca lulus." count={stats.notWorking} icon={<Clock className="text-orange-500" />} />
      </div>
    </div>
  );
}

function DashboardSummary({ stats }: any) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-3xl font-black text-[#081120] tracking-tight">Overview <span className="text-[#0F4C81]">Dashboard</span></h1>
           <p className="text-sm text-gray-500">Pusat data alumni Universitas Doktor Husni Ingratubun Tual.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <StatCard title="Total Alumni" val={stats.total} icon={<Users className="text-blue-500" />} color="bg-blue-500/10" />
        <StatCard title="Bekerja" val={stats.working} icon={<TrendingUp className="text-green-500" />} color="bg-green-500/10" />
        <StatCard title="Match Pro" val={stats.fits} icon={<CheckCircle className="text-indigo-500" />} color="bg-indigo-500/10" />
        <StatCard title="Belum Bekerja" val={stats.notWorking} icon={<Clock className="text-orange-500" />} color="bg-orange-500/10" />
      </div>

      <div className="grid md:grid-cols-3 gap-8">
         <div className="md:col-span-2 bg-white rounded-[2.5rem] p-10 shadow-xl shadow-blue-900/5 border border-gray-50">
            <h3 className="font-bold text-xl mb-8">Statistik Keterserapan Alumni</h3>
            <div className="h-72 flex items-end gap-10">
               <GraphBar height="85%" label="TI" color="bg-[#0F4C81]" />
               <GraphBar height="60%" label="Ekonomi" color="bg-[#1B6CA8]" />
               <GraphBar height="45%" label="Hukum" color="bg-blue-400" />
               <GraphBar height="75%" label="Teknik" color="bg-indigo-500" />
               <GraphBar height="30%" label="FKIP" color="bg-slate-400" />
            </div>
         </div>
         
         <div className="bg-[#081120] rounded-[2.5rem] p-10 text-white shadow-2xl flex flex-col justify-between">
            <div>
               <h3 className="font-bold text-xl mb-2">Forward Chaining</h3>
               <p className="text-gray-500 text-xs leading-relaxed">Persentase alumni bekerja sesuai bidang studi utama.</p>
            </div>
            
            <div className="text-center py-8">
               <div className="text-6xl font-black text-blue-400 mb-2">{Math.round((stats.fits / (stats.working || 1)) * 100)}%</div>
               <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0F4C81]">Curriculum Match</div>
            </div>
            
            <div className="space-y-4">
               <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0F4C81]" style={{ width: `${(stats.fits / (stats.total || 1)) * 100}%` }} />
               </div>
               <p className="text-[10px] text-gray-500 text-center uppercase tracking-widest font-bold">Base Rule Inference Engine</p>
            </div>
         </div>
      </div>
    </div>
  );
}

function StatCard({ title, val, icon, color }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-50 flex items-center gap-6 group hover:translate-y-[-4px] transition-all">
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-2xl", color)}>
        {icon}
      </div>
      <div>
        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{title}</div>
        <div className="text-2xl font-black text-[#081120]">{val}</div>
      </div>
    </div>
  );
}

function GraphBar({ height, label, color }: any) {
  return (
    <div className="flex-1 flex flex-col items-center gap-4 group">
      <div className="w-full h-full flex flex-col justify-end relative">
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-black opacity-0 group-hover:opacity-100 transition-opacity">{height}</div>
        <div className={cn("w-full rounded-2xl shadow-lg transform group-hover:scale-105 transition-all", color)} style={{ height }}></div>
      </div>
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</span>
    </div>
  );
}

function ReportCard({ title, desc, count, icon }: any) {
  return (
    <div className="p-8 bg-white rounded-[2rem] shadow-xl shadow-blue-900/5 border border-gray-50 flex items-center justify-between group hover:border-[#0F4C81]/40 transition-all cursor-default">
       <div className="flex-1">
          <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mb-6">{icon}</div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-[#0F4C81] transition-colors">{title}</h3>
          <p className="text-sm text-gray-400 leading-relaxed mb-6 mr-8">{desc}</p>
          <div className="text-3xl font-black text-[#081120]">{count} <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold ml-2">Total Records</span></div>
       </div>
    </div>
  );
}

function AdminProfile({ user }: any) {
  return (
    <div className="max-w-xl mx-auto py-10 animate-in zoom-in-95 duration-500">
       <div className="bg-white rounded-[2.5rem] p-12 shadow-2xl shadow-blue-900/5 border border-gray-50 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-[#0F4C81]" />
          <img src={`https://ui-avatars.com/api/?name=${user.name}&background=0F4C81&color=fff&size=200`} className="w-32 h-32 rounded-[2.5rem] mx-auto mb-6 shadow-xl border-4 border-white" alt="" />
          <h3 className="text-3xl font-black text-[#081120] mb-2">{user.name}</h3>
          <p className="text-[#0F4C81] text-xs font-black uppercase tracking-[0.2em] mb-10">Main System Admin</p>
          
          <div className="space-y-4 text-left">
             <div className="flex justify-between items-center py-4 border-b border-gray-50">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Username</span>
                <span className="text-sm font-bold">{user.username}</span>
             </div>
             <div className="flex justify-between items-center py-4 border-b border-gray-50">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Status</span>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">Super Verified</span>
             </div>
          </div>
          
          <button className="w-full mt-10 py-5 bg-[#081120] text-white rounded-2xl font-bold hover:bg-[#1B6CA8] transition-all shadow-xl active:scale-95">
             Edit Profile Admin
          </button>
       </div>
    </div>
  );
}
