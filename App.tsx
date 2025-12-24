
import React, { useState, useEffect } from 'react';
import Analyzer from './components/Analyzer';
import ScamLibrary from './components/ScamLibrary';
import Practice from './components/Practice';
import Settings from './components/Settings';
import SafeBuddy from './components/SafeBuddy';
import { SCAM_SCENARIOS } from './constants';
import { ScamScenario, ScamNews } from './types';
import { fetchLatestScamNews } from './services/geminiService';

const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [activeTab, setActiveTab] = useState<'analyzer' | 'library' | 'practice' | 'settings'>('analyzer');
  const [scenarios, setScenarios] = useState<ScamScenario[]>(SCAM_SCENARIOS);
  const [isBuddyOpen, setIsBuddyOpen] = useState(false);
  
  // Quản lý tin tức toàn cục
  const [globalNews, setGlobalNews] = useState<ScamNews[]>([]);
  const [isFetchingNews, setIsFetchingNews] = useState(false);

  useEffect(() => {
    // 1. Sử dụng key cache mới 'lcs_news_v2' để đảm bảo tải danh sách tin tức mới nhất
    // bỏ qua cache cũ có thể chứa dữ liệu sai.
    const cachedNews = localStorage.getItem('lcs_news_v2');
    if (cachedNews) {
      try {
        setGlobalNews(JSON.parse(cachedNews));
      } catch (e) {
        console.error("Lỗi parse cache tin tức");
      }
    } else {
      // Nếu chưa có cache v2, fetch ngay lập tức
      handleRefreshNews();
    }

    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleRefreshNews = async () => {
    if (isFetchingNews) return;
    setIsFetchingNews(true);
    try {
      // Hàm này giờ đây trả về danh sách tĩnh chính xác, không tốn quota AI
      const latestNews = await fetchLatestScamNews();
      if (latestNews && latestNews.length > 0) {
        setGlobalNews(latestNews);
        localStorage.setItem('lcs_news_v2', JSON.stringify(latestNews));
      }
    } catch (e) {
      console.error("Lỗi cập nhật tin tức:", e);
    } finally {
      setIsFetchingNews(false);
    }
  };

  const addNewScenario = (newS: ScamScenario) => setScenarios(prev => [newS, ...prev]);

  const menuItems = [
    { id: 'analyzer', label: 'Trang chủ', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'library', label: 'Thư viện', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { id: 'practice', label: 'Luyện tập', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
    { id: 'settings', label: 'Cài đặt', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' }
  ];

  if (showIntro) {
    return (
      <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center overflow-hidden p-6">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: '24px 24px' }}></div>
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-100 rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-100 rounded-full blur-[140px] animate-pulse [animation-delay:1.5s]"></div>
        
        <div className="relative flex flex-col items-center z-10 w-full max-w-sm md:max-w-none">
          <div className="w-36 h-36 md:w-48 md:h-48 relative mb-8 md:mb-12 group animate-[shieldFloat_5s_ease-in-out_infinite]">
             <div className="absolute inset-0 bg-blue-500/20 blur-[60px] rounded-full scale-110 animate-pulse"></div>
             <div className="relative w-full h-full flex items-center justify-center rounded-[2.5rem] md:rounded-[3rem] bg-white/20 backdrop-blur-3xl shadow-[0_40px_80px_-15px_rgba(37,99,235,0.2)] overflow-hidden">
                <svg className="w-20 h-20 md:w-28 md:h-28 drop-shadow-[0_10px_10px_rgba(37,99,235,0.3)]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L3 7V12C3 17.41 6.84 22.41 12 24C17.16 22.41 21 17.41 21 12V7L12 2Z" fill="url(#shieldGradient)" />
                  <path d="M12 4L5 8.5V12.5C5 16.5 8 20.5 12 22C16 20.5 19 16.5 19 12.5V8.5L12 4Z" fill="white" fillOpacity="0.1" />
                  <path d="M12 8C10.34 8 9 9.34 9 11V13H8V18H16V13H15V11C15 9.34 13.66 8 12 8ZM11 11C11 10.45 11.45 10 12 10C12.55 10 13 10.45 13 11V13H11V11Z" fill="white" fillOpacity="0.9" />
                  <defs>
                    <linearGradient id="shieldGradient" x1="12" y1="2" x2="12" y2="24" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#2563EB" />
                      <stop offset="1" stopColor="#1D4ED8" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full animate-[shineSweep_3.5s_infinite] skew-x-[-30deg]"></div>
             </div>
          </div>
          <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 mb-4 md:mb-6 text-center">Lá Chắn Số</h1>
            <div className="px-6 py-3 md:px-10 md:py-3.5 rounded-2xl md:rounded-3xl bg-white/40 backdrop-blur-2xl border border-white/60 shadow-xl shadow-blue-500/5">
              <p className="text-[10px] md:text-sm font-black text-blue-600 uppercase tracking-[0.2em] md:tracking-[0.4em] text-center">Lá chắn tin cậy trước lừa đảo trực tuyến</p>
            </div>
          </div>
        </div>
        <style>{`
          @keyframes shieldFloat {
            0%, 100% { transform: translateY(0) rotate(0); }
            25% { transform: translateY(-12px) rotate(-1.5deg); }
            50% { transform: translateY(0) rotate(0); }
            75% { transform: translateY(-12px) rotate(1.5deg); }
          }
          @keyframes shineSweep {
            0% { transform: translateX(-200%) skewX(-30deg); }
            30%, 100% { transform: translateX(200%) skewX(-30deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 relative animate-in fade-in duration-500">
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 shadow-sm h-16 flex items-center">
        <div className="max-w-6xl mx-auto px-4 w-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shrink-0 overflow-hidden relative">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L3 7V12C3 17.41 6.84 22.41 12 24C17.16 22.41 21 17.41 21 12V7L12 2Z" fill="white" />
                <path d="M12 8C10.34 8 9 9.34 9 11V13H8V18H16V13H15V11C15 9.34 13.66 8 12 8ZM11 11C11 10.45 11.45 10 12 10C12.55 10 13 10.45 13 11V13H11V11Z" fill="#2563EB" />
              </svg>
            </div>
            <div className="flex flex-col">
              <h1 className="font-bold text-slate-900 text-sm sm:text-base leading-tight">Lá Chắn Số</h1>
              <p className="text-[9px] sm:text-[10px] text-blue-600 font-bold uppercase tracking-tight leading-none">Lá chắn tin cậy trước lừa đảo trực tuyến</p>
            </div>
          </div>
          <nav className="hidden lg:flex items-center gap-1">
            {menuItems.map(item => (
              <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeTab === item.id ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:bg-slate-50'}`}>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-6 pb-24">
        {activeTab === 'analyzer' && <Analyzer />}
        {activeTab === 'library' && (
          <ScamLibrary 
            scenarios={scenarios} 
            onAddScenario={addNewScenario} 
            news={globalNews} 
            isFetchingNews={isFetchingNews} 
            onRefreshNews={handleRefreshNews}
          />
        )}
        {activeTab === 'practice' && <Practice />}
        {activeTab === 'settings' && <Settings />}
      </main>

      {/* Nút Trợ lý AI với hiệu ứng di chuyển khi hover */}
      <div className="fixed bottom-24 right-4 lg:bottom-8 lg:right-8 z-50 flex flex-col items-end">
        {isBuddyOpen && (
          <div className="mb-4 animate-in fade-in slide-in-from-bottom-5 duration-300">
            <SafeBuddy onClose={() => setIsBuddyOpen(false)} />
          </div>
        )}
        <button 
          onClick={() => setIsBuddyOpen(!isBuddyOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform active:scale-95 group relative overflow-hidden ${
            isBuddyOpen ? 'bg-slate-800 text-white rotate-90 scale-110' : 'bg-blue-600 text-white ring-4 ring-blue-100 hover:shadow-blue-400 hover:-translate-y-2'
          }`}
          title="Trợ lí AI"
        >
          {isBuddyOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <div className="relative z-10">
               {/* Professional Robot Icon */}
               <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="9" width="4" height="6" rx="1" fill="currentColor" fillOpacity="0.2"/>
                <rect x="18" y="9" width="4" height="6" rx="1" fill="currentColor" fillOpacity="0.2"/>
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" className="animate-[spin_10s_linear_infinite]"/>
                <path d="M16 11V10C16 7.79086 14.2091 6 12 6C9.79086 6 8 10V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <rect x="7" y="11" width="10" height="7" rx="3" fill="white" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 15C10 15 10.5 16 12 16C13.5 16 14 15 14 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="9.5" cy="13.5" r="0.8" fill="currentColor"/>
                <circle cx="14.5" cy="13.5" r="0.8" fill="currentColor"/>
               </svg>
               <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 border-2 border-blue-600 rounded-full"></div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-[-30deg]"></div>
        </button>
      </div>

      <div className="fixed bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xl border border-slate-200 lg:hidden flex overflow-x-auto no-scrollbar items-center h-16 rounded-2xl shadow-2xl z-40 px-2">
        <div className="flex min-w-full items-center justify-around gap-1 px-1">
          {menuItems.map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id as any)} className={`flex-shrink-0 flex flex-col items-center gap-1 px-3 py-2 transition-all rounded-xl ${activeTab === item.id ? 'text-blue-600 bg-blue-50' : 'text-slate-400'}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} /></svg>
              <span className="text-[8px] font-bold uppercase tracking-tighter">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
