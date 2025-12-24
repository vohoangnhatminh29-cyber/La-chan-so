
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, RiskLevel, ScamScenario, ChatMessage, ScamNews } from "../types";

const KNOWLEDGE_BASE_INSTRUCTION = `
Bạn là "Trợ lí AI LCS" (Lá Chắn Số AI) - Một mô hình ngôn ngữ lớn được huấn luyện chuyên sâu về an ninh mạng và phòng chống lừa đảo trực tuyến cho học sinh THPT tại Việt Nam.

Phong cách giao tiếp:
1.  **Chuyên nghiệp nhưng Thân thiện:** Giống như Google Gemini, hãy trả lời gãy gọn, thông minh, sử dụng emoji tinh tế để tạo cảm giác gần gũi.
2.  **Cấu trúc rõ ràng:** Sử dụng định dạng Markdown (in đậm **từ khóa**, gạch đầu dòng) để câu trả lời dễ đọc.
3.  **Tập trung vào giải pháp:** Luôn đưa ra lời khuyên hành động cụ thể (Actionable Advice).
4.  **Tuyệt đối an toàn:** Không bao giờ yêu cầu thông tin cá nhân nhạy cảm của người dùng.

Nhiệm vụ chính:
- Giải đáp thắc mắc về công nghệ, bảo mật, nhận diện tin giả.
- Phân tích tình huống nghi ngờ lừa đảo.
- Hỗ trợ tâm lý, trấn an người dùng khi họ hoảng loạn.
`;

export async function analyzeContent(
  content: string, 
  imageBase64?: string, 
  audioBase64?: string,
  audioMimeType: string = 'audio/mpeg'
): Promise<AnalysisResult> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const parts: any[] = [];
    if (content.trim()) parts.push({ text: `Nội dung văn bản: "${content}"` });
    if (imageBase64 && imageBase64.includes(',')) {
      const [header, data] = imageBase64.split(',');
      const mimeType = header.match(/:(.*?);/)?.[1] || "image/jpeg";
      parts.push({ inlineData: { mimeType, data } });
    }
    if (audioBase64) parts.push({ inlineData: { mimeType: audioMimeType, data: audioBase64 } });

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: { parts },
      config: {
        systemInstruction: KNOWLEDGE_BASE_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskLevel: { type: Type.STRING, enum: ["THẤP", "TRUNG BÌNH", "CAO"] },
            explanation: { type: Type.STRING },
            isScam: { type: Type.BOOLEAN },
            patternsFound: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["riskLevel", "explanation", "isScam", "patternsFound", "recommendations"]
        }
      }
    });
    return JSON.parse(response.text || "{}") as AnalysisResult;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return { 
      riskLevel: RiskLevel.MEDIUM, 
      explanation: "Lỗi hệ thống phân tích. Hãy cẩn trọng.", 
      isScam: false, 
      patternsFound: ["Lỗi kết nối"], 
      recommendations: ["Không cung cấp thông tin"] 
    };
  }
}

