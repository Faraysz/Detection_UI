import React, { useState } from "react";
import { BookOpen, FileText, Download, HelpCircle, ChevronDown, ChevronUp, Users, HeartHandshake } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "Bagaimana cara kerja deteksi kecerdasan buatan (AI) di AcademicVerify?",
    answer: "AcademicVerify menganalisis struktur bahasa menggunakan model bahasa besar Gemini untuk mengukur dua metrik utama: Perplexity (kebingungan kata) dan Burstiness (variasi panjang kalimat). Kalimat hasil generator AI cenderung memiliki perplexity rendah karena kata berikutnya sangat terprediksi, serta burstiness rendah karena kalimat-kalimat yang dibuat memiliki struktur, panjang, dan nada yang sangat seragam dan kaku.",
  },
  {
    question: "Apakah skor probabilitas AI tinggi berarti mahasiswa tersebut pasti melakukan plagiat?",
    answer: "Tidak selalu. Skor AcademicVerify mengukur probabilitas keseragaman linguistik dengan pola AI, bukan bukti yuridis plagiarisme. Istilah teknis, kutipan kutipan akademis formal yang panjang, atau penggunaan asisten penulisan dasar (seperti pemeriksa tata bahasa) dapat meningkatkan skor. Nilai detektor harus diposisikan sebagai sinyal awal untuk penelaahan lebih lanjut oleh dosen, bukan keputusan sanksi instan.",
  },
  {
    question: "Bagaimana mendiskusikan indikasi penggunaan AI ini dengan mahasiswa secara bijak?",
    answer: "Mulailah diskusi dengan pendekatan edukatif, bukan tuduhan kriminal. Tanyakan tentang proses perumusan argumen mereka, minta penjelasan lisan mengenai bab yang ditandai, dan berikan masukan konstruktif. Fokuslah pada pentingnya orisinalitas argumen dan bagaimana menulis esai secara kritis untuk masa depan akademis mereka.",
  },
];

