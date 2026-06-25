import React from "react";
import { HelpCircle, Bell, ArrowLeft, ShieldCheck } from "lucide-react";
import { LecturerProfile } from "../types";

interface TopBarProps {
  currentTab: string;
  onBackToAnalyze?: () => void;
  showBackButton?: boolean;
  profile: LecturerProfile;
}

export const TopBar: React.FC<TopBarProps> = ({ currentTab, onBackToAnalyze, showBackButton, profile }) => {
  const getPageDetails = () => {
    if (showBackButton) {
      return {
        title: "Hasil Analisis",
        breadcrumbs: ["Portal", "Hasil Deteksi"],
      };
    }
    switch (currentTab) {
      case "analyze":
        return {
          title: "Deteksi Keaslian Esai",
          breadcrumbs: ["Portal", "Deteksi Utama"],
        };
      case "history":
        return {
          title: "Riwayat Pengujian",
          breadcrumbs: ["Portal", "Log Riwayat"],
        };
      case "resources":
        return {
          title: "Panduan & Rubrik Akademik",
          breadcrumbs: ["Portal", "Sumber Daya"],
        };
      case "settings":
        return {
          title: "Pengaturan Akun",
          breadcrumbs: ["Portal", "Konfigurasi"],
        };
      default:
        return {
          title: "AcademicVerify Portal",
          breadcrumbs: ["Portal"],
        };
    }
  };

  const { title, breadcrumbs } = getPageDetails();

  return (
    <header className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between z-10 font-sans">
      <div className="flex items-center gap-4">
        {showBackButton && onBackToAnalyze && (
          <button
            onClick={onBackToAnalyze}
            className="p-2 hover:bg-slate-50 border border-slate-100 rounded-xl transition-all text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}
        <div>
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="text-[8px] text-slate-300">/</span>}
                <span>{crumb}</span>
              </React.Fragment>
            ))}
          </div>
          {/* Title */}
          <h1 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight mt-0.5">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Verification Status */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 text-teal-700 text-xs font-semibold rounded-xl border border-teal-100/50">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Sesi Terverifikasi</span>
        </div>

        {/* Info Hub */}
        <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-xl transition-all cursor-pointer relative group">
          <HelpCircle className="w-4.5 h-4.5" />
          <span className="absolute hidden group-hover:block top-10 right-0 w-48 p-2 bg-slate-900 text-[10px] text-white rounded-lg shadow-xl leading-normal text-center font-normal">
            Gunakan portal ini untuk mengunggah berkas .txt atau menempelkan naskah esai mahasiswa.
          </span>
        </button>

        {/* Notifications */}
        <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-xl transition-all cursor-pointer relative">
          <Bell className="w-4.5 h-4.5" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full" />
        </button>

        {/* Mini profile on mobile only */}
        <div className="md:hidden flex items-center gap-2 pl-2 border-l border-slate-100 ml-1">
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            className="w-8 h-8 rounded-full border border-slate-200 bg-white"
          />
        </div>
      </div>
    </header>
  );
};
