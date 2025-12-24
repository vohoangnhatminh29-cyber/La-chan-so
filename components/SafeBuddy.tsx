
import React, { useState, useRef, useEffect } from 'react';
import { chatWithSafeBuddy } from '../services/geminiService';
import { ChatMessage } from '../types';

interface SafeBuddyProps {
  onClose: () => void;
}

const SafeBuddy: React.FC<SafeBuddyProps> = ({ onClose }) => {
  // Chỉ tải lịch sử, không set tin nhắn mặc định để hiển thị màn hình Welcome Gemini-style
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('lcs_buddy_history');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Refs cho Voice Logic
  const recognitionRef = useRef<any>(null);
  const silenceTimerRef = useRef<any>(null);

  useEffect(() => {
    localStorage.setItem('lcs_buddy_history', JSON.stringify(messages));
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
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

        if (finalTranscript || interimTranscript) {
             setInput(prev => finalTranscript + interimTranscript);
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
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
        alert("Trình duyệt không hỗ trợ nhận diện giọng nói.");
        return;
      }
      setInput(''); 
      recognitionRef.current.start();
    }
  };

  const handleSend = async (textToSend: string = input) => {
    const finalInput = textToSend.trim();
    if (!finalInput || loading) return;
    
    if (isListening) stopListening();

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: finalInput }]);
    setLoading(true);
    try {
      const response = await chatWithSafeBuddy(messages, finalInput);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: 'Kết nối hơi chậm, bạn thử lại chút nhé! 🤯' }]);
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = () => {
    if (window.confirm("Bắt đầu cuộc trò chuyện mới?")) {
      setMessages([]);
      localStorage.removeItem('lcs_buddy_history');
    }
  };

  // Simple Markdown Formatter
  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => {
      // Bold handling: **text** -> <strong>text</strong>
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <div key={i} className={`mb-1.5 ${line.startsWith('- ') || line.startsWith('* ') ? 'pl-4 relative before:content-["•"] before:absolute before:left-0 before:text-blue-500' : ''}`}>
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j} className="font-bold text-slate-800">{part.slice(2, -2)}</strong>;
            }
            return <span key={j}>{part.replace(/^[-*] /, '')}</span>;
          })}
        </div>
      );
    });
  };

  const suggestions = [
    "Cách nhận biết tin nhắn lừa đảo?",
    "Kiểm tra số điện thoại lạ gọi đến",
    "Mật khẩu thế nào là mạnh?",
    "Bị lộ thông tin cá nhân phải làm sao?"
  ];

  return (
    <div className="flex flex-col w-[95vw] md:w-[450px] h-[85vh] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 font-sans relative">
      
      {/* Header Gemini Style */}
      <div className="flex items-center justify-between p-4 bg-white/90 backdrop-blur-md sticky top-0 z-20 border-b border-slate-50">
        <div className="flex items-center gap-2">
           <div className="group relative cursor-pointer" onClick={clearHistory}>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md transition-all group-hover:scale-105">
                 {/* Sparkle Icon */}
                 <svg className="w-5 h-5 animate-[spin_8s_linear_infinite]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" fill="currentColor"/>
                 </svg>
              </div>
              <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-white rounded-full"></div>
           </div>
           <div>
             <h3 className="font-bold text-slate-700 text-sm flex items-center gap-1">
               Trợ lí AI LCS
               <svg className="w-3 h-3 text-blue-500" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
             </h3>
             <p className="text-[10px] text-slate-400 font-medium">Power by Gemini 2.5</p>
           </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      {/* Chat Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 scroll-smooth bg-white">
        {messages.length === 0 ? (
          // Welcome Screen Gemini Style
          <div className="flex flex-col items-center justify-center h-full text-center space-y-8 px-4 animate-in fade-in duration-700">
            <div className="space-y-2">
              <h2 className="text-3xl font-black bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent pb-1">
                Xin chào, <br/>Mình là Trợ lí AI LCS
              </h2>
              <p className="text-slate-500 text-sm font-medium">Mình có thể giúp bạn nhận diện lừa đảo và bảo vệ an toàn trên không gian mạng.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3 w-full">
              {suggestions.map((s, i) => (
                <button 
                  key={i} 
                  onClick={() => handleSend(s)}
                  className="text-left p-3 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 transition-all text-xs font-semibold text-slate-600 active:scale-95 h-full"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}>
                {msg.role === 'model' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-sm mt-1">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" fill="currentColor"/></svg>
                  </div>
                )}
                <div className={`max-w-[85%] py-3 px-4 rounded-2xl text-[14px] leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-slate-100 text-slate-800 rounded-tr-none font-medium' 
                    : 'bg-white text-slate-700 font-normal border border-slate-100 rounded-tl-none shadow-sm'
                }`}>
                  {formatText(msg.text)}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3 animate-in fade-in">
                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-sm mt-1 animate-pulse">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" fill="currentColor"/></svg>
                  </div>
                 <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-[bounce_1s_infinite]"></div>
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-[bounce_1s_infinite_0.2s]"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-[bounce_1s_infinite_0.4s]"></div>
                 </div>
              </div>
            )}
            <div className="h-4"></div> {/* Spacer */}
          </div>
        )}
      </div>

      {/* Input Area Pill Shape */}
      <div className="p-4 bg-white/80 backdrop-blur-md absolute bottom-0 left-0 right-0 z-30">
         {isListening && (
           <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
             Đang nghe... (Tự ngắt sau 5s)
           </div>
         )}
        <div className={`flex items-center gap-2 bg-slate-100 rounded-full px-2 py-2 transition-all border ${isListening ? 'border-red-400 ring-2 ring-red-100 bg-red-50' : 'border-transparent focus-within:bg-white focus-within:border-blue-300 focus-within:shadow-lg focus-within:shadow-blue-100/50'}`}>
          <button 
            onClick={toggleListening}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'hover:bg-slate-200 text-slate-500'}`}
          >
            {isListening ? (
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-20a3 3 0 00-3 3v8a3 3 0 006 0V5a3 3 0 00-3-3z" /></svg>
            ) : (
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-20a3 3 0 00-3 3v8a3 3 0 006 0V5a3 3 0 00-3-3z" /></svg>
            )}
          </button>
          
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={isListening ? "Đang nói..." : "Nhập câu hỏi tại đây..."}
            className="flex-1 bg-transparent border-none outline-none text-sm text-slate-700 placeholder:text-slate-400"
            disabled={loading}
          />

          <button 
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${input.trim() ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700 transform hover:rotate-90' : 'bg-slate-200 text-slate-400'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          </button>
        </div>
        <p className="text-[9px] text-center text-slate-400 mt-2">Trợ lí AI có thể mắc lỗi. Hãy kiểm chứng thông tin quan trọng.</p>
      </div>
    </div>
  );
};

export default SafeBuddy;
