import React, { useState, useEffect } from "react";
import { LecturerProfile, ScanResult, SystemPreferences } from "./types";
import { LoginView } from "./components/LoginView";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { MobileNav } from "./components/MobileNav";
import { AnalyzeView } from "./components/AnalyzeView";
import { HistoryView } from "./components/HistoryView";
import { SettingsView } from "./components/SettingsView";
import { ResultsView } from "./components/ResultsView";
import { ResourcesView } from "./components/ResourcesView";

// Initial Demo/Template Scans to pre-populate the log for immediate exploration
const PRE_POPULATED_SCANS: ScanResult[] = [
  {
    id: "demo-scan-1",
    documentName: "Esai Kebudayaan Lokal dan Globalisasi.txt",
    className: "Sastra & Budaya Indonesia",
    studentName: "Siti Rahmawati",
    text: "Kemarin sore saya sempat mengamati bagaimana anak-anak di kampung sebelah masih memainkan egrang dengan riang gembira. Di tengah serbuan gawai pintar yang makin hari makin tidak terkontrol, pemandangan sederhana seperti ini rasanya seperti oasis kecil di gurun pasir. Kebudayaan kita itu bukan cuma soal candi besar atau tari-tarian kolosal yang dipentaskan di panggung megah buat turis asing, tapi ada pada tawa anak-anak itu, pada cara mereka menghargai potongan bambu buatan bapaknya. Sayangnya, perhatian pemerintah sering kali telat. Kita sibuk meributkan klaim negara tetangga setelah suatu warisan budaya viral, padahal sehari-harinya kita sendiri acuh tak acuh terhadap kelestariannya di tingkat akar rumput.",
    date: new Date(Date.now() - 3 * 3600 * 1000).toISOString(), // 3 hours ago
    wordCount: 104,
    sentenceCount: 5,
    overallScore: 12,
    perplexity: 114.2,
    burstiness: 14.5,
    summary: "Naskah esai didominasi oleh kosakata ekspresif khas manusia dengan variasi panjang kalimat yang dinamis. Tidak ditemukan jejak keseragaman gaya penulisan mesin (LLM).",
    sentences: [
      { text: "Kemarin sore saya sempat mengamati bagaimana anak-anak di kampung sebelah masih memainkan egrang dengan riang gembira.", score: 10, type: "MANUSIA" },
      { text: "Di tengah serbuan gawai pintar yang makin hari makin tidak terkontrol, pemandangan sederhana seperti ini rasanya seperti oasis kecil di gurun pasir.", score: 14, type: "MANUSIA" },
      { text: "Kebudayaan kita itu bukan cuma soal candi besar atau tari-tarian kolosal yang dipentaskan di panggung megah buat turis asing, tapi ada pada tawa anak-anak itu, pada cara mereka menghargai potongan bambu buatan bapaknya.", score: 8, type: "MANUSIA" },
      { text: "Sayangnya, perhatian pemerintah sering kali telat.", score: 20, type: "MANUSIA" },
      { text: "Kita sibuk meributkan klaim negara tetangga setelah suatu warisan budaya viral, padahal sehari-harinya kita sendiri acuh tak acuh terhadap kelestariannya di tingkat akar rumput.", score: 11, type: "MANUSIA" }
    ],
    summaryPoints: [
      {
        type: "success",
        title: "Tingkat Orisinalitas Sangat Tinggi",
        description: "Struktur kalimat sangat alami dengan emosi narasi akademis yang hidup, menunjukkan kontribusi orisinal manusia secara penuh.",
      },
      {
        type: "info",
        title: "Aliran Bahasa Dinamis",
        description: "Panjang kalimat berkisar antara 6 hingga 32 kata, menunjukkan ritme burstiness yang bervariasi khas penulis individu.",
      }
    ]
  },
  {
    id: "demo-scan-2",
    documentName: "Esai Pengaruh Sosmed terhadap Demokrasi.txt",
    className: "Linguistik Komputasi - A",
    studentName: "Rian Adiputra",
    text: "Dalam era digitalisasi saat ini, teknologi blockchain muncul sebagai paradigma baru yang revolusioner. Pada dasarnya, blockchain adalah sistem buku besar terdistribusi yang menawarkan transparansi tingkat tinggi dan keamanan data yang tidak dapat diubah. Oleh karena itu, penerapan teknologi ini di berbagai sektor seperti keuangan, logistik, dan layanan kesehatan dinilai sangat signifikan. Selain itu, penting untuk diingat bahwa blockchain tidak hanya meningkatkan efisiensi operasional tetapi juga mengeliminasi kebutuhan akan pihak ketiga tepercaya. Sebagai kesimpulan, blockchain memiliki potensi fundamental untuk mengubah cara kita berinteraksi secara finansial dan mengoptimalkan pertukaran informasi secara global di masa depan.",
    date: new Date(Date.now() - 24 * 3600 * 1000).toISOString(), // 1 day ago
    wordCount: 103,
    sentenceCount: 5,
    overallScore: 88,
    perplexity: 11.4,
    burstiness: 2.8,
    summary: "Analisis sintaksis menunjukkan struktur kalimat yang sangat monoton dan seragam. Penggunaan konjungsi formal dan kata transisi yang kaku sangat sejalan dengan pola tulisan AI generatif.",
    sentences: [
      { text: "Dalam era digitalisasi saat ini, teknologi blockchain muncul sebagai paradigma baru yang revolusioner.", score: 84, type: "AI" },
      { text: "Pada dasarnya, blockchain adalah sistem buku besar terdistribusi yang menawarkan transparansi tingkat tinggi dan keamanan data yang tidak dapat diubah.", score: 92, type: "AI" },
      { text: "Oleh karena itu, penerapan teknologi ini di berbagai sektor seperti keuangan, logistik, dan layanan kesehatan dinilai sangat signifikan.", score: 90, type: "AI" },
      { text: "Selain itu, penting untuk diingat bahwa blockchain tidak hanya meningkatkan efisiensi operasional tetapi juga mengeliminasi kebutuhan akan pihak ketiga tepercaya.", score: 86, type: "AI" },
      { text: "Sebagai kesimpulan, blockchain memiliki potensi fundamental untuk mengubah cara kita berinteraksi secara finansial dan mengoptimalkan pertukaran informasi secara global di masa depan.", score: 88, type: "AI" }
    ],
    summaryPoints: [
      {
        type: "warning",
        title: "Tingkat Kecocokan Tinggi",
        description: "Ditemukan struktur kalimat yang monoton dan pengulangan kata transisi formal berlebihan, khas pola generatif LLM.",
      },
      {
        type: "info",
        title: "Keseragaman Panjang Kalimat",
        description: "Panjang kalimat berkisar di antara 13-17 kata secara konsisten, menunjukkan burstiness yang sangat datar dan tidak alami.",
      }
    ]
  }
];

