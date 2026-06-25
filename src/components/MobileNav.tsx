import React from "react";
import { FileSearch, History, BookOpen, Settings } from "lucide-react";

interface MobileNavProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentTab, setCurrentTab }) => {
  const navItems = [
    { id: "analyze", label: "Deteksi", icon: FileSearch },
    { id: "history", label: "Riwayat", icon: History },
    { id: "resources", label: "Panduan", icon: BookOpen },
    { id: "settings", label: "Pengaturan", icon: Settings },
  ];

  return (
    <div id="mobile-nav" className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around py-2.5 px-2 z-40 font-sans shadow-lg shadow-slate-200">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setCurrentTab(item.id)}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer ${
              isActive ? "text-teal-600" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className={`text-[10px] font-medium ${isActive ? "text-teal-600 font-semibold" : "text-slate-400"}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
