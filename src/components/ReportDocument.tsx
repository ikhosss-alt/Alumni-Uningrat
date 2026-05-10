import React, { forwardRef } from "react";
import { GraduationCap } from "lucide-react";

export const ReportDocument = forwardRef(({ stats, alumniList }: any, ref: any) => {
  return (
    <div ref={ref} className="p-16 bg-white text-black min-h-screen">
      {/* Header Kop Surat */}
      <div className="flex items-center justify-between border-b-4 border-black pb-6 mb-10">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-[#0F4C81] rounded-2xl flex items-center justify-center text-white">
            <GraduationCap size={48} />
          </div>
          <div>
            <h1 className="text-2xl font-bold uppercase tracking-tight">Universitas Doktor Husni Ingratubun Tual</h1>
            <p className="text-sm font-medium">Sistem Informasi Manajemen Data Alumni & Tracer Study</p>
            <p className="text-[10px] text-gray-500 italic mt-1">Jl. Raya Uningrat No. 01, Tual, Maluku, Indonesia</p>
          </div>
        </div>
        <div className="text-right">
           <div className="text-xs font-bold uppercase tracking-widest text-[#0F4C81]">Laporan Resmi</div>
           <div className="text-[10px] text-gray-400 mt-1">{new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-10">
        <h2 className="text-xl font-black uppercase text-[#081120] underline decoration-2 underline-offset-8">Laporan Rekapitulasi Data Alumni</h2>
      </div>

      {/* Stats Table */}
      <div className="grid grid-cols-4 gap-4 mb-10">
         <div className="border border-gray-200 p-4 rounded-xl text-center">
            <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Total Alumni</div>
            <div className="text-2xl font-black">{stats.total}</div>
         </div>
         <div className="border border-gray-200 p-4 rounded-xl text-center">
            <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Bekerja</div>
            <div className="text-2xl font-black">{stats.working}</div>
         </div>
         <div className="border border-gray-200 p-4 rounded-xl text-center">
            <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Sesuai Bidang</div>
            <div className="text-2xl font-black text-blue-600">{stats.fits}</div>
         </div>
         <div className="border border-gray-200 p-4 rounded-xl text-center">
            <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Mencari Kerja</div>
            <div className="text-2xl font-black text-orange-600">{stats.notWorking}</div>
         </div>
      </div>

      {/* Main Table */}
      <div className="mb-12">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-50 text-[10px] font-bold uppercase">
              <th className="border border-gray-300 p-3 text-left">NIM</th>
              <th className="border border-gray-300 p-3 text-left">Nama Lengkap</th>
              <th className="border border-gray-300 p-3 text-left">Prodi</th>
              <th className="border border-gray-300 p-3 text-center">Lulus</th>
              <th className="border border-gray-300 p-3 text-center">IPK</th>
            </tr>
          </thead>
          <tbody className="text-xs">
            {alumniList.map((a: any) => (
              <tr key={a.nim}>
                <td className="border border-gray-300 p-3 font-mono">{a.nim}</td>
                <td className="border border-gray-300 p-3 font-bold">{a.name}</td>
                <td className="border border-gray-300 p-3">{a.major}</td>
                <td className="border border-gray-300 p-3 text-center">{a.graduation_year}</td>
                <td className="border border-gray-300 p-3 text-center">{a.gpa}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Signature Section */}
      <div className="mt-20 flex justify-end">
        <div className="text-center w-64">
           <p className="text-xs mb-16 italic">Tual, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', day: 'numeric' })}</p>
           <div className="border-b border-black w-full mb-1"></div>
           <p className="text-xs font-bold uppercase">Bagian Administrasi Akademik</p>
           <p className="text-[10px] text-gray-500">NIP. 19881020 201201 1 001</p>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="fixed bottom-10 left-16 right-16 flex justify-between text-[8px] text-gray-400 uppercase tracking-widest border-t pt-4 border-gray-100">
        <span>Sistem Alumni UNINGRAT v1.0 • Forward Chaining Powered</span>
        <span>Halaman 1 dari 1</span>
      </div>
    </div>
  );
});
