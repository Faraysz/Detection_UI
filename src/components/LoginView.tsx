import React, { useState } from "react";
import { motion } from "motion/react";
import { Shield, Sparkles, LogIn, ArrowRight, Check, AlertCircle } from "lucide-react";
import { LecturerProfile } from "../types";

interface LoginViewProps {
  onLogin: (profile: LecturerProfile) => void;
}

const PRESET_PROFILES: LecturerProfile[] = [
  {
    name: "Dr. Aris Henderson, M.Hum.",
    department: "Departemen Linguistik",
    email: "aris.henderson@universitas.ac.id",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Dr. Sri Mulyani, M.T.",
    department: "Departemen Ilmu Komputer",
    email: "sri.mulyani@universitas.ac.id",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Prof. Dr. Elizabeth, M.A.",
    department: "Departemen Sastra Inggris",
    email: "elizabeth@universitas.ac.id",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
  },
];

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [selectedPreset, setSelectedPreset] = useState<number>(0);
  const [customName, setCustomName] = useState("");
  const [customDept, setCustomDept] = useState("");
  const [customEmail, setCustomEmail] = useState("");
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [error, setError] = useState("");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCustomMode) {
      if (!customName.trim() || !customDept.trim() || !customEmail.trim()) {
        setError("Harap isi semua kolom untuk membuat profil kustom.");
        return;
      }
      onLogin({
        name: customName.trim(),
        department: customDept.trim(),
        email: customEmail.trim(),
        avatarUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(customName)}`,
      });
    } else {
      onLogin(PRESET_PROFILES[selectedPreset]);
    }
  };

  return (
    <div id="login-container" className="min-h-screen bg-slate-50 flex flex-col md:flex-row justify-center items-center p-4 md:p-8 relative overflow-hidden font-sans">
      {/* Background Decorative Circles */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-teal-50/60 blur-3xl -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-50/60 blur-3xl -z-10" />

      {/* Left side: Premium Branding */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full md:w-1/2 max-w-md p-6 md:p-12 flex flex-col justify-center text-left"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-teal-600 text-white rounded-2xl shadow-lg shadow-teal-600/25">
            <Shield className="w-8 h-8" />
          </div>
          <span className="font-sans font-bold text-2xl tracking-tight text-slate-900">AcademicVerify</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
          Portal Integritas <br />
          <span className="text-teal-600">Esai Akademik</span>
        </h1>
        
        <p className="text-slate-600 leading-relaxed mb-8">
          Sistem deteksi kecerdasan buatan (AI) tercanggih untuk menilai keaslian, gaya penulisan, dan orisinalitas riset mahasiswa dengan akurasi berbasis analisis model linguistik.
        </p>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="mt-1 p-1 bg-teal-100 text-teal-700 rounded-lg">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">Deteksi Multi-Model</h4>
              <p className="text-slate-500 text-xs mt-0.5">Menganalisis anomali teks dari Gemini, GPT-4, Claude, dan generator teks lainnya.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="mt-1 p-1 bg-blue-100 text-blue-700 rounded-lg">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">Analisis Metrik Linguistik</h4>
              <p className="text-slate-500 text-xs mt-0.5">Menghitung skor perplexity (keragaman) dan burstiness (keseragaman kalimat) secara visual.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-xs text-slate-400">
          AcademicVerify v1.2.0 • Dipercaya oleh 12+ Universitas Nasional
        </div>
      </motion.div>

      {/* Right side: Interactive Form */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="w-full md:w-1/2 max-w-md mt-8 md:mt-0"
      >
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-100/50">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Masuk sebagai Penguji</h2>
            <p className="text-sm text-slate-500 mt-1">Silakan pilih profil penguji atau buat profil kustom Anda sendiri.</p>
          </div>

          {/* Toggle Tab */}
          <div className="flex bg-slate-100 p-1.5 rounded-xl mb-6">
            <button
              onClick={() => { setIsCustomMode(false); setError(""); }}
              className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all ${
                !isCustomMode ? "bg-white text-teal-950 shadow-sm font-semibold" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Akademisi Terdaftar
            </button>
            <button
              onClick={() => { setIsCustomMode(true); setError(""); }}
              className={`flex-1 py-2 text-xs font-medium rounded-lg transition-all ${
                isCustomMode ? "bg-white text-teal-950 shadow-sm font-semibold" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Profil Baru (Kustom)
            </button>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {!isCustomMode ? (
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-700 tracking-wider uppercase">Pilih Profil Dosen</label>
                <div className="space-y-2.5">
                  {PRESET_PROFILES.map((profile, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedPreset(idx)}
                      className={`flex items-center gap-3.5 p-3.5 rounded-2xl border cursor-pointer transition-all ${
                        selectedPreset === idx
                          ? "bg-teal-50/50 border-teal-500/80 shadow-md shadow-teal-50/10"
                          : "bg-slate-50/40 border-slate-100 hover:bg-slate-50/90"
                      }`}
                    >
                      <img
                        src={profile.avatarUrl}
                        alt={profile.name}
                        className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className={`text-sm font-semibold truncate ${selectedPreset === idx ? "text-teal-950" : "text-slate-800"}`}>
                          {profile.name}
                        </h4>
                        <p className="text-xs text-slate-500 truncate mt-0.5">{profile.department}</p>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all flex-shrink-0 ${
                        selectedPreset === idx ? "border-teal-600 bg-teal-600 text-white" : "border-slate-200 bg-white"
                      }`}>
                        {selectedPreset === idx && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Nama Lengkap & Gelar</label>
                  <input
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="Contoh: Dr. Budi Santoso, M.T."
                    className="w-full text-sm px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500/80 transition-all text-slate-800 placeholder-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Departemen / Fakultas</label>
                  <input
                    type="text"
                    value={customDept}
                    onChange={(e) => setCustomDept(e.target.value)}
                    placeholder="Contoh: Departemen Teknik Elektro"
                    className="w-full text-sm px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500/80 transition-all text-slate-800 placeholder-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Alamat Email Akademis</label>
                  <input
                    type="email"
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    placeholder="Contoh: budi.santoso@universitas.ac.id"
                    className="w-full text-sm px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500/80 transition-all text-slate-800 placeholder-slate-400"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm py-3.5 px-4 rounded-2xl transition-all hover:scale-[1.01] flex items-center justify-center gap-2 shadow-lg shadow-teal-600/15"
            >
              <span>Masuk ke Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 text-center">
            <span className="text-xs text-slate-400">
              Dengan masuk, Anda menyetujui kebijakan integritas akademik universitas.
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
