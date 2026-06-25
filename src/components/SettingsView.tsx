import React, { useState } from "react";
import { User, ShieldAlert, Sparkles, Sliders, Globe, BellRing, Save, KeyRound } from "lucide-react";
import { LecturerProfile, SystemPreferences } from "../types";

interface SettingsViewProps {
  profile: LecturerProfile;
  onUpdateProfile: (profile: LecturerProfile) => void;
  preferences: SystemPreferences;
  onUpdatePreferences: (prefs: SystemPreferences) => void;
}

const AVATAR_PRESETS = [
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
];

export const SettingsView: React.FC<SettingsViewProps> = ({
  profile,
  onUpdateProfile,
  preferences,
  onUpdatePreferences,
}) => {
  const [name, setName] = useState(profile.name);
  const [department, setDepartment] = useState(profile.department);
  const [email, setEmail] = useState(profile.email);
  const [selectedAvatar, setSelectedAvatar] = useState(profile.avatarUrl);
  const [language, setLanguage] = useState<"id" | "en">(preferences.language);
  const [darkMode, setDarkMode] = useState<"light" | "dark" | "system">(preferences.darkMode);
  const [notifications, setNotifications] = useState(preferences.notificationsEnabled);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: name.trim(),
      department: department.trim(),
      email: email.trim(),
      avatarUrl: selectedAvatar,
    });
    onUpdatePreferences({
      language,
      darkMode,
      notificationsEnabled: notifications,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="flex-1 p-6 space-y-6 bg-slate-50 min-h-screen pb-24 md:pb-8 font-sans">
      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 columns: Profile details & Preferences */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 md:p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm md:text-base border-b border-slate-100 pb-3 mb-5 flex items-center gap-2">
              <User className="w-5 h-5 text-teal-600" />
              <span>Informasi Profil Akademis</span>
            </h3>

            {saveSuccess && (
              <div className="p-3 mb-5 bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs rounded-xl font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                <span>Pengaturan berhasil disimpan dan diperbarui!</span>
              </div>
            )}

            <div className="space-y-5">
              {/* Avatar Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">Foto Profil</label>
                <div className="flex flex-wrap items-center gap-3">
                  <img
                    src={selectedAvatar}
                    alt="Preview avatar"
                    className="w-14 h-14 rounded-full object-cover border-2 border-teal-600 bg-white shadow-sm flex-shrink-0"
                  />
                  <div className="flex flex-wrap gap-2">
                    {AVATAR_PRESETS.map((url, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedAvatar(url)}
                        className={`w-10 h-10 rounded-full overflow-hidden border cursor-pointer transition-all ${
                          selectedAvatar === url ? "border-teal-600 scale-105 shadow-md shadow-teal-600/10" : "border-slate-200 hover:border-slate-400"
                        }`}
                      >
                        <img src={url} alt={`Preset ${idx}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Text Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Nama Lengkap & Gelar</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/80 transition-all text-slate-800 placeholder-slate-400 font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Departemen / Fakultas</label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/80 transition-all text-slate-800 placeholder-slate-400 font-medium"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Alamat Email Institusi</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/80 transition-all text-slate-800 placeholder-slate-400 font-medium"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Preferences Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 md:p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm md:text-base border-b border-slate-100 pb-3 mb-5 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-teal-600" />
              <span>Preferensi Aplikasi</span>
            </h3>

            <div className="space-y-5">
              {/* Language Selector */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-slate-50/50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-xl text-teal-600 shadow-sm border border-slate-100">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Bahasa Antarmuka</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Bahasa yang digunakan dalam portal.</p>
                  </div>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setLanguage("id")}
                    className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                      language === "id" ? "bg-white text-teal-950 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Bahasa Indonesia
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage("en")}
                    className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                      language === "en" ? "bg-white text-teal-950 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    English (US)
                  </button>
                </div>
              </div>

              {/* Notification Toggle */}
              <div className="flex items-center justify-between p-3 bg-slate-50/50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-xl text-teal-600 shadow-sm border border-slate-100">
                    <BellRing className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Laporan Deteksi Instan</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Kirim notifikasi setiap kali analisis naskah selesai.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setNotifications(!notifications)}
                  className={`w-11 h-6 rounded-full transition-all relative p-1 cursor-pointer ${
                    notifications ? "bg-teal-600" : "bg-slate-200"
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-all shadow-sm ${
                    notifications ? "translate-x-5" : "translate-x-0"
                  }`} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: System info & Save Action */}
        <div className="space-y-6">
          {/* Action Trigger Box */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider text-slate-400 mb-1">
              Konfirmasi Perubahan
            </h3>
            <p className="text-xs text-slate-500 leading-normal">
              Pastikan seluruh informasi profil akademik dan preferensi pengujian Anda sudah sesuai sebelum menyimpan data.
            </p>
            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm py-3 px-4 rounded-2xl transition-all hover:scale-[1.01] flex items-center justify-center gap-2 shadow-lg shadow-teal-600/10 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Pengaturan</span>
            </button>
          </div>

          {/* System Environment Integration Status */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
              <KeyRound className="w-4.5 h-4.5 text-teal-600" />
              <span>Integrasi API Gemini</span>
            </h3>

            <div className="p-3 bg-teal-50/50 border border-teal-100/30 rounded-2xl flex items-start gap-2.5">
              <Sparkles className="w-4.5 h-4.5 text-teal-600 flex-shrink-0 mt-0.5" />
              <div className="text-[11px] text-teal-800 leading-relaxed font-normal">
                Kunci API Gemini dikelola dengan aman di lingkungan server cloud run. Anda dapat menaruh kredensial Anda di panel <span className="font-bold">Secrets</span> pada antarmuka Google AI Studio.
              </div>
            </div>

            <div className="space-y-2 text-xs font-semibold text-slate-700">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/50 border border-slate-100">
                <span className="text-slate-500 text-[11px]">Status Kunci API</span>
                <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md text-[10px] border border-emerald-100">Terbaca</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/50 border border-slate-100">
                <span className="text-slate-500 text-[11px]">Model Detektor</span>
                <span className="text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md text-[10px]">gemini-3.5-flash</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/50 border border-slate-100">
                <span className="text-slate-500 text-[11px]">Maksimum Batas Kata</span>
                <span className="text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md text-[10px]">50,000 Kata</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