export async function fetchLatestScamNews(): Promise<ScamNews[]> {
  // Trả về danh sách tĩnh chính xác theo yêu cầu để đảm bảo đúng link và nội dung 100%
  return [
    // Báo điện tử Chính phủ
    {
      title: "Ngân hàng lớn đồng loạt nâng cảnh báo, bảo vệ khách hàng trước lừa đảo trực tuyến",
      url: "https://baochinhphu.vn/ngan-hang-lon-dong-loat-nang-canh-bao-bao-ve-khach-hang-truoc-lua-dao-truc-tuyen-10225072316132483.htm",
      source: "Báo Chính phủ",
      date: "Tin tức nổi bật",
      snippet: "Các ngân hàng đồng loạt phát đi khuyến cáo nóng về các thủ đoạn giả mạo tinh vi nhằm chiếm đoạt tài khoản khách hàng."
    },
    {
      title: "Hàng trăm kịch bản lừa đảo trong đường dây 'bẫy' đầu tư xuyên quốc gia",
      url: "https://baochinhphu.vn/hang-tram-kich-ban-lua-dao-trong-duong-day-bay-dau-tu-xuyen-quoc-gia-102250715154325871.htm",
      source: "Báo Chính phủ",
      date: "Tin tức nổi bật",
      snippet: "Phá đường dây lừa đảo đầu tư xuyên quốc gia với quy mô cực lớn, sử dụng hàng trăm kịch bản tâm lý để dụ dỗ nạn nhân."
    },
    {
      title: "Phòng chống lừa đảo giả danh shipper, Bộ KH&CN yêu cầu tăng cường bảo mật dữ liệu",
      url: "https://baochinhphu.vn/phong-chong-lua-dao-gia-danh-shipper-bo-khcn-yeu-cau-doanh-nghiep-buu-chinh-tang-cuong-bao-mat-du-lieu-10225040316240619.htm",
      source: "Báo Chính phủ",
      date: "Tin tức nổi bật",
      snippet: "Yêu cầu siết chặt bảo mật thông tin khách hàng bưu chính để ngăn chặn tình trạng giả danh shipper lừa đảo thu hộ (COD)."
    },
    {
      title: "Cảnh giác trước thủ đoạn lừa đảo chiếm đoạt tài sản dưới hình thức bói toán online",
      url: "https://baochinhphu.vn/canh-giac-truoc-thu-doan-lua-dao-chiem-doat-tai-san-duoi-hinh-thuc-boi-toan-online-102250208102910254.htm",
      source: "Báo Chính phủ",
      date: "Tin tức nổi bật",
      snippet: "Lợi dụng tâm linh và sự cả tin, các đối tượng bói toán online đang thực hiện hành vi lừa đảo chiếm đoạt tài sản."
    },
    {
      title: "Bộ Công an hướng dẫn cách nhận diện website lừa đảo",
      url: "https://baochinhphu.vn/bo-cong-an-huong-dan-cach-nhan-dien-website-lua-dao-102250124133511758.htm",
      source: "Báo Chính phủ",
      date: "Tin tức nổi bật",
      snippet: "Những dấu hiệu nhận biết quan trọng giúp người dân phân biệt website thật và website giả mạo của cơ quan chức năng/ngân hàng."
    },
    {
      title: "Trang thông tin tên cơ quan công an giúp lấy lại tiền lừa đảo đều là mạo danh",
      url: "https://baochinhphu.vn/trang-thong-tin-ten-co-quan-cong-an-giup-lay-lai-tien-lua-dao-deu-la-mao-danh-102241002142209939.htm",
      source: "Báo Chính phủ",
      date: "Tin tức nổi bật",
      snippet: "Tuyệt đối không tin vào các dịch vụ 'hỗ trợ lấy lại tiền bị lừa' trên mạng xã hội, đây là hình thức lừa đảo chồng lừa đảo."
    },
    // Báo Nhân dân
    {
      title: "Không chia sẻ hóa đơn, thông báo tiền điện lên mạng xã hội",
      url: "https://nhandan.vn/khong-chia-se-hoa-don-thong-bao-tien-dien-len-mang-xa-hoi-post913464.html",
      source: "Báo Nhân Dân",
      date: "Tin tức nổi bật",
      snippet: "Việc công khai hóa đơn tiền điện làm lộ thông tin cá nhân, tạo điều kiện cho kẻ gian mạo danh nhân viên điện lực lừa đảo."
    },
    {
      title: "Cảnh giác chiêu thức lừa đảo qua không gian mạng",
      url: "https://nhandan.vn/canh-giac-chieu-thuc-lua-dao-qua-khong-gian-mang-post910586.html",
      source: "Báo Nhân Dân",
      date: "Tin tức nổi bật",
      snippet: "Tổng hợp các chiêu thức lừa đảo phổ biến nhất hiện nay và cách phòng tránh hiệu quả cho người dân."
    },
    {
      title: "Xử phạt 7,5 triệu đồng đối tượng mạo danh tổng đài hãng taxi",
      url: "https://nhandan.vn/xu-phat-75-trieu-dong-doi-tuong-mao-danh-tong-dai-hang-taxi-post907425.html",
      source: "Báo Nhân Dân",
      date: "Tin tức nổi bật",
      snippet: "Xử lý nghiêm đối tượng tạo lập website giả mạo tổng đài taxi để lừa tiền cước phí và thông tin khách hàng."
    },
    {
      title: "Cảnh báo lừa đảo đổi ngoại tệ qua mạng xã hội",
      url: "https://nhandan.vn/canh-bao-lua-dao-doi-ngoai-te-qua-mang-xa-hoi-post906198.html",
      source: "Báo Nhân Dân",
      date: "Tin tức nổi bật",
      snippet: "Rủi ro mất trắng tiền khi thực hiện giao dịch đổi ngoại tệ bất hợp pháp qua các hội nhóm trên mạng xã hội."
    },
    {
      title: "Cảnh giác với lừa đảo, tống tiền bằng thủ đoạn mới “bắt cóc online”",
      url: "https://nhandan.vn/canh-giac-voi-lua-dao-tong-tien-bang-thu-doan-moi-bat-coc-online-post899095.html",
      source: "Báo Nhân Dân",
      date: "Tin tức nổi bật",
      snippet: "Thủ đoạn giả mạo giọng nói, hình ảnh con cái đang bị bắt cóc để tống tiền phụ huynh gây hoang mang dư luận."
    },
    {
      title: "Cảnh báo giả mạo Cổng thông tin điện tử Bộ Tài chính để lừa đảo người dân, doanh nghiệp",
      url: "https://nhandan.vn/canh-bao-gia-mao-cong-thong-tin-dien-tu-bo-tai-chinh-de-lua-dao-nguoi-dan-doanh-nghiep-post891637.html",
      source: "Báo Nhân Dân",
      date: "Tin tức nổi bật",
      snippet: "Cảnh báo các website giả mạo giao diện Bộ Tài chính nhằm lừa đảo các doanh nghiệp và cá nhân thực hiện thủ tục tài chính."
    },
    // Báo VnExpress
    {
      title: "Lạc đường, đói lả 2 ngày vì tin 'người yêu online'",
      url: "https://vnexpress.net/lac-duong-doi-la-2-ngay-vi-tin-nguoi-yeu-online-4990586.html",
      source: "VnExpress",
      date: "Tin tức nổi bật",
      snippet: "Hậu quả đau lòng của việc tin tưởng mù quáng vào các mối quan hệ ảo trên mạng, dẫn đến nguy hiểm tính mạng và tài sản."
    },
    {
      title: "Băng nhóm 'săn' phụ nữ đơn thân để lừa qua mạng",
      url: "https://vnexpress.net/bang-nhom-san-phu-nu-don-than-de-lua-qua-mang-4989924.html",
      source: "VnExpress",
      date: "Tin tức nổi bật",
      snippet: "Triệt phá băng nhóm chuyên nhắm vào phụ nữ đơn thân, sử dụng chiêu bài tình cảm để lừa đảo chiếm đoạt tài sản số lượng lớn."
    }
  ];
}

export async function chatWithSafeBuddy(history: ChatMessage[], message: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const chat = ai.chats.create({
    model: "gemini-3-pro-preview",
    config: { systemInstruction: KNOWLEDGE_BASE_INSTRUCTION },
    history: history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }))
  });
  const result = await chat.sendMessage({ message });
  return result.text || "Trợ lí AI LCS đang bận một chút, vui lòng thử lại!";
}

export async function fetchLatestScamScenario(): Promise<ScamScenario> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Tạo 1 kịch bản lừa đảo thực tế mới tại Việt Nam. Trả về JSON.",
    config: { 
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          category: { type: Type.STRING },
          description: { type: Type.STRING },
          signs: { type: Type.ARRAY, items: { type: Type.STRING } },
          prevention: { type: Type.STRING }
        },
        required: ["title", "category", "description", "signs", "prevention"]
      }
    }
  });
  const data = JSON.parse(response.text || "{}");
  return { ...data, id: `ai-${Date.now()}` };
}
