
import React, { useState, useRef } from 'react';
import { ScamScenario, ScamNews, ScamVideo } from '../types';

interface ScamLibraryProps {
  scenarios: ScamScenario[];
  onAddScenario: (s: ScamScenario) => void;
  news: ScamNews[];
  isFetchingNews: boolean;
  onRefreshNews: () => void;
}

const WARNING_VIDEOS: ScamVideo[] = [
  {
    id: 'v_fb_1',
    title: '"Bắc Bling" phiên bản phòng, chống tội phạm an ninh mạng',
    url: 'https://www.facebook.com/watch/?v=1374106564069128',
    thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop',
    source: 'Truyền hình Công an',
    description: 'Video quan trọng tổng hợp các phương thức lừa đảo mới nhất đang nhắm vào người dùng mạng xã hội tại Việt Nam. Cần xem ngay để phòng tránh.'
  },
  {
    id: 'v1',
    title: 'Video: "Bắt cóc online" - Những con số cảnh báo',
    url: 'https://nhandan.vn/video-bat-coc-online-nhung-con-so-canh-bao-post916970.html',
    thumbnail: 'https://nhandan.vn/cdn/600/2025/1/15/anh-man-hinh-2025-01-15-luc-150240-1736928221191.png',
    source: 'Báo Nhân Dân',
    description: 'Phản ánh thực trạng lừa đảo bắt cóc trực tuyến đang diễn biến phức tạp với những thủ đoạn tinh vi nhắm vào phụ huynh và học sinh.'
  },
  {
    id: 'v_yt_1',
    title: 'Sự thật đằng sau "Việc nhẹ lương cao" trên mạng',
    url: 'https://youtu.be/3bu_LYOIov8?si=dUcYynmqRXAndCVO',
    thumbnail: 'https://img.youtube.com/vi/3bu_LYOIov8/maxresdefault.jpg',
    source: 'YouTube',
    description: 'Bóc trần cái bẫy thu nhập khủng khiến nhiều học sinh, sinh viên sập bẫy nạp tiền làm nhiệm vụ online.'
  },
  {
    id: 'v_yt_2',
    title: 'Cảnh báo lừa đảo chiếm đoạt tài khoản ngân hàng',
    url: 'https://youtu.be/sNIF-3kdZlU?si=rWH_br4W6jwq435h',
    thumbnail: 'https://img.youtube.com/vi/sNIF-3kdZlU/maxresdefault.jpg',
    source: 'YouTube',
    description: 'Hướng dẫn nhận diện các đường link giả mạo và cuộc gọi mạo danh nhân viên ngân hàng để lấy mã OTP.'
  },
  {
    id: 'v_yt_3',
    title: 'Nhận diện lừa đảo Deepfake - Công nghệ AI giả mạo',
    url: 'https://youtu.be/lsKDl_d5Mn4?si=sJ717kd6gEpe3Aoc',
    thumbnail: 'https://img.youtube.com/vi/lsKDl_d5Mn4/maxresdefault.jpg',
    source: 'YouTube',
    description: 'Cách phân biệt cuộc gọi video thật và giả mạo khuôn mặt bằng AI để vay tiền người thân.'
  }
];