export const ResourcesView: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const downloadPolicyTemplate = () => {
    const policy = `==================================================
PEDOMAN KEBIJAKAN PENGGUNAAN AI GENERATIF
DI LINGKUNGAN AKADEMIK UNIVERSITAS
==================================================

1. PENDAHULUAN
Universitas berkomitmen terhadap pemanfaatan teknologi baru secara bertanggung jawab.
Pedoman ini mengatur batasan etis penggunaan kecerdasan buatan generatif (Generative AI)
seperti ChatGPT, Gemini, dan sejenisnya dalam penyusunan tugas dan karya tulis ilmiah.

2. PRINSIP INTEGRITAS AKADEMIS
- Orisinalitas: Semua karya yang diajukan untuk penilaian harus merupakan hasil pemikiran,
  analisis, dan penulisan orisinal mahasiswa sendiri.
- Transparansi: Mahasiswa wajib mendeklarasikan apabila menggunakan alat bantu AI
  dalam tahapan pencarian referensi atau perbaikan tata bahasa.

3. KATEGORI PENGGUNAAN AI
- Kategori A (Bebas / Direkomendasikan): Penggunaan mesin pencari akademik konvensional.
- Kategori B (Terbatas / Dengan Deklarasi): Penggunaan AI untuk memperbaiki ejaan (proofreading)
  atau menstrukturkan kerangka kasar draf esai. Wajib mencantumkan deklarasi penggunaan.
- Kategori C (Dilarang): Menghasilkan seluruh isi esai, tulisan, analisis, atau penyelesaian soal
  secara otomatis menggunakan AI dan mengajukannya sebagai hasil pekerjaan sendiri.

4. ALUR EVALUASI DOSEN (CONTOH)
Jika sistem seperti AcademicVerify mendeteksi probabilitas AI di atas 70%:
a. Dosen melakukan pembacaan manual terhadap struktur argumentasi naskah.
b. Dosen memanggil mahasiswa untuk wawancara verifikasi draf lisan (counseling).
c. Jika terbukti ada pelanggaran, mahasiswa diberikan kesempatan revisi atau sanksi nilai.

==================================================
Diedit oleh Tim Senat Akademik Universitas.
AcademicVerify Resources Hub.
==================================================`;

    const blob = new Blob([policy], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Panduan_Kebijakan_AI_Universitas.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="resources-view" className="flex-1 p-6 space-y-6 bg-slate-50 min-h-screen pb-24 md:pb-8 font-sans">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Downloadables & Counseling */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Downloads Card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 md:p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm md:text-base border-b border-slate-100 pb-3 mb-5 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-teal-600" />
              <span>Unduh Template & Panduan Kebijakan</span>
            </h3>

            <div className="space-y-4">
              {/* Doc 1 */}
              <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-white border border-slate-100 rounded-xl text-teal-600 shadow-sm flex-shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Panduan Kebijakan AI Universitas (.txt)</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">Template draf regulasi kampus mengenai batasan penggunaan ChatGPT dan model bahasa dalam penulisan tugas mahasiswa.</p>
                  </div>
                </div>
                <button
                  onClick={downloadPolicyTemplate}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-teal-50 border border-teal-100/30 hover:border-teal-200 text-teal-700 text-xs font-bold rounded-xl transition-all cursor-pointer flex-shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh Berkas</span>
                </button>
              </div>

              {/* Doc 2 */}
              <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-white border border-slate-100 rounded-xl text-teal-600 shadow-sm flex-shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Rubrik Penilaian Esai Orisinalitas Tinggi</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">Panduan kriteria penilaian esai akademis yang mendorong mahasiswa menggunakan analogi pribadi, studi kasus lokal, dan argumentasi kritis.</p>
                  </div>
                </div>
                <button
                  onClick={() => alert("Kriteria Penilaian:\n1. Kedalaman Analisis Kritis (35%)\n2. Penggunaan Bukti & Referensi Khas (25%)\n3. Struktur Argumen & Variasi Bahasa (20%)\n4. Orisinalitas & Refleksi Pribadi (20%)")}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-50 border border-teal-100/30 hover:border-teal-200 text-teal-700 text-xs font-bold rounded-xl transition-all cursor-pointer flex-shrink-0"
                >
                  <span>Lihat Kriteria</span>
                </button>
              </div>
            </div>
          </div>

          {/* Counseling Guide */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5 md:p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm md:text-base border-b border-slate-100 pb-3 flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-teal-600" />
              <span>Protokol Dialog Edukatif Penguji-Mahasiswa</span>
            </h3>

            <div className="space-y-3">
              <div className="p-3.5 bg-emerald-50/40 border border-emerald-100/50 rounded-2xl">
                <h4 className="text-xs font-bold text-emerald-800">Langkah 1: Wawancara Konfirmasi Lisan</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed mt-1">
                  Minta mahasiswa untuk menjelaskan inti argumentasi esai mereka tanpa membaca teks. Tanyakan alasan pemilihan kata atau istilah spesifik yang ditandai memiliki probabilitas AI tinggi oleh sistem.
                </p>
              </div>
              
              <div className="p-3.5 bg-blue-50/40 border border-blue-100/50 rounded-2xl">
                <h4 className="text-xs font-bold text-blue-800">Langkah 2: Tinjau Alur Pembuatan Dokumen</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed mt-1">
                  Minta mahasiswa memperlihatkan riwayat revisi dokumen (versi dokumen di Google Docs atau Microsoft Word) untuk membuktikan draf dikerjakan secara berkala, bukan hasil salinan instan satu klik.
                </p>
              </div>

              <div className="p-3.5 bg-amber-50/40 border border-amber-100/50 rounded-2xl">
                <h4 className="text-xs font-bold text-amber-800">Langkah 3: Berikan Solusi Konstruktif</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed mt-1">
                  Apabila terkonfirmasi mahasiswa menyalahgunakan AI generatif untuk menulis keseluruhan naskah, posisikan kegagalan sebagai sarana belajar. Instruksikan mahasiswa merombak ulang argumentasinya secara mandiri.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: FAQs Accordion */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
              <HelpCircle className="w-4.5 h-4.5 text-teal-600" />
              <span>Tanya Jawab Detektor</span>
            </h3>

            <div className="space-y-3">
              {FAQ_ITEMS.map((faq, idx) => (
                <div
                  key={idx}
                  className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/30"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-3 text-left hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    <span className="text-xs font-bold text-slate-700 leading-snug">{faq.question}</span>
                    {openFaq === idx ? (
                      <ChevronUp className="w-4 h-4 text-slate-400 flex-shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0 ml-2" />
                    )}
                  </button>
                  {openFaq === idx && (
                    <div className="p-3 bg-white border-t border-slate-50 text-[11px] text-slate-500 leading-relaxed font-normal">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 bg-teal-900 text-teal-50 rounded-3xl space-y-3.5 shadow-sm">
            <div className="flex items-center gap-2">
              <Users className="w-4.5 h-4.5 text-teal-300" />
              <h4 className="text-xs font-bold">Butuh Bantuan Teknis?</h4>
            </div>
            <p className="text-[11px] text-teal-100 leading-relaxed font-normal">
              Jika departemen atau perguruan tinggi Anda membutuhkan integrasi kustom ke sistem LMS (Moodle, Canvas, atau Classroom), silakan hubungi tim administrator IT universitas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
