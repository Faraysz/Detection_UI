import React from "react";
import { Shield, FileSearch, History, Settings, LogOut, BookOpen, User } from "lucide-react";
import { LecturerProfile } from "../types";

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  profile: LecturerProfile;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, profile, onLogout }) => {
  const menuItems = [
    { id: "analyze", label: "Mulai Deteksi", icon: FileSearch },
    { id: "history", label: "Riwayat Analisis", icon: History },
    { id: "resources", label: "Panduan & Sumber", icon: BookOpen },
    { id: "settings", label: "Pengaturan", icon: Settings },
  ];

  return (
    <div id="sidebar" className="hidden md:flex flex-col w-64 bg-teal-950 text-slate-200 border-r border-teal-900/40 h-screen sticky top-0 flex-shrink-0">
      {/* Brand Header */}
      <div className="p-6 border-b border-teal-900/30 flex items-center gap-3">
        <div className="p-2 bg-teal-600 text-white rounded-xl shadow-md shadow-teal-700/20">
          <Shield className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-base text-white tracking-tight leading-tight">AcademicVerify</span>
          <span className="text-[10px] text-teal-300 font-medium tracking-wide uppercase mt-0.5">Integrity Portal</span>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto scrollbar-hide">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 text-sm font-medium rounded-xl transition-all cursor-pointer ${
                isActive
                  ? "bg-teal-600/90 text-white font-semibold shadow-md shadow-teal-900/10"
                  : "text-slate-300 hover:bg-teal-900/30 hover:text-white"
              }`}
            >
              <Icon className={`w-4.5 h-4.5 ${isActive ? "text-white" : "text-slate-400"}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Profile Card */}
      <div className="p-4 border-t border-teal-900/30 bg-teal-950/80">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-teal-900/20 border border-teal-900/10">
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            className="w-10 h-10 rounded-full object-cover border border-teal-800 bg-white"
          />
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-semibold text-white truncate">{profile.name}</h4>
            <p className="text-[10px] text-teal-300 truncate mt-0.5">{profile.department}</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full mt-3 flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-teal-300 hover:text-white hover:bg-teal-900/20 rounded-lg transition-all border border-teal-900/25 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Keluar Sesi</span>
        </button>
      </div>
    </div>
  );
};
