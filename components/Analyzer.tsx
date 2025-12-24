import React, { useState, useRef, useEffect } from 'react';
import { analyzeContent } from '../services/geminiService';
import { AnalysisResult, RiskLevel } from '../types';
import Skills from './Skills';

const Analyzer: React.FC = () => {
  const [input, setInput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [audio, setAudio] = useState<{data: string, name: string, mime: string} | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Voice Input States
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const silenceTimerRef = useRef<any>(null);
  
  // States for reporting
  const [reportType, setReportType] = useState<'CALL' | 'SMS' | 'EMAIL' | 'COMMUNITY' | ''>('');
  const [reportTarget, setReportTarget] = useState('');
  const [reportDesc, setReportDesc] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);

  // Cấu hình Speech Recognition cho Analyzer
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true; // Hiển thị Real-time
      recognition.lang = 'vi-VN';

      recognition.onstart = () => {
        setIsListening(true);
        resetSilenceTimer();
      };

      recognition.onresult = (event: any) => {
        resetSilenceTimer();
        
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        
        // Hiển thị ngay lập tức lên ô input
        if (finalTranscript || interimTranscript) {
          setInput(finalTranscript + interimTranscript);
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Analyzer Speech Error:', event.error);
        stopListening();
      };

      recognition.onend = () => {
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
    return () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    };
  }, []);

  const resetSilenceTimer = () => {
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    silenceTimerRef.current = setTimeout(() => {
      stopListening();
    }, 5000);
  };

  const stopListening = () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    setIsListening(false);
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      if (!recognitionRef.current) {
        alert("Trình duyệt không hỗ trợ Voice Input.");
        return;
      }
      setInput(''); // Xóa nội dung cũ để nhập mới
      recognitionRef.current.start();
    }
  };

  const handleAction = async () => {
    if (isListening) stopListening(); // Dừng nghe nếu bấm gửi
    if (!input.trim() && !image && !audio) return;
    setLoading(true);
    setResult(null);
    try {
      const analysis = await analyzeContent(
        input, 
        image || undefined, 
        audio?.data || undefined, 
        audio?.mime
      );
      setResult(analysis);
    } catch (err) {
      console.error(err);
      alert("Đã xảy ra lỗi khi kết nối với AI.");
    } finally {
      setLoading(false);
    }
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(',')[1];
        setAudio({
          data: base64,
          name: file.name,
          mime: file.type
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const reportToCommunity = () => {
    alert("Đăng bài trên Cộng đồng Lá Chắn Số");
    window.open("https://www.facebook.com/share/g/172GgtY8rp/", "_blank");
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('antispam@vncert.vn');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSendReport = () => {
    if (reportType === 'COMMUNITY') {
      reportToCommunity();
      return;
    }

    if (!reportTarget.trim()) return alert("Vui lòng nhập số điện thoại hoặc email đối tượng!");
    
    if (reportType === 'CALL') {
      const smsContent = `LD ${reportTarget} ${reportDesc}`;
      window.location.href = `sms:156?body=${encodeURIComponent(smsContent)}`;
    } else if (reportType === 'SMS') {
      const smsContent = `S ${reportTarget} ${reportDesc}`;
      window.location.href = `sms:5656?body=${encodeURIComponent(smsContent)}`;
    } else if (reportType === 'EMAIL') {
      const emailSubject = `Báo cáo lừa đảo từ Lá Chắn Số: ${reportTarget}`;
      const emailBody = `Đối tượng phản ánh: ${reportTarget}\nNội dung lừa đảo: ${reportDesc}\n\n(Báo cáo được khởi tạo từ ứng dụng Lá Chắn Số)`;
      const mailtoLink = `mailto:antispam@vncert.vn?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      
      const tempLink = document.createElement('a');
      tempLink.href = mailtoLink;
      tempLink.click();
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] p-6 border border-white/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="mb-6 relative z-10">
          <h2 className="text-xl font-black text-slate-800">Kiểm tra an toàn</h2>
          <p className="text-xs text-slate-500 mt-1">Kiểm tra Tin nhắn, Link, Bill giả hoặc Ghi âm cuộc gọi</p>
        </div>
        
        <div className="relative z-10 mb-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isListening ? "Đang lắng nghe nội dung nghi vấn..." : "Nội dung nghi vấn hoặc mô tả sự việc..."}
            className={`w-full h-32 p-4 border rounded-2xl text-sm bg-slate-50/30 backdrop-blur-sm outline-none transition-all resize-none shadow-inner ${isListening ? 'border-red-400 ring-2 ring-red-100' : 'border-slate-200/50 focus:ring-2 focus:ring-blue-500/50'}`}
          />
          {/* Nút Micro nổi trên TextArea */}
          <button 
            onClick={toggleListening}
            className={`absolute bottom-3 right-3 p-2.5 rounded-full transition-all duration-300 shadow-md ${
              isListening 
                ? 'bg-red-500 text-white animate-pulse shadow-red-300 scale-110' 
                : 'bg-white text-slate-400 hover:text-blue-600 hover:bg-slate-50 border border-slate-100'
            }`}
            title="Nhập bằng giọng nói"
          >
            {isListening ? (
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-20a3 3 0 00-3 3v8a3 3 0 006 0V5a3 3 0 00-3-3z" /></svg>
            ) : (
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-20a3 3 0 00-3 3v8a3 3 0 006 0V5a3 3 0 00-3-3z" /></svg>
            )}
          </button>
        </div>

        {isListening && (
            <div className="flex justify-center items-center gap-2 mb-4 animate-in fade-in">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
                <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider">Đang ghi âm (Tự ngắt sau 5s)</span>
            </div>
        )}

        <div className="relative z-10">
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button 
              type="button" 
              onClick={() => fileInputRef.current?.click()} 
              className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-300 group ${image ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-200' : 'bg-slate-50/50 border-slate-200/50 hover:border-blue-300 hover:bg-blue-50/50'}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110 ${image ? 'bg-white/20 text-white' : 'bg-white text-slate-400 border border-slate-100 shadow-sm'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <span className={`text-[11px] font-black uppercase tracking-tight ${image ? 'text-white' : 'text-slate-600'}`}>Gửi lên hình ảnh</span>
            </button>

            <button 
              type="button" 
              onClick={() => audioInputRef.current?.click()} 
              className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-300 group ${audio ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-200' : 'bg-slate-50/50 border-slate-200/50 hover:border-blue-300 hover:bg-blue-50/50'}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110 ${audio ? 'bg-white/20 text-white' : 'bg-white text-slate-400 border border-slate-100 shadow-sm'}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-20a3 3 0 00-3 3v8a3 3 0 006 0V5a3 3 0 00-3-3z"/></svg>
              </div>
              <span className={`text-[11px] font-black uppercase tracking-tight ${audio ? 'text-white' : 'text-slate-600'}`}>Gửi lên tệp ghi âm</span>
            </button>
          </div>
        </div>

        <input type="file" ref={fileInputRef} onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setImage(reader.result as string);
            reader.readAsDataURL(file);
          }
        }} accept="image/*" className="hidden" />
        
        <input type="file" ref={audioInputRef} onChange={handleAudioUpload} accept="audio/*" className="hidden" />
        
        <div className="flex flex-wrap gap-4 mb-4">
          {image && (
            <div className="relative animate-in zoom-in-95 group">
              <div className="absolute inset-0 bg-blue-500/20 blur-md rounded-xl -z-10 group-hover:blur-lg transition-all"></div>
              <img src={image} alt="Bằng chứng" className="h-24 w-24 object-cover rounded-xl border-2 border-white p-1 bg-white shadow-lg" />
              <button onClick={() => setImage(null)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:bg-red-600 transition-colors">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          )}
          
          {audio && (
            <div className="relative animate-in zoom-in-95 bg-white/60 backdrop-blur-md border border-blue-200/50 rounded-2xl p-3 flex items-center gap-3 shadow-lg pr-10">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center animate-pulse">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/></svg>
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] font-black text-blue-700 uppercase tracking-tighter">Ghi âm sẵn sàng</p>
                <p className="text-[9px] text-blue-500 truncate max-w-[100px]">{audio.name}</p>
              </div>
              <button onClick={() => setAudio(null)} className="absolute top-1 right-1 p-1 text-blue-400 hover:text-red-500 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          )}
        </div>
        
        <button
          onClick={handleAction}
          disabled={loading || (!input.trim() && !image && !audio)}
          className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black shadow-[0_12px_24px_rgba(37,99,235,0.2)] hover:bg-blue-700 disabled:opacity-50 transition-all active:scale-[0.98] flex items-center justify-center gap-3 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span className="relative z-10">AI Đang phân tích...</span>
            </>
          ) : <span className="relative z-10">Kiểm tra an toàn ngay</span>}
        </button>
      </div>

      {result && (
        <div className={`p-6 rounded-3xl border-2 shadow-xl animate-in fade-in slide-in-from-bottom-4 backdrop-blur-md ${result.riskLevel === RiskLevel.HIGH ? 'bg-red-50/90 border-red-200 text-red-900 shadow-red-100' : 'bg-emerald-50/90 border-emerald-200 text-emerald-900 shadow-emerald-100'}`}>
          <div className="flex items-center justify-between mb-4">
            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black text-white ${result.riskLevel === RiskLevel.HIGH ? 'bg-red-600' : 'bg-emerald-600'}`}>
              RỦI RO: {result.riskLevel} {result.riskLevel === RiskLevel.HIGH ? '🚨' : '✅'}
            </span>
          </div>
          <div className="mb-4">
            <p className="text-sm font-bold leading-relaxed">{result.explanation}</p>
          </div>
          
          {result.patternsFound.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {result.patternsFound.map((p, i) => (
                <span key={i} className="text-[9px] font-black uppercase bg-white/60 border border-current/10 px-2 py-1 rounded-md">
                  🔍 {p}
                </span>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <p className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Lời khuyên từ Lá Chắn Số:</p>
            {result.recommendations.map((r, i) => (
              <div key={i} className="text-xs bg-white/60 p-3 rounded-xl border border-white/40 font-bold flex gap-3 shadow-sm">
                <span>🛡️</span> {r}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Trung tâm Báo cáo (Giữ nguyên) */}
      <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-2xl relative border border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/20 rounded-full blur-[80px] -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-red-600/10 rounded-full blur-[80px] -ml-20 -mb-20"></div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center font-bold text-lg text-red-400">🚩</div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight">Trung tâm Báo cáo</h3>
              <p className="text-[10px] text-slate-400 font-bold">Gửi phản ánh đến cơ quan chức năng VNCERT/CC</p>
            </div>
          </div>
          <a href="tel:0593505999" className="flex items-center gap-2 bg-red-600/20 border border-red-500/40 px-4 py-2 rounded-xl text-red-400 hover:bg-red-600/30 transition-all">
             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.405 5.405l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
             <span className="text-[11px] font-black">Hotline: 0593 505 999</span>
          </a>
        </div>
        
        <div className="space-y-5 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Loại hình phản ánh</label>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              {[
                { id: 'CALL', label: 'Cuộc gọi lừa đảo', icon: '📞' },
                { id: 'SMS', label: 'Tin nhắn lừa đảo', icon: '💬' },
                { id: 'EMAIL', label: 'Email lừa đảo', icon: (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L12 9.573l8.073-6.08c1.618-1.214 3.927-.059 3.927 1.964z"/>
                  </svg>
                ) },
                { id: 'COMMUNITY', label: 'Báo cộng đồng', icon: (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                ) }
              ].map(type => (
                <button 
                  key={type.id}
                  onClick={() => setReportType(type.id as any)}
                  className={`p-3 rounded-2xl border text-[11px] font-bold transition-all flex flex-col items-center gap-1 ${reportType === type.id ? 'bg-red-600 border-red-500 text-white' : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'}`}
                >
                  <span className="text-lg">{type.icon}</span>
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {reportType && (
            <div className="space-y-4 animate-in slide-in-from-top-4 duration-300">
              {reportType !== 'COMMUNITY' && (
                <>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                      {reportType === 'EMAIL' ? 'Email đối tượng' : 'Số điện thoại đối tượng'}
                    </label>
                    <input 
                      type="text" 
                      value={reportTarget} 
                      onChange={(e) => setReportTarget(e.target.value)}
                      className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-red-500/50 text-white backdrop-blur-md transition-all" 
                      placeholder={reportType === 'EMAIL' ? "Ví dụ: lừađảo@gmail.com" : "Ví dụ: 0987..., +224..."}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Nội dung lừa đảo</label>
                    <textarea 
                      value={reportDesc}
                      onChange={(e) => setReportDesc(e.target.value)}
                      className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-sm h-24 outline-none focus:ring-2 focus:ring-red-500/50 resize-none text-white backdrop-blur-md transition-all"
                      placeholder="Mô tả tóm tắt hành vi hoặc nội dung tin nhắn/cuộc gọi lừa đảo..."
                    />
                  </div>
                </>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button 
                  onClick={handleSendReport} 
                  className={`py-4 rounded-2xl text-[10px] font-black uppercase text-white shadow-xl shadow-red-900/20 transition-all flex items-center justify-center gap-2 sm:col-span-2 ${reportType === 'COMMUNITY' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-600 hover:bg-red-700'}`}
                >
                  {reportType === 'COMMUNITY' ? (
                    <>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                      Đăng bài trên Cộng đồng Lá Chắn Số
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/></svg>
                      Xác nhận & Gửi báo cáo
                    </>
                  )}
                </button>
              </div>

              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-[10px] text-red-200 leading-relaxed italic">
                {reportType === 'EMAIL' ? (
                  <>* Hệ thống sẽ tự động soạn bản nháp báo cáo và chuyển sang <b>trình duyệt (PC)</b> hoặc <b>ứng dụng Mail (Điện thoại)</b> của bạn.</>
                ) : reportType === 'COMMUNITY' ? (
                  <>* Nhấn nút trên để tham gia và đăng cảnh báo tại <b>Group Facebook</b> chính thức của dự án.</>
                ) : (
                  <>* <b>Lưu ý:</b> Chức năng gửi tin nhắn trực tiếp 156/5656 chỉ hoạt động trên điện thoại. Trên PC, vui lòng gọi hotline <b>0593 505 999</b>.</>
                )}
              </div>
            </div>
          )}

          {/* Liên kết hữu ích bổ sung */}
          <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a 
              href="https://nospam.vncert.vn" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all group"
            >
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase text-blue-400">Trang chủ VNCERT</span>
                <span className="text-[9px] text-slate-400">Báo cáo qua Website (Khuyên dùng)</span>
              </div>
              <svg className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </a>
            
            <div className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all group">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Địa chỉ email của VNCERT</span>
                <span className="text-[11px] font-bold text-slate-100">antispam@vncert.vn</span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={copyEmailToClipboard}
                  className={`p-2 rounded-lg transition-all ${copiedEmail ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-slate-300 hover:bg-white/20'}`}
                  title="Sao chép địa chỉ email"
                >
                  {copiedEmail ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg>
                  )}
                </button>
                <a 
                  href="mailto:antispam@vncert.vn"
                  className="p-2 bg-emerald-600/20 text-emerald-400 rounded-lg hover:bg-emerald-600/30 transition-all"
                  title="Mở ứng dụng thư"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L12 9.573l8.073-6.08c1.618-1.214 3.927-.059 3.927 1.964z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-slate-200">
        <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight mb-6">Cẩm nang Kỹ năng Phòng tránh</h3>
        <Skills />
      </div>
    </div>
  );
};

export default Analyzer;