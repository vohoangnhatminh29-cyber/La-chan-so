
import { ScamScenario, SafetyRule, HandlingStep } from './types';

export const GOLDEN_RULES: SafetyRule[] = [
  { id: 'g1', title: 'HÃY CHẬM LẠI', content: 'Kẻ lừa đảo tạo cảm giác cấp bách. Hãy dành thời gian suy nghĩ kỹ và đặt câu hỏi để tránh bị dồn vào tình huống xấu.', icon: '⏱️' },
  { id: 'g2', title: 'KIỂM TRA TẠI CHỖ', content: 'Tra cứu số điện thoại, ngân hàng, cơ quan gọi đến qua các kênh chính thống để xác thực thông tin.', icon: '🔍' },
  { id: 'g3', title: 'DỪNG LẠI! KHÔNG GỬI', content: 'Không cá nhân/cơ quan nào yêu cầu thanh toán ngay tại chỗ qua điện thoại. Nếu thấy nghi ngờ, hãy dừng giao dịch.', icon: '✋' }
];

export const RULES_6_NO: string[] = [
  'KHÔNG cung cấp thông tin cá nhân, OTP, mật khẩu.',
  'KHÔNG kết bạn, nghe lời dụ dỗ từ người lạ mạng xã hội.',
  'KHÔNG truy cập đường dẫn, link lạ không rõ nguồn gốc.',
  'KHÔNG làm việc qua điện thoại với người tự xưng Công an/Viện kiểm sát.',
  'KHÔNG chuyển khoản trước, đặt cọc cho người lạ.',
  'KHÔNG tham lam quà tặng, "việc nhẹ lương cao" phi thực tế.'
];

export const EMERGENCY_HANDLING: HandlingStep[] = [
  {
    condition: 'Nếu bạn đã chuyển tiền cho kẻ lừa đảo',
    actions: [
      'Dừng ngay việc chuyển thêm tiền.',
      'Liên hệ ngân hàng ngay lập tức để yêu cầu đóng băng giao dịch.',
      'Sao lưu toàn bộ lịch sử trò chuyện, biên lai chuyển tiền.',
      'Trình báo Công an địa phương hoặc gửi cảnh báo tại canhbao.khonggianmang.vn.'
    ]
  },
  {
    condition: 'Nếu bị lộ thông tin đăng nhập/OTP',
    actions: [
      'Thay đổi mật khẩu toàn bộ tài khoản ngay lập tức (mật khẩu >12 ký tự).',
      'Bật xác thực 2 lớp (2FA) cho Facebook, Zalo, Ngân hàng.',
      'Kiểm tra và đăng xuất khỏi các thiết bị lạ.',
      'Quét virus cho điện thoại bằng phần mềm bảo mật.'
    ]
  }
];

export const RESEARCH_DATA = [
  { name: 'Đầu tư tài chính', value: 35, color: '#3b82f6' },
  { name: 'Mạo danh công vụ', value: 25, color: '#ef4444' },
  { name: 'Việc làm online', value: 20, color: '#10b981' },
  { name: 'Lừa thẻ cào/game', value: 15, color: '#f59e0b' },
  { name: 'Tình cảm/Quà tặng', value: 5, color: '#8b5cf6' }
];

