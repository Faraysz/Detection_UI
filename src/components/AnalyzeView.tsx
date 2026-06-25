import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { FileText, Upload, Sparkles, AlertCircle, HelpCircle, FileCheck, CheckCircle2 } from "lucide-react";

interface AnalyzeViewProps {
  onAnalyze: (payload: { text: string; documentName: string; className: string; studentName: string }) => void;
  isLoading: boolean;
}

const SAMPLE_ESSAYS = [
  {
    title: "Esai Buatan AI (Blockchain)",
    student: "Rian Adiputra",
    class: "Linguistik Komputasi - A",
    docName: "Esai Dampak Blockchain.txt",
    text: "Dalam era digitalisasi saat ini, teknologi blockchain muncul sebagai paradigma baru yang revolusioner. Pada dasarnya, blockchain adalah sistem buku besar terdistribusi yang menawarkan transparansi tingkat tinggi dan keamanan data yang tidak dapat diubah. Oleh karena itu, penerapan teknologi ini di berbagai sektor seperti keuangan, logistik, dan layanan kesehatan dinilai sangat signifikan. Selain itu, penting untuk diingat bahwa blockchain tidak hanya meningkatkan efisiensi operasional tetapi juga mengeliminasi kebutuhan akan pihak ketiga tepercaya. Sebagai kesimpulan, blockchain memiliki potensi fundamental untuk mengubah cara kita berinteraksi secara finansial dan mengoptimalkan pertukaran informasi secara global di masa depan.",
  },
  {
    title: "Esai Orisinal Manusia (Budaya)",
    student: "Siti Rahmawati",
    class: "Sastra & Budaya Indonesia",
    docName: "Esai Kebudayaan Lokal.txt",
    text: "Kemarin sore saya sempat mengamati bagaimana anak-anak di kampung sebelah masih memainkan egrang dengan riang gembira. Di tengah serbuan gawai pintar yang makin hari makin tidak terkontrol, pemandangan sederhana seperti ini rasanya seperti oasis kecil di gurun pasir. Kebudayaan kita itu bukan cuma soal candi besar atau tari-tarian kolosal yang dipentaskan di panggung megah buat turis asing, tapi ada pada tawa anak-anak itu, pada cara mereka menghargai potongan bambu buatan bapaknya. Sayangnya, perhatian pemerintah sering kali telat. Kita sibuk meributkan klaim negara tetangga setelah suatu warisan budaya viral, padahal sehari-harinya kita sendiri acuh tak acuh terhadap kelestariannya di tingkat akar rumput.",
  },
  {
    title: "Esai Campuran / Hybrid (Teknologi)",
    student: "Fahri Hamzah",
    class: "Kecerdasan Buatan dan Etika",
    docName: "Tantangan Etika AI.txt",
    text: "Perkembangan teknologi kecerdasan buatan (AI) telah berkembang sangat cepat dalam beberapa tahun terakhir. Banyak sekali aplikasi praktis yang kini kita gunakan sehari-hari, mulai dari filter email hingga asisten suara pintar di ponsel kita. Namun demikian, kita harus bersikap kritis terhadap perkembangannya. Pada dasarnya, AI dirancang untuk mempermudah pekerjaan manusia, bukan menggantikannya secara mutlak. Oleh karena itu, regulasi yang ketat sangat penting untuk menghindari penyalahgunaan data pribadi. Saya pribadi berpendapat bahwa kolaborasi yang harmonis antara kreativitas manusia dan efisiensi algoritma AI adalah kunci utama untuk menghadapi tantangan masa depan.",
  },
];