const ScamLibrary: React.FC<ScamLibraryProps> = ({ scenarios, onAddScenario, news, isFetchingNews, onRefreshNews }) => {
  const [filter, setFilter] = useState('Tất cả');
  
  const scenarioScrollRef = useRef<HTMLDivElement>(null);
  const newsScrollRef = useRef<HTMLDivElement>(null);
  const videoScrollRef = useRef<HTMLDivElement>(null);

  const categories = ['Tất cả', ...new Set(scenarios.map(s => s.category))];
  const filteredScenarios = filter === 'Tất cả' ? scenarios : scenarios.filter(s => s.category === filter);

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const { current } = ref;
      const scrollAmount = 350;
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      {/* PHẦN 1: KỊCH BẢN LỪA ĐẢO */}
      <section className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div>
            <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              Kịch bản lừa đảo thời kì công nghệ số
            </h2>
            <p className="text-[10px] text-blue-500 font-black uppercase tracking-[0.2em] mt-1">Dữ liệu thực tế & Cảnh báo</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => scroll(scenarioScrollRef, 'left')}
              className="w-12 h-12 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_20px_rgba(0,0,0,0.04)] flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white hover:shadow-blue-200 transition-all active:scale-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
            </button>
            <button 
              onClick={() => scroll(scenarioScrollRef, 'right')}
              className="w-12 h-12 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-[0_8px_20px_rgba(0,0,0,0.04)] flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white hover:shadow-blue-200 transition-all active:scale-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar px-2">
          {categories.map(cat => (
            <button 
              key={cat} 
              onClick={() => setFilter(cat)} 
              className={`whitespace-nowrap px-6 py-2.5 rounded-2xl border transition-all text-[11px] font-black uppercase tracking-wider ${filter === cat ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-white/60 backdrop-blur-md border-white/80 text-slate-500 hover:bg-white hover:text-blue-600 shadow-sm'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative group px-2">
          <div 
            ref={scenarioScrollRef}
            className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory no-scrollbar"
          >
            {filteredScenarios.map(scenario => (
              <div 
                key={scenario.id} 
                className="flex-shrink-0 w-[280px] sm:w-[320px] bg-white/70 backdrop-blur-2xl rounded-[2.5rem] border border-white/60 p-7 shadow-[0_15px_35px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-500 snap-start relative overflow-hidden flex flex-col group/card"
              >
                <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover/card:bg-blue-500/10 transition-colors"></div>
                
                <div className="mb-5 relative z-10">
                  <span className="text-[10px] font-black uppercase text-blue-600 bg-blue-50/50 backdrop-blur-md border border-blue-100/50 px-3 py-1.5 rounded-xl mb-4 inline-block">{scenario.category}</span>
                  <h3 className="text-lg font-black text-slate-800 leading-tight mb-3 line-clamp-2 min-h-[3rem] group-hover/card:text-blue-700 transition-colors">{scenario.title}</h3>
                  <p className="text-slate-500 text-[12px] font-medium leading-relaxed mb-4 line-clamp-3">{scenario.description}</p>
                </div>

                <div className="space-y-5 mt-auto pt-5 border-t border-slate-100/50 relative z-10">
                  <div className="space-y-2.5">
                     <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <span className="w-1 h-1 bg-red-400 rounded-full"></span> Dấu hiệu nhận diện
                     </h4>
                     <ul className="space-y-2">
                       {scenario.signs.slice(0, 2).map((sign, i) => (
                         <li key={i} className="text-[11px] font-bold text-slate-700 flex items-start gap-3 bg-slate-50/40 backdrop-blur-sm p-3 rounded-2xl border border-white/40">
                           <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1.5 shrink-0 shadow-[0_0_8px_rgba(248,113,113,0.5)]"></div>
                           <span className="line-clamp-2 leading-snug">{sign}</span>
                         </li>
                       ))}
                     </ul>
                  </div>
                  <div className="p-4 bg-emerald-50/40 backdrop-blur-md rounded-2xl border border-emerald-100/50 shadow-inner">
                    <p className="text-[10px] font-black text-emerald-700 uppercase mb-2 flex items-center gap-2">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                      Phòng tránh
                    </p>
                    <p className="text-[11px] font-bold text-emerald-800 leading-snug line-clamp-2">{scenario.prevention}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-2">
             <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/40 backdrop-blur-md rounded-full border border-white/60 text-[10px] font-black text-slate-400 uppercase tracking-widest">
               Vuốt ngang để xem thêm <span className="animate-bounce">→</span>
             </span>
          </div>
        </div>
      </section>

      {/* PHẦN 2: TIN TỨC */}
      <div className="space-y-8 pt-12 border-t border-slate-100/50">
        <div className="flex items-center justify-between px-2">
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              <span className="w-12 h-12 bg-white/70 backdrop-blur-xl border border-white/60 text-blue-600 rounded-[1.2rem] flex items-center justify-center shadow-[0_10px_25px_rgba(37,99,235,0.1)]">📰</span>
              Tin tức
            </h2>
            <p className="text-[10px] text-blue-500 font-black uppercase tracking-[0.2em] mt-2">Cập nhật lừa đảo từ Báo Chính Phủ, Nhân Dân & VnExpress</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => scroll(newsScrollRef, 'left')}
              className="w-12 h-12 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-sm flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all active:scale-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
            </button>
            <button 
              onClick={() => scroll(newsScrollRef, 'right')}
              className="w-12 h-12 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-sm flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all active:scale-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
            </button>
            <button 
              onClick={onRefreshNews}
              disabled={isFetchingNews}
              className="group w-12 h-12 flex items-center justify-center bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all duration-300"
              title="Làm mới tin tức"
            >
              <svg className={`w-5 h-5 ${isFetchingNews ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </div>

        {isFetchingNews && news.length === 0 ? (
          <div className="flex gap-6 overflow-hidden px-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex-shrink-0 w-[300px] h-[350px] bg-white/40 backdrop-blur-md rounded-[2.5rem] border border-white/60 animate-pulse"></div>
            ))}
          </div>
        ) : news.length > 0 ? (
          <div className="relative group px-2">
            <div 
              ref={newsScrollRef}
              className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory no-scrollbar"
            >
              {news.map((item, idx) => (
                <a 
                  key={`${item.url}-${idx}`} 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-[280px] sm:w-[320px] bg-white/60 backdrop-blur-2xl rounded-[2.5rem] p-7 border border-white/80 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_25px_60px_rgba(37,99,235,0.08)] hover:-translate-y-1.5 transition-all duration-500 group/news flex flex-col relative overflow-hidden snap-start"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl opacity-0 group-hover/news:opacity-100 transition-opacity"></div>
                  
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <span className="text-[10px] font-black text-blue-600 bg-blue-50/60 backdrop-blur-md px-3 py-1 rounded-full border border-blue-100/50 uppercase tracking-tighter">{item.source}</span>
                    <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1.5">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                      {item.date}
                    </span>
                  </div>
                  
                  <div className="mb-4 relative z-10">
                    <h3 className="text-base font-black text-slate-800 mb-3 group-hover/news:text-blue-600 transition-colors leading-tight line-clamp-3 min-h-[3.5rem] relative z-10">{item.title}</h3>
                    <p className="text-[12px] font-medium text-slate-500 line-clamp-4 mb-5 flex-1 leading-relaxed relative z-10">{item.snippet}</p>
                  </div>
                  
                  <div className="mt-auto pt-5 border-t border-slate-100/50 relative z-10">
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] group-hover/news:gap-4 transition-all flex items-center gap-2">
                        Đọc chi tiết
                        <svg className="w-4 h-4 transition-transform group-hover/news:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                      </span>
                      <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover/news:bg-blue-600 group-hover/news:text-white transition-all">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5zM5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z"/></svg>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
            {isFetchingNews && (
              <div className="flex items-center justify-center py-2">
                <div className="flex items-center gap-2 text-[10px] font-black text-blue-500 animate-pulse">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                  ĐANG CẬP NHẬT MỚI...
                </div>
              </div>
            )}
            <div className="text-center mt-2">
               <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/40 backdrop-blur-md rounded-full border border-white/60 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                 Vuốt ngang xem tin báo chí <span className="animate-bounce">→</span>
               </span>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white/40 backdrop-blur-xl rounded-[3rem] border-2 border-dashed border-white/60 mx-2">
             <div className="w-16 h-16 bg-white/60 backdrop-blur-md rounded-[1.5rem] flex items-center justify-center text-3xl shadow-sm mx-auto mb-5 border border-white/80">🔍</div>
             <p className="text-sm font-black text-slate-500 uppercase tracking-widest">Không có tin tức mới hiện tại</p>
             <p className="text-[11px] text-slate-400 mt-2 font-medium italic">Hãy nhấn nút làm mới để AI cập nhật dữ liệu báo chí toàn cầu</p>
             <button onClick={onRefreshNews} className="mt-6 px-6 py-2.5 bg-blue-600 text-white text-[11px] font-black uppercase tracking-widest rounded-2xl shadow-lg shadow-blue-100 active:scale-95 transition-all">Cập nhật ngay</button>
          </div>
        )}
      </div>

      {/* PHẦN 3: VIDEO CẢNH BÁO */}
      <div className="space-y-8 pt-12 border-t border-slate-100/50">
        <div className="flex items-center justify-between px-2">
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              <span className="w-12 h-12 bg-white/70 backdrop-blur-xl border border-white/60 text-red-600 rounded-[1.2rem] flex items-center justify-center shadow-[0_10px_25px_rgba(220,38,38,0.1)]">🎥</span>
              Video Cảnh báo
            </h2>
            <p className="text-[10px] text-red-500 font-black uppercase tracking-[0.2em] mt-2">Phim tư liệu & Cảnh báo từ cơ quan truyền thông</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => scroll(videoScrollRef, 'left')}
              className="w-12 h-12 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-sm flex items-center justify-center text-slate-600 hover:bg-red-600 hover:text-white transition-all active:scale-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
            </button>
            <button 
              onClick={() => scroll(videoScrollRef, 'right')}
              className="w-12 h-12 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 shadow-sm flex items-center justify-center text-slate-600 hover:bg-red-600 hover:text-white transition-all active:scale-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        <div className="relative group px-2">
          <div 
            ref={videoScrollRef}
            className="flex overflow-x-auto gap-8 pb-8 snap-x snap-mandatory no-scrollbar"
          >
            {WARNING_VIDEOS.map((video) => (
              <a 
                key={video.id} 
                href={video.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-shrink-0 w-[300px] sm:w-[380px] bg-white/70 backdrop-blur-2xl rounded-[2.5rem] border border-white/80 shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_70px_rgba(220,38,38,0.1)] hover:-translate-y-2 transition-all duration-500 group/video flex flex-col snap-start overflow-hidden"
              >
                {/* Thumbnail Area */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-900">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-full object-cover opacity-80 group-hover/video:scale-110 group-hover/video:opacity-100 transition-all duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 shadow-2xl group-hover/video:scale-110 group-hover/video:bg-red-600 group-hover/video:border-red-500 transition-all duration-300">
                      <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-[10px] font-black text-white bg-red-600 px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Video Hot</span>
                    <span className="text-[10px] font-bold text-white/90 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg border border-white/20">{video.source}</span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="text-lg font-black text-slate-800 mb-3 group-hover/video:text-red-600 transition-colors leading-tight line-clamp-2 min-h-[3rem]">{video.title}</h3>
                  <p className="text-[12px] font-medium text-slate-500 line-clamp-3 mb-6 leading-relaxed">{video.description}</p>
                  
                  <div className="mt-auto pt-5 border-t border-slate-100/50 flex items-center justify-between">
                    <span className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em] group-hover/video:gap-4 transition-all flex items-center gap-2">
                      Xem chi tiết ngay
                      <svg className="w-4 h-4 transition-transform group-hover/video:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
          <div className="text-center mt-2">
             <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/40 backdrop-blur-md rounded-full border border-white/60 text-[10px] font-black text-slate-400 uppercase tracking-widest">
               Vuốt ngang xem phim tư liệu lừa đảo <span className="animate-bounce">→</span>
             </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScamLibrary;
