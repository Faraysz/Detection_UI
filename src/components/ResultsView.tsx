import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Download, Printer, ShieldAlert, Sparkles, HelpCircle, CheckCircle2, ChevronRight, Info } from "lucide-react";
import { ScanResult, SentenceBreakdown } from "../types";

interface ResultsViewProps {
  result: ScanResult;
  onBack: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ result, onBack }) => {
  const [selectedSentence, setSelectedSentence] = useState<SentenceBreakdown | null>(null);

  // SVG Gauge Calculations
  const radius = 60;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (result.overallScore / 100) * circumference;

  // Gauge colors based on score
  const getScoreColor = (score: number) => {
    if (score >= 70) return { stroke: "#e11d48", text: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100" }; // Red
    if (score >= 40) return { stroke: "#f59e0b", text: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" }; // Orange
    return { stroke: "#10b981", text: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" }; // Green
  };

  const colors = getScoreColor(result.overallScore);

  const downloadReport = () => {
    const reportText = `==================================================
ACADEMICVERIFY - PORTAL INTEGRITAS ESAI AKADEMIK
LAPORAN ANALISIS KEASLIAN TEKS
==================================================

INFORMASI PENGUJIAN:
Tanggal Pengujian : ${new Date(result.date).toLocaleString("id-ID")}
Judul Dokumen    : ${result.documentName}
Nama Mahasiswa   : ${result.studentName}
Kelas / Kuliah   : ${result.className}

--------------------------------------------------
HASIL ANALISIS UTAMA:
Probabilitas AI  : ${result.overallScore}%
Verdict          : ${result.verdict}
Perplexity       : ${result.perplexity} (Skor keragaman kosa kata)
Burstiness       : ${result.burstiness} (Skor keseragaman panjang kalimat)

--------------------------------------------------
RINGKASAN LINGUISTIK:
${result.summary}

--------------------------------------------------
REKOMENDASI & POIN ANALISIS:
${result.summaryPoints.map((p, idx) => `${idx + 1}. [${p.type.toUpperCase()}] ${p.title}\n   ${p.description}`).join("\n\n")}

--------------------------------------------------
KUTIPAN TEKS LENGKAP:
${result.text}

==================================================
Dibuat secara otomatis oleh AcademicVerify Portal.
Sesi Pengujian Terverifikasi Sistem.
==================================================`;

    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Laporan_AcademicVerify_${result.studentName.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getSentenceHighlightClass = (sentence: SentenceBreakdown) => {
    const isSelected = selectedSentence?.text === sentence.text;
    if (sentence.score >= 70) {
      return isSelected 
        ? "bg-rose-200/90 border-b-2 border-rose-500 cursor-pointer transition-all px-0.5 py-0.5 rounded"
        : "bg-rose-100/70 hover:bg-rose-200/50 border-b border-rose-400/40 cursor-pointer transition-all px-0.5 py-0.5 rounded";
    }
    if (sentence.score >= 40) {
      return isSelected
        ? "bg-amber-200/90 border-b-2 border-amber-500 cursor-pointer transition-all px-0.5 py-0.5 rounded"
        : "bg-amber-100/70 hover:bg-amber-200/50 border-b border-amber-400/40 cursor-pointer transition-all px-0.5 py-0.5 rounded";
    }
    return isSelected
      ? "bg-slate-200 border-b-2 border-slate-400 cursor-pointer transition-all px-0.5 py-0.5 rounded"
      : "hover:bg-slate-100/80 cursor-pointer transition-all px-0.5 py-0.5 rounded";
  };

  return (
    <div id="results-view" className="flex-1 p-6 space-y-6 bg-slate-50 min-h-screen pb-24 md:pb-8 font-sans">
      
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white border border-slate-100 p-4 rounded-3xl shadow-sm">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 px-4 py-2 hover:bg-slate-50 rounded-xl border border-slate-100 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Panel Pengujian</span>
        </button>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={downloadReport}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-xl transition-all shadow-md shadow-teal-600/10 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Unduh Laporan (.txt)</span>
          </button>
          
          <button
            onClick={() => window.print()}
            className="p-2.5 hover:bg-slate-50 border border-slate-100 text-slate-500 hover:text-slate-800 rounded-xl transition-all cursor-pointer"
            title="Cetak Laporan"
          >
            <Printer className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Circular Gauge & Metrics */}
        <div className="space-y-6">
          {/* Main gauge score card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm text-center flex flex-col items-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">Skor Probabilitas AI</span>
            
            {/* SVG Circular Progress Gauge */}
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  className="stroke-slate-100"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                />
                <motion.circle
                  cx="72"
                  cy="72"
                  r={radius}
                  stroke={colors.stroke}
                  strokeWidth={strokeWidth}
                  fill="transparent"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-slate-850 tracking-tight">{result.overallScore}%</span>
                <span className="text-[9px] font-bold text-slate-400 tracking-wide uppercase mt-0.5">Probabilitas</span>
              </div>
            </div>

            <h4 className="font-extrabold text-slate-800 text-sm mt-5 leading-normal">
              {result.verdict}
            </h4>
            
            <p className="text-[11px] text-slate-500 leading-normal mt-2.5 max-w-xs font-normal">
              {result.summary}
            </p>
          </div>

          {/* Detailed metrics box (Perplexity & Burstiness) */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider text-slate-400">
              Analisis Kompleksitas Linguistik
            </h3>

            <div className="space-y-3.5">
              {/* Perplexity */}
              <div className="p-3.5 rounded-2xl border border-slate-100 bg-slate-50/40 relative group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-700">Perplexity (Kebingungan)</span>
                    <HelpCircle className="w-3.5 h-3.5 text-slate-300" />
                    {/* Tooltip */}
                    <span className="absolute hidden group-hover:block bottom-14 left-4 right-4 p-2 bg-slate-900 text-[10px] text-white rounded-lg shadow-xl leading-normal text-center font-normal z-30">
                      Perplexity mengukur kompleksitas kata. Skor rendah (di bawah 30) menunjukkan kosakata yang sangat monoton dan mudah diprediksi, ciri khas buatan generator AI.
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-850">{result.perplexity}</span>
                </div>
                {/* Visual bar */}
                <div className="w-full h-1.5 bg-slate-100 rounded-full mt-2.5 overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${result.overallScore >= 70 ? "bg-rose-500" : "bg-teal-500"}`}
                    style={{ width: `${Math.min(100, Math.max(5, (result.perplexity / 150) * 100))}%` }}
                  />
                </div>
                <div className="flex justify-between text-[8px] text-slate-400 font-bold tracking-wider mt-1.5 uppercase">
                  <span>Terprediksi (AI)</span>
                  <span>Kompleks (Manusia)</span>
                </div>
              </div>

              {/* Burstiness */}
              <div className="p-3.5 rounded-2xl border border-slate-100 bg-slate-50/40 relative group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-700">Burstiness (Keseragaman)</span>
                    <HelpCircle className="w-3.5 h-3.5 text-slate-300" />
                    {/* Tooltip */}
                    <span className="absolute hidden group-hover:block bottom-14 left-4 right-4 p-2 bg-slate-900 text-[10px] text-white rounded-lg shadow-xl leading-normal text-center font-normal z-30">
                      Burstiness menganalisis pola variasi panjang kalimat. Manusia menulis dengan struktur bergelombang (panjang-pendek bergantian), sedangkan teks AI sangat seragam (skor rendah).
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-850">{result.burstiness}</span>
                </div>
                {/* Visual bar */}
                <div className="w-full h-1.5 bg-slate-100 rounded-full mt-2.5 overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${result.overallScore >= 70 ? "bg-rose-500" : "bg-teal-500"}`}
                    style={{ width: `${Math.min(100, Math.max(5, (result.burstiness / 20) * 100))}%` }}
                  />
                </div>
                <div className="flex justify-between text-[8px] text-slate-400 font-bold tracking-wider mt-1.5 uppercase">
                  <span>Monoton (AI)</span>
                  <span>Bervariasi (Manusia)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 2 Columns: Highlights & Points */}
        <div className="lg:col-span-2 space-y-6">
          {/* Sentence Highlights Workspace */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 md:p-6 shadow-sm flex flex-col">
            <h3 className="font-bold text-slate-800 text-sm md:text-base border-b border-slate-100 pb-3 mb-4 flex items-center justify-between">
              <span>Sorotan Analisis Kalimat</span>
              <span className="text-[10px] text-slate-400 font-medium">Klik kalimat untuk melacak skor</span>
            </h3>

            {/* Legend Map */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5 p-3 bg-slate-50/50 border border-slate-100 rounded-2xl">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex-shrink-0">Indikator:</span>
              <div className="flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 bg-rose-50 border border-rose-100 text-rose-700 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                <span>Kuat AI (≥ 70%)</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 bg-amber-50 border border-amber-100 text-amber-700 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>Mungkin AI (40-69%)</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 bg-slate-50 border border-slate-100 text-slate-500 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <span>Manusia ({"<"} 40%)</span>
              </div>
            </div>

            {/* Content Display */}
            <div className="text-sm text-slate-700 leading-relaxed font-normal bg-slate-50/30 border border-slate-100 rounded-2xl p-4 md:p-6 select-text">
              {result.sentences && result.sentences.length > 0 ? (
                result.sentences.map((sentence, idx) => (
                  <span
                    key={idx}
                    onClick={() => setSelectedSentence(sentence)}
                    className={getSentenceHighlightClass(sentence)}
                  >
                    {sentence.text}{" "}
                  </span>
                ))
              ) : (
                <span>{result.text}</span>
              )}
            </div>

            {/* Sentence Detail Inspector Popover/Box */}
            {selectedSentence && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-start gap-3.5 relative"
              >
                <div className={`p-2.5 rounded-xl border flex-shrink-0 ${
                  selectedSentence.score >= 70 
                    ? "bg-rose-50 border-rose-100 text-rose-700" 
                    : selectedSentence.score >= 40 
                      ? "bg-amber-50 border-amber-100 text-amber-700" 
                      : "bg-emerald-50 border-emerald-100 text-emerald-700"
                }`}>
                  <span className="font-mono font-bold text-xs">{selectedSentence.score}%</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-800">
                    Inspektur Kalimat:{" "}
                    <span className={
                      selectedSentence.score >= 70 
                        ? "text-rose-700" 
                        : selectedSentence.score >= 40 
                          ? "text-amber-700" 
                          : "text-emerald-700"
                    }>
                      {selectedSentence.type}
                    </span>
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed italic mt-1 font-normal">
                    "{selectedSentence.text}"
                  </p>
                </div>

                <button
                  onClick={() => setSelectedSentence(null)}
                  className="text-[10px] text-slate-400 hover:text-slate-700 font-semibold cursor-pointer"
                >
                  Tutup
                </button>
              </motion.div>
            )}
          </div>

          {/* Recommendation/Points from Linguist Feedback */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 md:p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm md:text-base border-b border-slate-100 pb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-teal-600" />
              <span>Temuan Linguistik & Rekomendasi</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.summaryPoints.map((point, idx) => {
                const isWarning = point.type === "warning";
                const isSuccess = point.type === "success";
                
                let theme = {
                  bg: "bg-blue-50/50 border-blue-100/50 text-blue-800",
                  iconBg: "bg-blue-600 text-white",
                  indicator: <Info className="w-4 h-4" />
                };

                if (isWarning) {
                  theme = {
                    bg: "bg-rose-50/40 border-rose-100/50 text-rose-800",
                    iconBg: "bg-rose-600 text-white",
                    indicator: <ShieldAlert className="w-4 h-4" />
                  };
                } else if (isSuccess) {
                  theme = {
                    bg: "bg-emerald-50/40 border-emerald-100/50 text-emerald-800",
                    iconBg: "bg-emerald-600 text-white",
                    indicator: <CheckCircle2 className="w-4 h-4" />
                  };
                }

                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border ${theme.bg} flex gap-3.5`}
                  >
                    <div className={`p-2 rounded-xl h-fit flex-shrink-0 ${theme.iconBg}`}>
                      {theme.indicator}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-xs">{point.title}</h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-normal">
                        {point.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
