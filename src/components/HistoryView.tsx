import React, { useState } from "react";
import { Search, Trash2, FileText, ChevronRight, AlertCircle, Sparkles, Filter } from "lucide-react";
import { ScanResult } from "../types";

interface HistoryViewProps {
  history: ScanResult[];
  onViewDetails: (result: ScanResult) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ history, onViewDetails, onDelete, onClearAll }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [scoreFilter, setScoreFilter] = useState<string>("all");

  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.documentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.className.toLowerCase().includes(searchQuery.toLowerCase());

    if (scoreFilter === "all") return matchesSearch;
    if (scoreFilter === "high") return matchesSearch && item.overallScore >= 70;
    if (scoreFilter === "medium") return matchesSearch && item.overallScore >= 40 && item.overallScore < 70;
    if (scoreFilter === "low") return matchesSearch && item.overallScore < 40;

    return matchesSearch;
  });

  const getScoreBadge = (score: number) => {
    if (score >= 70) {
      return {
        bg: "bg-rose-50 border-rose-100/60 text-rose-700",
        label: `${score}% - AI Tinggi`,
      };
    } else if (score >= 40) {
      return {
        bg: "bg-amber-50 border-amber-100/60 text-amber-700",
        label: `${score}% - Campuran`,
      };
    } else {
      return {
        bg: "bg-emerald-50 border-emerald-100/60 text-emerald-700",
        label: `${score}% - Manusia`,
      };
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="flex-1 p-6 space-y-6 bg-slate-50 min-h-screen pb-24 md:pb-8 font-sans">
      <div className="bg-white border border-slate-100 rounded-3xl p-5 md:p-6 shadow-sm">
        {/* Controls Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-50 pb-5">
          <div className="flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama mahasiswa, esai, atau kelas..."
              className="w-full text-xs pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/80 transition-all text-slate-800 placeholder-slate-400 font-medium"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Score Filters */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 rounded-2xl p-1">
              <button
                onClick={() => setScoreFilter("all")}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
                  scoreFilter === "all" ? "bg-white text-teal-950 shadow-sm" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => setScoreFilter("high")}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
                  scoreFilter === "high" ? "bg-white text-rose-700 shadow-sm" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                AI Tinggi
              </button>
              <button
                onClick={() => setScoreFilter("medium")}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
                  scoreFilter === "medium" ? "bg-white text-amber-700 shadow-sm" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Campuran
              </button>
              <button
                onClick={() => setScoreFilter("low")}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
                  scoreFilter === "low" ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Manusia
              </button>
            </div>

            {/* Clear History */}
            {history.length > 0 && (
              <button
                onClick={() => {
                  if (confirm("Apakah Anda yakin ingin menghapus seluruh riwayat pengujian? Tindakan ini tidak dapat dibatalkan.")) {
                    onClearAll();
                  }
                }}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold rounded-2xl hover:bg-rose-100 hover:border-rose-200 transition-all cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Bersihkan Log</span>
              </button>
            )}
          </div>
        </div>

        {/* List Content */}
        {filteredHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="p-4 bg-slate-50 text-slate-400 rounded-full border border-slate-100 mb-4">
              <FileText className="w-8 h-8" />
            </div>
            {history.length === 0 ? (
              <>
                <h3 className="font-bold text-slate-800 text-sm">Belum Ada Pengujian</h3>
                <p className="text-xs text-slate-400 max-w-sm mt-1 leading-normal">
                  Daftar hasil pengujian teks esai mahasiswa akan muncul di sini setelah Anda menguji dokumen pertama Anda.
                </p>
              </>
            ) : (
              <>
                <h3 className="font-bold text-slate-800 text-sm">Hasil Pencarian Kosong</h3>
                <p className="text-xs text-slate-400 max-w-sm mt-1 leading-normal">
                  Tidak ditemukan pengujian yang cocok dengan kata kunci atau filter terpilih Anda. Coba ubah pencarian.
                </p>
              </>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-100 scrollbar-hide">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="px-5 py-4">Dokumen & Mahasiswa</th>
                  <th className="px-5 py-4">Mata Kuliah / Kelas</th>
                  <th className="px-5 py-4">Tanggal Pengujian</th>
                  <th className="px-5 py-4">Probabilitas AI</th>
                  <th className="px-5 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredHistory.map((item) => {
                  const badge = getScoreBadge(item.overallScore);
                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/50 transition-all text-sm group"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-teal-50 border border-teal-100/30 rounded-xl text-teal-600 flex-shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-bold text-slate-800 text-xs truncate group-hover:text-teal-950 transition-all">
                              {item.documentName}
                            </h4>
                            <p className="text-[10px] text-slate-400 font-medium truncate mt-0.5">
                              Oleh: <strong className="text-slate-500 font-semibold">{item.studentName}</strong>
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-xs font-semibold text-slate-600">
                        {item.className}
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-400">
                        {formatDate(item.date)}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold border ${badge.bg}`}>
                          {badge.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onViewDetails(item)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 hover:bg-teal-50 border border-transparent hover:border-teal-100 text-teal-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
                          >
                            <span>Detail</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Hapus pengujian "${item.documentName}" dari riwayat?`)) {
                                onDelete(item.id);
                              }
                            }}
                            className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-transparent hover:border-rose-100 rounded-xl transition-all cursor-pointer"
                            title="Hapus"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
