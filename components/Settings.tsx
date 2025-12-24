
import React, { useState, useEffect } from 'react';
import ResearchStats from './ResearchStats';

const Settings: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');
  const [notificationStatus, setNotificationStatus] = useState<NotificationPermission>('default');

  useEffect(() => {
    setCurrentUrl(window.location.href);
    if ('Notification' in window) {
      setNotificationStatus(Notification.permission);
    }
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert("Trình duyệt của bạn không hỗ trợ thông báo.");
      return;
    }

    const permission = await Notification.requestPermission();
    setNotificationStatus(permission);
    
    if (permission === 'granted') {
      alert("Tuyệt vời! Bạn sẽ nhận được cảnh báo lừa đảo khẩn cấp từ Lá Chắn Số.");
    }
  };

  const sendTestNotification = () => {
    if (notificationStatus !== 'granted') {
      alert("Vui lòng bật thông báo trước khi thử nghiệm.");
      return;
    }

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(registration => {
        // Fix: Added 'as any' to bypass TypeScript error for 'vibrate' property in NotificationOptions which might be missing in some standard lib definitions
        registration.showNotification('Lá Chắn Số - Thử nghiệm', {
          body: 'Đây là cách chúng mình gửi cảnh báo khẩn cấp đến bạn!',
          icon: 'https://cdn-icons-png.flaticon.com/512/564/564619.png',
          vibrate: [200, 100, 200],
          tag: 'test-notification'
        } as any);
      });
    }
  };

  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(currentUrl)}`;

  return (
    <div className="space-y-8 pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* 1. Trung tâm Thông báo - NEW FEATURE */}
      <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-inner">
               <svg className={`w-8 h-8 ${notificationStatus === 'granted' ? 'text-emerald-300' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
               </svg>
            </div>
            <div>
              <h3 className="text-xl font-black">Hệ thống Cảnh báo Đẩy</h3>
              <p className="text-xs text-blue-100 font-bold opacity-80 uppercase tracking-wider">Nhận tin khẩn cấp 24/7 (Miễn phí)</p>
            </div>
          </div>

          <div className="bg-black/20 backdrop-blur-md rounded-2xl p-4 border border-white/10">
             {notificationStatus === 'granted' ? (
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span className="text-sm font-bold">Trạng thái: Đã kích hoạt</span>
                  </div>
                  <button onClick={sendTestNotification} className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase transition-all">Gửi test</button>
               </div>
             ) : (
               <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs font-medium text-blue-50 leading-relaxed text-center sm:text-left">Hãy bật thông báo để AI gửi cảnh báo ngay khi phát hiện đợt lừa đảo mới nhắm vào học sinh.</p>
                  <button onClick={requestNotificationPermission} className="whitespace-nowrap px-6 py-3 bg-white text-blue-600 rounded-xl text-xs font-black shadow-lg active:scale-95 transition-all">Kích hoạt ngay</button>
               </div>
             )}
          </div>
          <p className="text-[10px] italic text-blue-200 text-center opacity-70">* Công nghệ FCM & Service Worker (Miễn phí hoàn toàn)</p>
        </div>
      </div>

      {/* 2. Thông tin Dự án */}
      <div className="bg-white rounded-3xl shadow-sm p-8 border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16"></div>
        <div className="relative z-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl overflow-hidden relative">
              <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L3 7V12C3 17.41 6.84 22.41 12 24C17.16 22.41 21 17.41 21 12V7L12 2Z" fill="white" />
                <path d="M12 8C10.34 8 9 9.34 9 11V13H8V18H16V13H15V11C15 9.34 13.66 8 12 8ZM11 11C11 10.45 11.45 10 12 10C12.55 10 13 10.45 13 11V13H11V11Z" fill="#2563EB" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-800">Lá Chắn Số (LCS)</h2>
              <p className="text-blue-600 font-bold text-sm uppercase tracking-tight">Hệ thống Cảnh báo & Phòng chống Lừa đảo</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-50">
            <div className="space-y-2">
              <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Sứ mệnh</h4>
              <p className="text-sm font-bold text-slate-700 leading-relaxed">Ứng dụng công nghệ AI tiên tiến để bảo vệ mọi thế hệ công dân Việt Nam trước làn sóng tội phạm công nghệ cao.</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Phát triển bởi</h4>
              <p className="text-sm font-bold text-slate-700 italic">Đội ngũ Lá Chắn Số - Vì một không gian mạng an toàn.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Hướng dẫn cài đặt PWA */}
      <div className="bg-slate-900 rounded-3xl p-6 md:p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
        <h2 className="text-2xl font-black mb-8 flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md">
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2-2v14a2 2 0 002 2z" />
            </svg>
          </div>
          Dùng như một App thực thụ
        </h2>
        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          <div className="space-y-4">
            <h4 className="font-extrabold text-lg text-blue-400 flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .76-3.27.82-1.31.05-2.31-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.24-1.99 1.1-3.15-1.07.04-2.32.71-3.08 1.55-.7.75-1.28 1.95-1.12 3.06 1.18.09 2.37-.63 3.1-1.46z"/></svg>
              Trên iPhone (iOS)
            </h4>
            <div className="space-y-3">
              <p className="text-sm bg-white/5 p-3 rounded-xl border border-white/10">1. Mở link bằng trình duyệt <b>Safari</b>.</p>
              <p className="text-sm bg-white/5 p-3 rounded-xl border border-white/10">2. Nhấn nút <b>Chia sẻ</b> (biểu tượng mũi tên lên).</p>
              <p className="text-sm bg-white/5 p-3 rounded-xl border border-white/10">3. Chọn <b>"Thêm vào MH chính"</b>.</p>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-extrabold text-lg text-emerald-400 flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.523 15.3414L20 18H4L6.477 15.3414C5.556 14.2494 5 12.8314 5 11.2857C5 7.81429 7.686 5 11 5C14.314 5 17 7.81429 17 11.2857C17 12.8314 16.444 14.2494 15.523 15.3414H17.523ZM11 3C10.165 3 9.349 3.201 8.625 3.565L7.293 2.232L6.164 3.361L7.753 4.95C6.096 5.864 5 7.586 5 9.57143V11.2857C5 14.4357 7.686 17 11 17C14.314 17 17 14.4357 17 11.2857V9.57143C17 7.586 15.904 5.864 14.247 4.95L15.836 3.361L14.707 2.232L13.375 3.565C12.651 3.201 11.835 3 11 3Z"/></svg>
              Trên Android
            </h4>
            <div className="space-y-3">
              <p className="text-sm bg-white/5 p-3 rounded-xl border border-white/10">1. Mở link bằng trình duyệt <b>Chrome</b>.</p>
              <p className="text-sm bg-white/5 p-3 rounded-xl border border-white/10">2. Nhấn <b>Dấu 3 chấm</b> ở góc trên.</p>
              <p className="text-sm bg-white/5 p-3 rounded-xl border border-white/10">3. Chọn <b>"Cài đặt ứng dụng"</b>.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Chia sẻ Dự án */}
      <div className="bg-white rounded-3xl shadow-sm p-8 border border-slate-100 flex flex-col md:flex-row items-center gap-8">
        <div className="bg-slate-50 p-5 rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center gap-4 shrink-0">
          <div className="w-32 h-32 bg-white flex items-center justify-center border border-slate-100 rounded-2xl shadow-sm p-2">
            <img src={qrCodeUrl} alt="QR Code" className="w-full h-full" />
          </div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quét để chia sẻ nhanh</span>
        </div>
        <div className="flex-1 space-y-5 w-full">
          <div>
            <h3 className="text-2xl font-black text-slate-800">Bảo vệ cộng đồng</h3>
            <p className="text-sm text-slate-500">Hãy chia sẻ Lá Chắn Số để cùng nhau xây dựng một không gian mạng an toàn cho người Việt.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input type="text" readOnly value={currentUrl} className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-xs font-mono text-slate-600 outline-none" />
            <button onClick={handleCopy} className="px-8 py-4 bg-blue-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-blue-200 active:scale-95 transition-all">
              {copied ? 'Đã chép!' : 'Chép Link'}
            </button>
          </div>
        </div>
      </div>

      <ResearchStats />
    </div>
  );
};

export default Settings;