export default function App() {
  const [profile, setProfile] = useState<LecturerProfile | null>(null);
  const [currentTab, setCurrentTab] = useState<string>("analyze");
  const [history, setHistory] = useState<ScanResult[]>([]);
  const [selectedResult, setSelectedResult] = useState<ScanResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [preferences, setPreferences] = useState<SystemPreferences>({
    language: "id",
    darkMode: "light",
    notificationsEnabled: true,
  });

  // Load state from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("av_profile");
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (e) {
        console.error("Failed to parse saved profile:", e);
      }
    }

    const savedHistory = localStorage.getItem("av_history");
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse saved history:", e);
      }
    } else {
      // Pre-populate with our high-fidelity examples
      setHistory(PRE_POPULATED_SCANS);
      localStorage.setItem("av_history", JSON.stringify(PRE_POPULATED_SCANS));
    }

    const savedPrefs = localStorage.getItem("av_preferences");
    if (savedPrefs) {
      try {
        setPreferences(JSON.parse(savedPrefs));
      } catch (e) {
        console.error("Failed to parse saved preferences:", e);
      }
    }
  }, []);

  // Save profile helper
  const handleLogin = (newProfile: LecturerProfile) => {
    setProfile(newProfile);
    localStorage.setItem("av_profile", JSON.stringify(newProfile));
  };

  const handleLogout = () => {
    setProfile(null);
    localStorage.removeItem("av_profile");
    setCurrentTab("analyze");
    setSelectedResult(null);
  };

  const handleUpdateProfile = (updatedProfile: LecturerProfile) => {
    setProfile(updatedProfile);
    localStorage.setItem("av_profile", JSON.stringify(updatedProfile));
  };

  const handleUpdatePreferences = (updatedPrefs: SystemPreferences) => {
    setPreferences(updatedPrefs);
    localStorage.setItem("av_preferences", JSON.stringify(updatedPrefs));
  };

  // Run Real/Simulated AI Essay Detection
  const handleAnalyze = async (payload: { text: string; documentName: string; className: string; studentName: string }) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/detect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: payload.text,
          documentName: payload.documentName,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal melakukan analisis. Silakan periksa koneksi internet Anda.");
      }

      const data = await response.json();

      // Create a fresh ScanResult record
      const newScanResult: ScanResult = {
        id: `scan-${Date.now()}`,
        documentName: payload.documentName,
        className: payload.className,
        studentName: payload.studentName,
        text: payload.text,
        date: new Date().toISOString(),
        wordCount: payload.text.trim().split(/\s+/).filter(Boolean).length,
        sentenceCount: payload.text.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0).length || 1,
        overallScore: data.overallScore,
        perplexity: data.perplexity,
        burstiness: data.burstiness,
        summary: data.summary,
        sentences: data.sentences,
        summaryPoints: data.summaryPoints,
      };

      // Prepend to history logs
      const updatedHistory = [newScanResult, ...history];
      setHistory(updatedHistory);
      localStorage.setItem("av_history", JSON.stringify(updatedHistory));

      // Open results immediately
      setSelectedResult(newScanResult);
      
      // Try to play dynamic browser-native notification chime if preferences allow
      if (preferences.notificationsEnabled && typeof Audio !== "undefined") {
        try {
          const context = new (window.AudioContext || (window as any).webkitAudioContext)();
          const osc = context.createOscillator();
          const gain = context.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(600, context.currentTime); // high pure scholarly tone
          osc.frequency.setValueAtTime(800, context.currentTime + 0.1); 
          gain.gain.setValueAtTime(0.05, context.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.3);
          osc.connect(gain);
          gain.connect(context.destination);
          osc.start();
          osc.stop(context.currentTime + 0.3);
        } catch {
          // ignore if browser audio context blocked
        }
      }

    } catch (error: any) {
      console.error("Detection error:", error);
      alert(error.message || "Terdapat kegagalan saat menghubungi detektor AI. Hubungi admin.");
    } finally {
      setIsLoading(false);
    }
  };

  // Delete scan history log
  const handleDeleteScan = (id: string) => {
    const updatedHistory = history.filter((item) => item.id !== id);
    setHistory(updatedHistory);
    localStorage.setItem("av_history", JSON.stringify(updatedHistory));
    if (selectedResult?.id === id) {
      setSelectedResult(null);
    }
  };

  const handleClearAllHistory = () => {
    setHistory([]);
    localStorage.setItem("av_history", JSON.stringify([]));
    setSelectedResult(null);
  };

  // If user is not logged in, prompt standard Login portal
  if (!profile) {
    return <LoginView onLogin={handleLogin} />;
  }

  // Render proper Tab views based on current state
  const renderTabContent = () => {
    if (selectedResult) {
      return (
        <ResultsView
          result={selectedResult}
          onBack={() => setSelectedResult(null)}
        />
      );
    }

    switch (currentTab) {
      case "analyze":
        return <AnalyzeView onAnalyze={handleAnalyze} isLoading={isLoading} />;
      case "history":
        return (
          <HistoryView
            history={history}
            onViewDetails={(res) => setSelectedResult(res)}
            onDelete={handleDeleteScan}
            onClearAll={handleClearAllHistory}
          />
        );
      case "resources":
        return <ResourcesView />;
      case "settings":
        return (
          <SettingsView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            preferences={preferences}
            onUpdatePreferences={handleUpdatePreferences}
          />
        );
      default:
        return <AnalyzeView onAnalyze={handleAnalyze} isLoading={isLoading} />;
    }
  };

  return (
    <div id="main-app" className="flex flex-col md:flex-row min-h-screen bg-slate-50 relative font-sans">
      {/* Sidebar navigation for desktop */}
      <Sidebar
        currentTab={selectedResult ? "" : currentTab}
        setCurrentTab={(tab) => {
          setSelectedResult(null);
          setCurrentTab(tab);
        }}
        profile={profile}
        onLogout={handleLogout}
      />

      {/* Main content body panel */}
      <div className="flex-1 flex flex-col min-h-screen relative overflow-x-hidden">
        <TopBar
          currentTab={currentTab}
          showBackButton={!!selectedResult}
          onBackToAnalyze={() => setSelectedResult(null)}
          profile={profile}
        />

        {/* Dynamic Inner Tab Workspace container */}
        <main className="flex-1 overflow-y-auto">
          {renderTabContent()}
        </main>
      </div>

      {/* Mobile navigation tab bars */}
      <MobileNav
        currentTab={selectedResult ? "" : currentTab}
        setCurrentTab={(tab) => {
          setSelectedResult(null);
          setCurrentTab(tab);
        }}
      />
    </div>
  );
}