export const AnalyzeView: React.FC<AnalyzeViewProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState("");
  const [documentName, setDocumentName] = useState("");
  const [className, setClassName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const parseFile = (file: File) => {
    if (!file) return;

    if (file.type !== "text/plain" && !file.name.endsWith(".txt")) {
      setError("Untuk saat ini, pengunggah langsung hanya mendukung berkas teks (.txt). Berkas Anda dibaca sebagai format mentah.");
    } else {
      setError("");
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const fileText = e.target?.result as string;
      setText(fileText || "");
      // Auto fill doc name based on file name
      if (!documentName) {
        setDocumentName(file.name);
      }
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      parseFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      parseFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleApplySample = (sample: typeof SAMPLE_ESSAYS[0]) => {
    setText(sample.text);
    setDocumentName(sample.docName);
    setClassName(sample.class);
    setStudentName(sample.student);
    setError("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      setError("Silakan ketik atau unggah teks esai terlebih dahulu.");
      return;
    }
    if (wordCount < 10) {
      setError("Teks terlalu pendek. Masukkan minimal 10 kata untuk analisis linguistik.");
      return;
    }
    setError("");
    onAnalyze({
      text,
      documentName: documentName.trim() || "Esai Mahasiswa Tanpa Judul",
      className: className.trim() || "Mata Kuliah Umum",
      studentName: studentName.trim() || "Mahasiswa Anonim",
    });
  };

  const handleClearForm = () => {
    setText("");
    setDocumentName("");
    setClassName("");
    setStudentName("");
    setError("");
  };

  return (
    <div className="flex-1 p-6 space-y-6 bg-slate-50 min-h-screen pb-24 md:pb-8 font-sans">
      {/* Alert Banner for trial */}
      <div className="p-4 bg-teal-50 border border-teal-100 rounded-2xl flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-teal-800 leading-relaxed">
          <span className="font-bold">Portal Uji Keaslian:</span> Integrasi API Gemini otomatis aktif jika <code className="bg-teal-100 px-1.5 py-0.5 rounded text-[11px] font-mono font-bold">GEMINI_API_KEY</code> terpasang di panel Secrets. Jika belum diatur, sistem menggunakan mesin simulasi linguistik akademis beresolusi tinggi agar Anda dapat mencobanya secara langsung.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Editor & File Zone */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-5 md:p-6 shadow-sm flex flex-col h-full">
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-600" />
                <h3 className="font-bold text-slate-800 text-sm md:text-base">Naskah Esai Mahasiswa</h3>
              </div>
              <button
                type="button"
                onClick={handleClearForm}
                className="text-xs text-slate-400 hover:text-rose-600 transition-all cursor-pointer font-medium"
              >
                Reset Formulir
              </button>
            </div>

            {error && (
              <div className="p-3 mb-4 bg-rose-50 border border-rose-100 text-rose-600 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4 flex-1 flex flex-col">
              <div className="relative flex-1">
                <textarea
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Tempelkan atau ketik naskah esai mahasiswa di sini (minimal 10-20 kata untuk hasil deteksi terbaik)..."
                  className="w-full h-80 md:h-[400px] text-sm px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/80 transition-all text-slate-800 placeholder-slate-400 resize-none leading-relaxed"
                />
                
                {/* Drag and Drop Overlay */}
                {dragActive && (
                  <div 
                    onDragEnter={handleDrag} 
                    onDragLeave={handleDrag} 
                    onDragOver={handleDrag} 
                    onDrop={handleDrop}
                    className="absolute inset-0 bg-teal-50/90 border-2 border-dashed border-teal-500 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all z-20"
                  >
                    <div className="p-4 bg-teal-600 text-white rounded-full shadow-lg shadow-teal-500/20 animate-bounce">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold text-teal-950">Lepaskan Berkas Sekarang</p>
                    <p className="text-xs text-teal-600">Sistem akan secara otomatis membaca teks esai dari berkas Anda</p>
                  </div>
                )}
              </div>

              {/* Word count indicators */}
              <div className="flex justify-between items-center text-xs text-slate-400 font-medium px-1">
                <div className="flex gap-4">
                  <span>Kata: <strong className={wordCount >= 50 ? "text-slate-700" : "text-amber-600"}>{wordCount}</strong> / <span className="text-[10px] text-slate-400 font-normal">min 10 kata</span></span>
                  <span>Karakter: <strong className="text-slate-700">{charCount}</strong></span>
                </div>
                <span className="text-[10px] text-slate-400">Analisis Mendalam Aktif</span>
              </div>

              {/* Drag and drop panel container below */}
              <div 
                onDragEnter={handleDrag} 
                onDragOver={handleDrag} 
                className="border-2 border-dashed border-slate-200/60 hover:border-teal-500/50 bg-slate-50/50 hover:bg-teal-50/10 rounded-2xl p-4 transition-all flex flex-col sm:flex-row items-center justify-center gap-3 cursor-pointer mt-2"
                onClick={triggerFileSelect}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="p-2.5 bg-white border border-slate-100 rounded-xl text-teal-600 shadow-sm flex-shrink-0">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-xs font-bold text-slate-700">Tarik berkas .txt ke sini atau <span className="text-teal-600 hover:underline font-semibold">klik untuk unggah</span></p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Membaca berkas teks esai secara instan</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm py-3.5 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-600/10 ${
                    isLoading ? "opacity-75 cursor-not-allowed" : "hover:scale-[1.005]"
                  }`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sedang Menganalisis Pola Bahasa...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4.5 h-4.5" />
                      <span>Mulai Deteksi Integritas</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Metadata form & Quick Fill Templates */}
        <div className="space-y-6">
          {/* Metadata Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm md:text-base border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-teal-600" />
              <span>Detail Informasi Uji</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Judul / Nama Dokumen</label>
                <input
                  type="text"
                  value={documentName}
                  onChange={(e) => setDocumentName(e.target.value)}
                  placeholder="Contoh: Esai Karakter Bangsa"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/80 transition-all text-slate-800 placeholder-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Nama Lengkap Mahasiswa</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Contoh: Rian Adiputra"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/80 transition-all text-slate-800 placeholder-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Kelas / Mata Kuliah</label>
                <input
                  type="text"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="Contoh: Linguistik Komputasi - A"
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500/80 transition-all text-slate-800 placeholder-slate-400"
                />
              </div>
            </div>
          </div>

          {/* Quick-Fill Template Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm">
            <div className="flex items-center gap-1.5 mb-2.5">
              <Sparkles className="w-4.5 h-4.5 text-teal-600" />
              <h3 className="font-bold text-slate-800 text-sm md:text-base">Uji Cepat (Template Esai)</h3>
            </div>
            <p className="text-xs text-slate-500 leading-normal mb-4">
              Gunakan draf contoh di bawah untuk menguji respons detektor AI dan penganalisis pola kalimat secara langsung.
            </p>

            <div className="space-y-3">
              {SAMPLE_ESSAYS.map((sample, idx) => (
                <div
                  key={idx}
                  onClick={() => handleApplySample(sample)}
                  className="p-3 rounded-2xl border border-slate-100 bg-slate-50/40 hover:bg-teal-50/20 hover:border-teal-500/30 transition-all cursor-pointer group flex items-start gap-3"
                >
                  <div className="mt-0.5 p-1 bg-white border border-slate-100 rounded-lg text-slate-500 group-hover:text-teal-600 transition-all">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-800 group-hover:text-teal-950 transition-all truncate">{sample.title}</h4>
                    <p className="text-[10px] text-slate-400 truncate mt-0.5">{sample.student} • {sample.class}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guidelines Mini box */}
          <div className="p-4 bg-gradient-to-br from-teal-900 to-emerald-950 text-white rounded-3xl shadow-sm flex flex-col gap-2">
            <span className="text-[10px] font-bold text-teal-300 uppercase tracking-wider">Tips Deteksi Akurat</span>
            <p className="text-xs text-teal-100 leading-relaxed font-normal">
              Untuk analisis pola linguistik yang optimal, unggah minimal satu paragraf penuh (sekitar 50-100 kata). Teks yang terlalu pendek menyulitkan detektor menganalisis keseragaman panjang kalimat.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