export const SCAM_SCENARIOS: ScamScenario[] = [
  {
    id: '1',
    title: 'Combo du lịch giá rẻ',
    category: 'Mua sắm',
    description: 'Quảng cáo tour du lịch, phòng khách sạn giá rẻ để chiếm đoạt tiền đặt cọc từ 30-50%.',
    signs: ['Giá rẻ hơn 30-50%', 'Website giả mạo tên miền lạ (.cc, .xyz)', 'Yêu cầu cọc gấp'],
    prevention: 'Kiểm tra giấy phép lữ hành, ưu tiên đặt qua các App uy tín.'
  },
  {
    id: '2',
    title: 'Cuộc gọi video Deepfake',
    category: 'Công nghệ cao',
    description: 'Sử dụng AI giả khuôn mặt, giọng nói người thân để vay tiền khẩn cấp.',
    signs: ['Cuộc gọi ngắn, hình ảnh mờ', 'Khuôn mặt thiếu cảm xúc', 'Âm thanh không khớp'],
    prevention: 'Xác minh qua kênh liên lạc khác, không chuyển tiền vào tài khoản lạ.'
  },
  {
    id: '3',
    title: 'Khóa SIM vì chưa chuẩn hóa',
    category: 'Mạo danh',
    description: 'Mạo danh nhà mạng báo khóa SIM để yêu cầu cung cấp OTP hoặc thông tin cá nhân.',
    signs: ['Dọa khóa SIM trong vài giờ', 'Yêu cầu chuyển hướng cuộc gọi', 'Hỏi mã OTP'],
    prevention: 'Tự kiểm tra bằng tin nhắn TTTB gửi 1414.'
  },
  {
    id: '4',
    title: 'Giả mạo biên lai chuyển tiền',
    category: 'Tài chính',
    description: 'Dùng bill ngân hàng giả để lừa lấy hàng hoặc vay thêm tiền.',
    signs: ['Bill có phông chữ lạ', 'Hối thúc giao hàng dù tiền chưa nổi', 'Nói ngân hàng đang lỗi'],
    prevention: 'Chỉ giao hàng khi tài khoản đã thực sự nhận được tiền.'
  },
  {
    id: '5',
    title: 'Báo người thân đang cấp cứu',
    category: 'Mạo danh',
    description: 'Giả giáo viên/bác sĩ báo con em cấp cứu, yêu cầu chuyển viện phí gấp.',
    signs: ['Tạo bối cảnh cực kỳ khẩn cấp', 'Yêu cầu chuyển tiền vào tài khoản cá nhân', 'Biết rõ thông tin trường lớp'],
    prevention: 'Liên hệ trực tiếp nhà trường hoặc bệnh viện.'
  },
  {
    id: '6',
    title: 'Tuyển người mẫu nhí',
    category: 'Việc làm',
    description: 'Lừa phụ huynh nạp tiền mua hàng để con được thử thách làm người mẫu.',
    signs: ['Yêu cầu nộp tiền mua hàng hiệu', 'Hứa hoa hồng cao', 'Chỉ làm việc qua Telegram'],
    prevention: 'Không chuyển khoản đặt cọc khi ứng tuyển.'
  },
  {
    id: '7',
    title: 'Mạo danh ngân hàng/Tài chính',
    category: 'Mạo danh',
    description: 'Chào mời vay tiền lãi suất thấp để lừa phí hồ sơ.',
    signs: ['Thủ tục quá đơn giản', 'Yêu cầu đóng phí bảo hiểm khoản vay trước', 'Gửi link nhập mật khẩu'],
    prevention: 'Chỉ vay tại các tổ chức tín dụng uy tín.'
  },
  {
    id: '8',
    title: 'Cài ứng dụng độc hại',
    category: 'Công nghệ cao',
    description: 'Dẫn dụ cài app lừa đảo để chiếm đoạt danh bạ, ảnh.',
    signs: ['Vay siêu tốc không thế chấp', 'Yêu cầu quyền truy cập danh bạ/ảnh', 'Link tải app lạ ngoài Store'],
    prevention: 'Chỉ cài ứng dụng từ nguồn chính thống.'
  },
  {
    id: '9',
    title: 'Giả mạo website cơ quan',
    category: 'Mạo danh',
    description: 'Tạo trang web giống BHXH, Ngân hàng để đánh cắp thông tin.',
    signs: ['URL có ký tự lạ', 'Không có https://', 'Yêu cầu nhập OTP ngay'],
    prevention: 'Kiểm tra kỹ tên miền trang web.'
  },
  {
    id: '10',
    title: 'SMS Brandname giả',
    category: 'Công nghệ cao',
    description: 'Dùng trạm BTS giả gửi tin nhắn mạo danh ngân hàng vào luồng tin thật.',
    signs: ['Tin nhắn chứa link xác thực tài khoản', 'Link dẫn đến web giả', 'Nội dung đe dọa mất tiền'],
    prevention: 'Ngân hàng không bao giờ gửi link yêu cầu nhập mật khẩu qua SMS.'
  },
  {
    id: '11',
    title: 'Đầu tư chứng khoán, tiền ảo',
    category: 'Tài chính',
    description: 'Lôi kéo tham gia sàn ảo với lợi nhuận khổng lồ.',
    signs: ['Cam kết lợi nhuận "khủng"', 'Nhân viên khoe tài sản', 'Khó rút tiền khi số dư lớn'],
    prevention: 'Cảnh giác với lời mời "việc nhẹ lương cao".'
  },
  {
    id: '12',
    title: 'Tuyển CTV online',
    category: 'Việc làm',
    description: 'Tuyển chốt đơn hàng, lướt video nhận hoa hồng để lừa tiền cọc.',
    signs: ['Hoa hồng cực cao', 'Yêu cầu nạp tiền để nâng cấp nhiệm vụ', 'Tiền nạp tăng dần'],
    prevention: 'Không nộp tiền khi ứng tuyển công việc.'
  },
  {
    id: '13',
    title: 'Đánh cắp MXH mượn tiền',
    category: 'Tài khoản',
    description: 'Hack Facebook/Zalo rồi nhắn tin mượn tiền bạn bè.',
    signs: ['Mượn tiền khẩn cấp lý do bất ngờ', 'Tên chủ tài khoản ngân hàng lạ', 'Văn phong nhắn tin lạ'],
    prevention: 'Gọi điện xác nhận trực tiếp bằng giọng nói.'
  },
  {
    id: '14',
    title: 'Giả danh Công an, Viện kiểm sát',
    category: 'Mạo danh',
    description: 'Dọa nạn nhân liên quan vụ án để yêu cầu chuyển tiền "tạm giữ".',
    signs: ['Gọi điện hăm dọa lệnh bắt', 'Yêu cầu chuyển tiền vào tài khoản cán bộ', 'Yêu cầu giữ bí mật tuyệt đối'],
    prevention: 'Công an không bao giờ làm việc qua điện thoại.'
  },
  {
    id: '15',
    title: 'Rao bán hàng giả TMĐT',
    category: 'Mua sắm',
    description: 'Bán hàng hiệu giá rẻ nhưng giao hộp rỗng hoặc hàng giả.',
    signs: ['Giá thấp bất ngờ', 'Ít đánh giá thật', 'Không cho đồng kiểm'],
    prevention: 'Mua tại các gian hàng chính hãng (Mall).'
  },
  {
    id: '16',
    title: 'Đánh cắp thông tin CCCD',
    category: 'Thông tin cá nhân',
    description: 'Lừa chụp ảnh CCCD để vay tiền app tín dụng đen.',
    signs: ['Mời nhận quà chỉ cần ảnh CCCD', 'Ứng dụng yêu cầu quét mặt vô lý', 'Mạo danh nhân viên nhà mạng'],
    prevention: 'Không chia sẻ ảnh CCCD lên mạng xã hội.'
  },
  {
    id: '17',
    title: 'Chuyển nhầm tiền tài khoản',
    category: 'Tài chính',
    description: 'Cố ý chuyển nhầm rồi đòi trả kèm lãi suất cao.',
    signs: ['Nhận tiền lạ nội dung mập mờ', 'Người lạ gọi đòi tiền ngay', 'Dọa kiện nếu không trả lãi'],
    prevention: 'Liên hệ ngân hàng để hoàn trả chính thống.'
  },
  {
    id: '18',
    title: 'Dịch vụ lấy lại tiền bị lừa',
    category: 'Dịch vụ',
    description: 'Mạo danh luật sư cam kết lấy lại tiền để lừa thêm phí.',
    signs: ['Cam kết lấy lại 100% tiền', 'Yêu cầu đóng phí hồ sơ trước', 'Tự xưng có quan hệ với CA'],
    prevention: 'Chỉ trình báo tại cơ quan Công an.'
  },
  {
    id: '19',
    title: 'Lấy cắp Telegram OTP',
    category: 'Tài khoản',
    description: 'Lừa chụp ảnh màn hình để lấy mã đăng nhập Telegram.',
    signs: ['Yêu cầu chụp màn hình xác minh', 'Mã OTP gửi về ngay lúc đó', 'Thông báo nick bị điều tra'],
    prevention: 'Không chụp màn hình chứa mã OTP.'
  },
  {
    id: '20',
    title: 'Tin giả "Cuộc gọi mất tiền"',
    category: 'Tin giả',
    description: 'Tung tin chỉ nghe điện thoại là mất sạch tiền để câu view.',
    signs: ['Thông tin thiếu căn cứ kỹ thuật', 'Hối thúc chia sẻ để "cứu mọi người"', 'Nội dung hù dọa cực đoan'],
    prevention: 'Chỉ nghe máy không làm mất tiền trong thẻ.'
  },
  {
    id: '21',
    title: 'Dịch vụ lấy lại Facebook',
    category: 'Dịch vụ',
    description: 'Lừa nạp tiền cọc để khôi phục tài khoản rồi biến mất.',
    signs: ['Yêu cầu nạp thẻ cào cọc', 'Yêu cầu đưa mật khẩu email', 'Cam kết lấy lại cực nhanh'],
    prevention: 'Sử dụng trung tâm trợ giúp của Facebook.'
  },
  {
    id: '22',
    title: 'Lừa đảo tình cảm (Forex)',
    category: 'Tài chính',
    description: 'Làm quen qua mạng rồi dẫn dụ đầu tư sàn ảo.',
    signs: ['Hồ sơ cá nhân sang chảnh', 'Yêu đương nhanh chóng', 'Rủ đầu tư cho tương lai'],
    prevention: 'Không đầu tư theo lời người lạ qua mạng.'
  },
  {
    id: '23',
    title: 'Rải link Phishing dạo',
    category: 'Công nghệ cao',
    description: 'Gắn link lừa đảo vào bình luận bài viết hot.',
    signs: ['Tiêu đề gây tò mò shock', 'Link rút gọn lạ', 'Seeding dày đặc'],
    prevention: 'Không click vào link lạ dưới comment.'
  },
  {
    id: '24',
    title: 'Lừa đảo cho số lô đề',
    category: 'Cờ bạc',
    description: 'Cam kết cho số trúng 100% để thu phí.',
    signs: ['Quảng cáo có "người trong hội đồng"', 'Yêu cầu phí cọc nhận số', 'Chặn liên lạc khi không trúng'],
    prevention: 'Đánh lô đề là vi phạm pháp luật.'
  }
];
