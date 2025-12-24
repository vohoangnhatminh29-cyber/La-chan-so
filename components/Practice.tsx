
import React, { useState, useMemo, useEffect } from 'react';

interface RawQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

interface LevelConfig {
  id: 'paper' | 'silver' | 'gold';
  name: string;
  desc: string;
  target: number;
  icon: string;
  color: string;
  bg: string;
  border: string;
  flareColor: string;
}

const QUESTION_POOL: Record<'paper' | 'silver' | 'gold', RawQuestion[]> = {
  paper: [
    { question: "Bạn nhận được tin nhắn trúng xe SH từ đầu số lạ, yêu cầu truy cập trungthuong-sh2024.tk để làm thủ tục.", options: ["Truy cập ngay vào trang web để kiểm tra xem mã dự thưởng có trùng khớp với mình không.", "Bỏ qua và chặn số, vì tên miền đuôi lạ .tk và tin nhắn không dấu là dấu hiệu lừa đảo.", "Nhắn tin lại cho người gửi để hỏi tên công ty và địa chỉ trụ sở đến nhận trực tiếp."], correctAnswer: "Bỏ qua và chặn số, vì tên miền đuôi lạ .tk và tin nhắn không dấu là dấu hiệu lừa đảo.", explanation: "Tên miền lạ (.tk, .xyz, .club) và tin nhắn từ SIM rác là dấu hiệu lừa đảo cơ bản." },
    { question: "Mật khẩu nào sau đây được coi là an toàn nhất cho tài khoản ngân hàng/Facebook?", options: ["NguyenVanHung1990 (Kết hợp họ tên và năm sinh).", "Matkhau@123456 (Sử dụng chuỗi dài và dãy số phổ biến).", "H#7pK$9Lm!2zQ (Chuỗi ngẫu nhiên gồm chữ hoa, thường, số, ký tự đặc biệt)."], correctAnswer: "H#7pK$9Lm!2zQ (Chuỗi ngẫu nhiên gồm chữ hoa, thường, số, ký tự đặc biệt).", explanation: "Mật khẩu mạnh phải là chuỗi ngẫu nhiên, không liên quan thông tin cá nhân." },
    { question: "Một người tự xưng là nhân viên ngân hàng gọi điện yêu cầu bạn đọc mã OTP để \"khắc phục lỗi bảo mật\".", options: ["Đọc mã OTP ngay để nhân viên kịp thời xử lý lỗi.", "Tuyệt đối không cung cấp. Ngân hàng không bao giờ yêu cầu OTP qua điện thoại.", "Yêu cầu nhân viên đọc đúng số CMND/CCCD của mình rồi mới cung cấp mã OTP."], correctAnswer: "Tuyệt đối không cung cấp. Ngân hàng không bao giờ yêu cầu OTP qua điện thoại.", explanation: "Mã OTP là chìa khóa tối mật, nhân viên thật không bao giờ được phép hỏi mã này." },
    { question: "Khi đăng nhập website ngân hàng, dấu hiệu nào trên thanh địa chỉ giúp nhận biết trang an toàn?", options: ["Giao diện trang web có màu sắc, logo giống hệt ứng dụng trên điện thoại.", "Địa chỉ bắt đầu bằng https://, đúng tên miền ngân hàng và có biểu tượng ổ khóa.", "Trang web tải rất nhanh, không bị lỗi phông chữ và có hiện thông báo khuyến mãi."], correctAnswer: "Địa chỉ bắt đầu bằng https://, đúng tên miền ngân hàng và có biểu tượng ổ khóa.", explanation: "https:// và ổ khóa xác nhận kết nối được mã hóa an toàn." },
    { question: "Bạn thấy tin tuyển dụng \"Việc nhẹ lương cao\", chốt đơn ảo trên Shopee nhận hoa hồng 20% trong ngày.", options: ["Thử tham gia với số vốn nhỏ (vài trăm nghìn) để kiếm tiền cafe.", "Cảnh giác, đây là chiêu trò lừa đảo \"nạp tiền làm nhiệm vụ\".", "Rủ bạn bè cùng tham gia để tạo thành nhóm hỗ trợ nhau chốt đơn."], correctAnswer: "Cảnh giác, đây là chiêu trò lừa đảo \"nạp tiền làm nhiệm vụ\".", explanation: "Mô hình \"việc nhẹ lương cao\" yêu cầu ứng vốn trước luôn là lừa đảo." },
    { question: "Bạn nhận được email từ hotro-facebook@gmail.com cảnh báo tài khoản bị khóa, kèm link kháng nghị.", options: ["Bấm vào link và đăng nhập ngay để xác minh danh tính.", "Kiểm tra địa chỉ người gửi, email chính thức phải có đuôi @facebook.com hoặc @meta.com.", "Chuyển tiếp email này cho bạn bè để hỏi xem họ có nhận được không."], correctAnswer: "Kiểm tra địa chỉ người gửi, email chính thức phải có đuôi @facebook.com hoặc @meta.com.", explanation: "Email từ các dịch vụ lớn không bao giờ dùng đuôi miễn phí như @gmail.com." },
    { question: "Khi sử dụng Wifi công cộng (quán cafe, sân bay), hành động nào sau đây là nguy hiểm nhất?", options: ["Xem video giải trí trên YouTube, TikTok hoặc đọc báo mạng.", "Đăng nhập ứng dụng ngân hàng và thực hiện giao dịch chuyển tiền.", "Tra cứu bản đồ Google Maps hoặc tìm kiếm thông tin du lịch."], correctAnswer: "Đăng nhập ứng dụng ngân hàng và thực hiện giao dịch chuyển tiền.", explanation: "Hacker có thể nghe lén Wifi công cộng để lấy cắp thông tin tài chính." },
    { question: "Bạn nhận được thông báo trúng thưởng nhưng yêu cầu chuyển trước 500k tiền \"phí hồ sơ\".", options: ["Chuyển tiền ngay vì 500k là quá nhỏ so với giải thưởng lớn.", "Không chuyển. Nguyên tắc là nhận thưởng không bao giờ phải nộp tiền phí trước.", "Thương lượng với họ để trừ phí hồ sơ vào giá trị giải thưởng."], correctAnswer: "Không chuyển. Nguyên tắc là nhận thưởng không bao giờ phải nộp tiền phí trước.", explanation: "Yêu cầu nộp phí trước để nhận quà là dấu hiệu lừa đảo 100%." },
    { question: "Ứng dụng chỉnh sửa ảnh miễn phí yêu cầu quyền truy cập \"Danh bạ\" và \"Tin nhắn\".", options: ["Đồng ý cấp quyền để ứng dụng hoạt động ổn định nhất.", "Từ chối hoặc gỡ bỏ. App chỉnh ảnh không cần danh bạ.", "Cấp quyền nhưng sau khi chỉnh ảnh xong thì tắt quyền đi ngay."], correctAnswer: "Từ chối hoặc gỡ bỏ. App chỉnh ảnh không cần danh bạ.", explanation: "Cảnh giác với các app đòi quyền truy cập vô lý không liên quan chức năng chính." },
    { question: "Số CVV/CVC (3 số cuối mặt sau thẻ tín dụng) dùng để làm gì?", options: ["Để nhân viên ngân hàng kiểm tra thẻ khi bạn gặp sự cố.", "Dùng để thanh toán online. Nếu lộ số này, kẻ gian có thể tiêu tiền của bạn.", "Chỉ là mã số lô sản xuất của thẻ để bảo hành."], correctAnswer: "Dùng để thanh toán online. Nếu lộ số này, kẻ gian có thể tiêu tiền của bạn.", explanation: "CVV là mã bảo mật thanh toán, tuyệt đối giữ bí mật." },
    { question: "Bạn thấy đường link tiêu đề giật gân \"Lộ clip nóng của...\" kèm hình ảnh làm mờ trên Facebook.", options: ["Click vào xem ngay vì tò mò.", "Không click. Đây thường là link chứa mã độc đánh cắp mật khẩu.", "Chia sẻ về tường (chế độ Chỉ mình tôi) để lưu lại xem sau."], correctAnswer: "Không click. Đây thường là link chứa mã độc đánh cắp mật khẩu.", explanation: "Tin giật gân là mồi nhử phổ biến để dẫn dụ người dùng vào web độc hại." },
    { question: "Khi muốn tải ứng dụng ngân hàng về điện thoại Android, bạn nên tải ở đâu?", options: ["Tìm kiếm file .apk trên Google để tải bản nhẹ nhất.", "Chỉ tải từ cửa hàng ứng dụng chính thức Google Play Store.", "Nhờ nhân viên cửa hàng điện thoại cài hộ qua Bluetooth."], correctAnswer: "Chỉ tải từ cửa hàng ứng dụng chính thức Google Play Store.", explanation: "Tải ứng dụng từ nguồn ngoài (file apk trôi nổi) có nguy cơ cao bị cài mã độc." },
    { question: "Đang lướt web, màn hình hiện thông báo \"Máy bạn đã nhiễm 13 virus! Bấm vào đây để diệt ngay\".", options: ["Bấm vào nút \"Diệt ngay\" và làm theo hướng dẫn.", "Tắt tab trình duyệt đó đi. Đây là quảng cáo hù dọa dụ cài mã độc.", "Gọi hotline hiện trên màn hình cảnh báo để nhờ hỗ trợ."], correctAnswer: "Tắt tab trình duyệt đó đi. Đây là quảng cáo hù dọa dụ cài mã độc.", explanation: "Trình duyệt web không thể quét virus hệ thống, các thông báo này là giả." },
    { question: "Bạn nhận được cuộc gọi nháy máy (1 chuông rồi tắt) từ đầu số nước ngoài (+224, +231...).", options: ["Gọi lại ngay xem ai gọi, nhỡ là người thân.", "Không gọi lại. Đây là bẫy cước phí viễn thông cao.", "Nhắn tin hỏi \"Ai đấy, có việc gì không?\"."], correctAnswer: "Không gọi lại. Đây là bẫy cước phí viễn thông cao.", explanation: "Gọi lại vào các đầu số vệ tinh lạ sẽ bị trừ cước phí rất nặng." },
    { question: "Tính năng xác thực 2 bước (2FA) có tác dụng gì quan trọng nhất?", options: ["Làm chậm quá trình đăng nhập, gây phiền phức.", "Tăng cường bảo mật. Dù lộ mật khẩu kẻ gian vẫn không vào được.", "Giúp bạn lấy lại mật khẩu nhanh hơn khi lỡ quên."], correctAnswer: "Tăng cường bảo mật. Dù lộ mật khẩu kẻ gian vẫn không vào được.", explanation: "2FA là lớp lá chắn quan trọng nhất bảo vệ tài khoản khi mật khẩu bị lộ." },
    { question: "Bạn bè gửi link nhờ \"Bình chọn thí sinh nhí\" yêu cầu đăng nhập Facebook để vote.", options: ["Đăng nhập ngay để ủng hộ người quen.", "Không đăng nhập. Đây là hình thức Phishing giả mạo trang đăng nhập.", "Nhập mật khẩu sai xem trang web có phát hiện ra không."], correctAnswer: "Không đăng nhập. Đây là hình thức Phishing giả mạo trang đăng nhập.", explanation: "Tuyệt đối không nhập mật khẩu mạng xã hội vào bất kỳ trang web lạ nào." },
    { question: "Tại sao không nên dùng chung một mật khẩu cho Facebook, Email và Ngân hàng?", options: ["Vì sẽ khó nhớ nếu mật khẩu quá dài.", "Vì nếu một tài khoản lộ, hacker sẽ chiếm toàn bộ tài khoản còn lại.", "Vì các ứng dụng yêu cầu định dạng mật khẩu khác nhau."], correctAnswer: "Vì nếu một tài khoản lộ, hacker sẽ chiếm toàn bộ tài khoản còn lại.", explanation: "Nguyên tắc 'không bỏ trứng một giỏ' để hạn chế rủi ro domino." },
    { question: "Khi không dùng máy tính ở công ty hoặc nơi công cộng, bạn nên làm gì?", options: ["Chỉ cần tắt màn hình là đủ tiết kiệm điện và an toàn.", "Khóa màn hình (Windows + L) hoặc Đăng xuất.", "Để nguyên màn hình sáng để quay lại làm việc cho nhanh."], correctAnswer: "Khóa màn hình (Windows + L) hoặc Đăng xuất.", explanation: "Khóa màn hình là thói quen bảo mật cơ bản để bảo vệ dữ liệu cá nhân." },
    { question: "Bạn nhận được tin nhắn vay tiền từ Facebook người thân với giọng điệu rất gấp gáp.", options: ["Chuyển tiền ngay vì sợ người thân lỡ việc quan trọng.", "Gọi điện thoại để xác nhận chính chủ trước khi chuyển.", "Hỏi số tài khoản, nếu trùng tên người thân thì chuyển luôn."], correctAnswer: "Gọi điện thoại để xác nhận chính chủ trước khi chuyển.", explanation: "Tài khoản người thân có thể bị hack. Luôn xác minh bằng kênh khác." },
    { question: "Mã QR thanh toán tại cửa hàng có thể bị làm giả không?", options: ["Không, mã QR là duy nhất không thể làm giả.", "Có. Kẻ gian có thể dán đè mã QR cá nhân lên mã của cửa hàng.", "Có, nhưng chỉ những hacker trình độ cao mới làm được."], correctAnswer: "Có. Kẻ gian có thể dán đè mã QR cá nhân lên mã của cửa hàng.", explanation: "Thủ đoạn dán đè QR rất phổ biến. Cần kiểm tra tên chủ tài khoản sau khi quét." }
  ],
  silver: [
    { question: "Bạn nhận được SMS từ tên thương hiệu ngân hàng (Brandname) báo trừ tiền kèm link lạ.", options: ["Bấm link ngay vì nó nằm chung luồng tin nhắn thật.", "Không bấm. Hacker dùng trạm phát sóng giả (Fake BTS) để mạo danh.", "Soạn tin nhắn trả lời lại đầu số đó để hỏi nguyên nhân."], correctAnswer: "Không bấm. Hacker dùng trạm phát sóng giả (Fake BTS) để mạo danh.", explanation: "Trạm BTS giả có thể mạo danh Brandname. Phải gọi hotline kiểm tra." },
    { question: "Video call từ người thân hỏi mượn tiền: Hình ảnh mờ, cuộc gọi ngắn (<10s), giọng hơi lạ.", options: ["Chuyển tiền ngay vì đã nhìn thấy mặt đúng là người thân.", "Tắt máy và gọi lại bằng cuộc gọi thoại thông thường để kiểm chứng.", "Chụp màn hình cuộc gọi và gửi cho người khác hỏi ý kiến."], correctAnswer: "Tắt máy và gọi lại bằng cuộc gọi thoại thông thường để kiểm chứng.", explanation: "Đây là dấu hiệu Deepfake. Gọi lại bằng mạng viễn thông là cách xác minh tốt nhất." },
    { question: "Đối tác gửi email yêu cầu thay đổi số tài khoản nhận thanh toán vào phút chót.", options: ["Chuyển tiền vào số mới ngay để kịp tiến độ.", "Gọi điện thoại trực tiếp cho đối tác để xác nhận việc thay đổi.", "Trả lời email để hỏi lại lý do và yêu cầu văn bản đóng dấu."], correctAnswer: "Gọi điện thoại trực tiếp cho đối tác để xác nhận việc thay đổi.", explanation: "Email có thể bị hack hoặc giả mạo. Cần xác minh qua kênh thoại." },
    { question: "Cuộc gọi từ \"Cục Viễn thông\" đe dọa khóa SIM sau 2 giờ nếu không chuẩn hóa thông tin.", options: ["Đọc thông tin cá nhân (Số CMND) cho họ để họ hỗ trợ.", "Tự kiểm tra qua cú pháp (TTTB gửi 1414) hoặc ra điểm giao dịch.", "Tranh cãi với nhân viên đó và yêu cầu đọc văn bản quy định."], correctAnswer: "Tự kiểm tra qua cú pháp (TTTB gửi 1414) hoặc ra điểm giao dịch.", explanation: "Nhà mạng không gọi điện đe dọa khóa SIM. Hãy chủ động kiểm tra." },
    { question: "App vay tiền online quảng cáo \"không thế chấp\" nhưng đòi quyền truy cập Danh bạ & Ảnh.", options: ["Đồng ý cấp quyền để hồ sơ được duyệt nhanh.", "Không vay. Họ sẽ dùng dữ liệu để khủng bố khi chậm trả nợ.", "Cấp quyền nhưng sử dụng danh bạ giả để đánh lừa."], correctAnswer: "Không vay. Họ sẽ dùng dữ liệu để khủng bố khi chậm trả nợ.", explanation: "Tín dụng đen dùng dữ liệu cá nhân làm công cụ uy hiếp con nợ." },
    { question: "Dịch vụ \"lấy lại tài khoản/tiền bị lừa\" yêu cầu cọc trước phí hồ sơ.", options: ["Chuyển khoản cọc ngay vì số tiền không quá lớn.", "Không chuyển. Đa số dịch vụ yêu cầu cọc trước là lừa đảo.", "Yêu cầu họ cho xem ảnh CCCD rồi mới chuyển tiền cọc."], correctAnswer: "Không chuyển. Đa số dịch vụ yêu cầu cọc trước là lừa đảo.", explanation: "Đây thường là hình thức lừa đảo chồng lừa đảo." },
    { question: "Bạn nhận được tiền chuyển nhầm, sau đó người lạ gọi xin lại và gửi kèm link \"hoàn tiền\".", options: ["Bấm link và làm theo hướng dẫn để trả lại tiền nhanh.", "Ra ngân hàng yêu cầu hỗ trợ chuyển trả về đúng tài khoản gốc.", "Rút tiền mặt ra giữ để đảm bảo an toàn."], correctAnswer: "Ra ngân hàng yêu cầu hỗ trợ chuyển trả về đúng tài khoản gốc.", explanation: "Link hoàn tiền là bẫy Phishing. Hãy để ngân hàng xử lý đúng quy trình." },
    { question: "Kẻ lừa đảo lập Facebook giả mạo bạn (Clone) rồi nhắn tin lừa tiền bạn bè. Bạn làm gì?", options: ["Nhắn tin chửi bới kẻ lừa đảo.", "Đăng bài đính chính công khai và báo cáo tài khoản giả.", "Xóa tài khoản Facebook của mình tạm thời."], correctAnswer: "Đăng bài đính chính công khai và báo cáo tài khoản giả.", explanation: "Cần cảnh báo cộng đồng và báo cáo vi phạm để Facebook xử lý." },
    { question: "Tuyển dụng \"Xem video TikTok kiếm tiền\". Nhiệm vụ 1 trả tiền thật. Nhiệm vụ 2 bắt nạp tiền.", options: ["Nạp tiền nâng cấp để hưởng hoa hồng cao hơn.", "Dừng lại ngay. Đây là bẫy \"thả con tép bắt con tôm\".", "Nạp một số tiền nhỏ thử nghiệm xem có rút được không."], correctAnswer: "Dừng lại ngay. Đây là bẫy \"thả con tép bắt con tôm\".", explanation: "Lừa đảo thường trả thưởng nhỏ ban đầu để tạo lòng tin ảo." },
    { question: "Người lạ gọi điện xin mã OTP của Ví điện tử để \"xác nhận tiền thưởng\".", options: ["Đọc mã OTP cho họ vì họ bảo đó là mã nhận tiền.", "Tuyệt đối không đọc. OTP dùng để chuyển tiền đi, không phải để nhận.", "Đọc sai vài số cuối xem họ có phát hiện ra không."], correctAnswer: "Tuyệt đối không đọc. OTP dùng để chuyển tiền đi, không phải để nhận.", explanation: "OTP là chìa khóa mở két sắt của bạn, tuyệt đối không chia sẻ." },
    { question: "Nhận cuộc gọi báo \"Con đang cấp cứu, cần chuyển tiền phẫu thuật gấp\".", options: ["Chuyển tiền ngay lập tức vì cứu người là trên hết.", "Bình tĩnh gọi cho giáo viên hoặc hotline bệnh viện xác minh.", "Xin số tài khoản cá nhân của bác sĩ chuyển cho nhanh."], correctAnswer: "Bình tĩnh gọi cho giáo viên hoặc hotline bệnh viện xác minh.", explanation: "Cần xác minh thông tin từ nguồn chính thống trong tình huống khẩn cấp giả." },
    { question: "Tham gia nhóm đầu tư Zalo có \"Thầy đọc lệnh\" cam kết bao lời 100%, bảo hiểm vốn.", options: ["Đầu tư theo thầy vì thấy nhiều người khoe lãi.", "Rời nhóm ngay. Đây là chiêu trò lùa gà, chim mồi khoe lãi.", "Đầu tư thử số vốn nhỏ kiểm chứng."], correctAnswer: "Rời nhóm ngay. Đây là chiêu trò lùa gà, chim mồi khoe lãi.", explanation: "Không kênh đầu tư nào cam kết lãi 100% không rủi ro." },
    { question: "Bạn quen bạn trai ngoại quốc qua mạng, họ gửi quà giá trị lớn bị kẹt hải quan, cần đóng phí.", options: ["Chuyển tiền đóng phí vào tài khoản cá nhân để nhận quà.", "Cảnh giác Love Scam. Không chuyển tiền vào tài khoản cá nhân lạ.", "Hỏi họ xem trong kiện hàng có tiền mặt để trừ phí không."], correctAnswer: "Cảnh giác Love Scam. Không chuyển tiền vào tài khoản cá nhân lạ.", explanation: "Thủ đoạn lừa đảo tình cảm kinh điển với kịch bản quà tặng kẹt hải quan." },
    { question: "Nhận được cuộc gọi báo \"Phạt nguội giao thông\", yêu cầu kê khai tài sản chứng minh.", options: ["Làm theo vì sợ bị bắt giam hoặc phong tỏa tài khoản.", "Cảnh sát không yêu cầu kê khai tài sản qua điện thoại.", "Xin số tài khoản để nộp phạt luôn."], correctAnswer: "Cảnh sát không yêu cầu kê khai tài sản qua điện thoại.", explanation: "Cơ quan công an làm việc trực tiếp tại trụ sở, không qua điện thoại." },
    { question: "Có người hỏi thuê/mua lại tài khoản ngân hàng của bạn với giá 2-3 triệu đồng.", options: ["Bán ngay để kiếm thêm thu nhập vì mình không dùng.", "Không bán. Bạn sẽ trở thành đồng phạm khi tài khoản nhận tiền bẩn.", "Cho thuê nhưng giữ lại quyền kiểm soát OTP."], correctAnswer: "Không bán. Bạn sẽ trở thành đồng phạm khi tài khoản nhận tiền bẩn.", explanation: "Chủ tài khoản phải chịu trách nhiệm pháp lý cho mọi giao dịch phát sinh." },
    { question: "Thấy quảng cáo \"Combo du lịch giá rẻ 5 sao\" giảm 70% trên Facebook.", options: ["Chuyển cọc ngay kẻo hết vé.", "Kiểm tra mã số thuế, website, ưu tiên sàn uy tín.", "Rủ cả gia đình cùng đặt vé số lượng lớn."], correctAnswer: "Kiểm tra mã số thuế, website, ưu tiên sàn uy tín.", explanation: "Combo rẻ bất thường thường là bẫy chiếm đoạt tiền đặt cọc." },
    { question: "Nhận tin nhắn \"Tra cứu tiền điện\" từ số lạ, kèm link nhập mật khẩu ngân hàng.", options: ["Nhập thông tin để thanh toán cho tiện.", "Không nhập. Chỉ thanh toán qua App EVN hoặc App ngân hàng.", "Kiểm tra xem số tiền có khớp hóa đơn giấy không."], correctAnswer: "Không nhập. Chỉ thanh toán qua App EVN hoặc App ngân hàng.", explanation: "Giả mạo tin nhắn điện lực là hình thức Phishing phổ biến." },
    { question: "Công ty lớn tuyển dụng yêu cầu phỏng vấn và nộp hồ sơ (CCCD, ảnh) qua Telegram.", options: ["Gửi hồ sơ ngay để được phỏng vấn sớm.", "Cảnh giác. Công ty lớn dùng email, không thu thập qua Telegram.", "Xin họ phỏng vấn qua Zalo cho thuận tiện."], correctAnswer: "Cảnh giác. Công ty lớn dùng email, không thu thập qua Telegram.", explanation: "Mục đích là thu thập dữ liệu định danh (KYC) để trục lợi." },
    { question: "Người lạ bảo máy tính bạn bị lỗi, yêu cầu cài UltraViewer hỗ trợ từ xa.", options: ["Cài để được sửa máy miễn phí.", "Không cài. Họ sẽ chiếm quyền điều khiển đánh cắp dữ liệu.", "Cài nhưng ngồi canh màn hình xem họ làm gì."], correctAnswer: "Không cài. Họ sẽ chiếm quyền điều khiển đánh cắp dữ liệu.", explanation: "Quyền điều khiển từ xa cho phép hacker thâm nhập sâu vào hệ thống." },
    { question: "Nhận được tin nhắn từ người thân qua mạng xã hội nhờ nạp thẻ điện thoại gấp.", options: ["Mua thẻ nạp ngay giúp đỡ người thân.", "Gọi điện xác nhận giọng nói trước khi chuyển.", "Nhắn tin hỏi dùng nhà mạng nào để mua."], correctAnswer: "Gọi điện xác nhận giọng nói trước khi chuyển.", explanation: "Tài khoản có thể bị chiếm quyền. Luôn xác minh bằng giọng nói." }
  ],
  gold: [
    { question: "Video call Deepfake hiện nay thường có nhược điểm kỹ thuật gì dễ nhận biết?", options: ["Hình ảnh quá sắc nét, giọng nói tự nhiên.", "Cử động môi không khớp, lỗi hình ảnh khi quay nghiêng.", "Người gọi luôn đeo khẩu trang kín mít."], correctAnswer: "Cử động môi không khớp, lỗi hình ảnh khi quay nghiêng.", explanation: "AI hiện tại vẫn gặp khó khăn khi xử lý góc nhìn nghiêng hoặc vật che khuất." },
    { question: "App giả mạo yêu cầu quyền \"Trợ năng\" (Accessibility) nhằm mục đích gì nguy hiểm nhất?", options: ["Để hỗ trợ người khiếm thị sử dụng dễ dàng.", "Để tự động thao tác màn hình, đọc OTP và tự chuyển tiền.", "Để quét khuôn mặt nhanh hơn."], correctAnswer: "Để tự động thao tác màn hình, đọc OTP và tự chuyển tiền.", explanation: "Quyền Trợ năng cho phép mã độc kiểm soát hoàn toàn giao diện điện thoại." },
    { question: "Kẻ gian dụ bạn bật \"Chia sẻ màn hình\" (Screen Sharing) qua Zalo để hướng dẫn.", options: ["Bật chia sẻ để họ hướng dẫn thao tác chính xác.", "Tuyệt đối không. Họ sẽ thấy mật khẩu và OTP khi bạn nhập.", "Bật chia sẻ nhưng lấy tay che camera trước."], correctAnswer: "Tuyệt đối không. Họ sẽ thấy mật khẩu và OTP khi bạn nhập.", explanation: "Mọi thứ hiển thị trên màn hình của bạn, hacker đều nhìn thấy." },
    { question: "Kỹ thuật Email Spoofing là gì?", options: ["Hacker chiếm quyền truy cập hộp thư email.", "Giả mạo địa chỉ người gửi trông như từ nguồn uy tín.", "Gửi hàng loạt email rác quảng cáo."], correctAnswer: "Giả mạo địa chỉ người gửi trông như từ nguồn uy tín.", explanation: "Spoofing làm giả Header khiến email trông như chính thống." },
    { question: "Thủ đoạn \"Pig Butchering\" (Mổ lợn) vận hành theo quy trình nào?", options: ["Lừa lấy tiền ngay lần đầu giao dịch.", "Nuôi dưỡng lòng tin, cho rút lãi nhỏ, dụ nạp lớn rồi chiếm đoạt.", "Dụ nạn nhân mua nông sản giá rẻ."], correctAnswer: "Nuôi dưỡng lòng tin, cho rút lãi nhỏ, dụ nạp lớn rồi chiếm đoạt.", explanation: "Xây dựng lòng tin (vỗ béo) là bước then chốt trước khi lừa số tiền lớn." },
    { question: "Điện thoại mất sóng SOS bất thường dù vùng phủ sóng tốt. Nguy cơ là gì?", options: ["Hỏng phần cứng hoặc lỗi khe SIM.", "Tấn công SIM Swap để chiếm quyền nhận OTP.", "Nhà mạng đang bảo trì định kỳ."], correctAnswer: "Tấn công SIM Swap để chiếm quyền nhận OTP.", explanation: "Hacker đã chuyển số thuê báu của bạn sang SIM chúng để vượt qua 2FA." },
    { question: "Tấn công \"Juice Jacking\" xảy ra trong tình huống nào?", options: ["Sử dụng Wifi công cộng không mật khẩu.", "Cắm sạc vào cổng USB công cộng bị cài chip độc.", "Uống nước ép tại cửa hàng lạ."], correctAnswer: "Cắm sạc vào cổng USB công cộng bị cài chip độc.", explanation: "Cổng USB truyền cả điện và dữ liệu, có thể bị lợi dụng cài mã độc." },
    { question: "Máy tính bị Ransomware mã hóa dữ liệu. Hành động đúng nhất là gì?", options: ["Trả tiền chuộc bằng Bitcoin ngay.", "Ngắt mạng, không trả tiền, khôi phục từ bản sao lưu.", "Cài lại Windows để lấy lại dữ liệu."], correctAnswer: "Ngắt mạng, không trả tiền, khôi phục từ bản sao lưu.", explanation: "Trả tiền không đảm bảo nhận lại dữ liệu, Backup là cách duy nhất." },
    { question: "Mã độc nhúng trong file Word/Excel thường lợi dụng tính năng nào?", options: ["Kiểm tra chính tả tự động.", "Tính năng Macro (Enable Content).", "Xem trước khi in văn bản."], correctAnswer: "Tính năng Macro (Enable Content).", explanation: "Macro là script tự động, hacker dùng nó để xâm nhập hệ thống." },
    { question: "Mã độc \"Clipboard Hijacking\" nguy hiểm thế nào khi giao dịch tiền ảo?", options: ["Tự động bán hết coin trong ví.", "Thay đổi địa chỉ ví người nhận trong bộ nhớ tạm khi bạn Copy-Paste.", "Làm máy nóng và treo bất thường."], correctAnswer: "Thay đổi địa chỉ ví người nhận trong bộ nhớ tạm khi bạn Copy-Paste.", explanation: "Luôn kiểm tra địa chỉ ví sau khi Paste vì có thể đã bị thay đổi." },
    { question: " \"Quishing\" là thuật ngữ chỉ hình thức lừa đảo nào?", options: ["Lừa đảo qua tin nhắn SMS.", "Lừa đảo qua mã QR chứa link độc hại.", "Lừa đảo qua cuộc gọi thoại."], correctAnswer: "Lừa đảo qua mã QR chứa link độc hại.", explanation: "Mắt thường không đọc được link ẩn sau mã QR, rất dễ dính bẫy Phishing." },
    { question: "Tấn công Man-in-the-Middle (MitM) thường xảy ra ở môi trường nào?", options: ["Mạng dây nội bộ tại nhà.", "Wifi công cộng không bảo mật hoặc website không HTTPS.", "Mạng 4G/5G của nhà mạng."], correctAnswer: "Wifi công cộng không bảo mật hoặc website không HTTPS.", explanation: "Hacker chặn bắt dữ liệu truyền đi giữa thiết bị và máy chủ." },
    { question: "CEO Fraud nhắm vào đối tượng nhân viên nào trong doanh nghiệp?", options: ["Bảo vệ hoặc lễ tân.", "Kế toán hoặc nhân viên có quyền chuyển tiền.", "Sinh viên thực tập."], correctAnswer: "Kế toán hoặc nhân viên có quyền chuyển tiền.", explanation: "Giả mạo chỉ đạo khẩn cấp từ lãnh đạo để yêu cầu chuyển khoản." },
    { question: "Keylogger là loại phần mềm gián điệp có chức năng gì?", options: ["Quay phim màn hình làm việc.", "Ghi lại mọi phím bấm (mật khẩu, nội dung chat).", "Làm máy tính hiện nhiều quảng cáo."], correctAnswer: "Ghi lại mọi phím bấm (mật khẩu, nội dung chat).", explanation: "Mọi thông tin nhập từ bàn phím đều bị gửi về cho hacker." },
    { question: "Tại sao Ví lạnh (Cold Wallet) an toàn hơn Ví nóng?", options: ["Thiết kế đẹp và đắt tiền hơn.", "Cách ly hoàn toàn Internet, miễn nhiễm mã độc từ xa.", "Giúp giao dịch coin nhanh hơn."], correctAnswer: "Cách ly hoàn toàn Internet, miễn nhiễm mã độc từ xa.", explanation: "Offline (Air-gapped) là lớp bảo vệ tuyệt đối trước hacker mạng." },
    { question: "Kẻ gian chiếm đoạt Telegram bằng cách dụ nạn nhân làm gì?", options: ["Dùng phần mềm đoán mật khẩu.", "Chụp ảnh màn hình đoạn chat (chứa mã đăng nhập) gửi cho chúng.", "Tấn công máy chủ Telegram."], correctAnswer: "Chụp ảnh màn hình đoạn chat (chứa mã đăng nhập) gửi cho chúng.", explanation: "Kịch bản 'Chụp màn hình báo lỗi' là để nhìn trộm mã OTP của bạn." },
    { question: " \"Browser-in-the-Browser\" là kỹ thuật tấn công thế nào?", options: ["Tạo cửa sổ đăng nhập giả nhìn y hệt cửa sổ thật của Google.", "Làm trình duyệt bị treo không thể tắt.", "Tự động cài đặt Extension độc hại."], correctAnswer: "Tạo cửa sổ đăng nhập giả nhìn y hệt cửa sổ thật của Google.", explanation: "Một Popup giả được vẽ bằng HTML để lừa lấy thông tin đăng nhập." },
    { question: "Cookie Stealing (Đánh cắp Cookie) cho phép hacker làm gì?", options: ["Xem lịch sử duyệt web.", "Chiếm phiên đăng nhập mà không cần mật khẩu hay OTP.", "Xóa dữ liệu máy tính."], correctAnswer: "Chiếm phiên đăng nhập mà không cần mật khẩu hay OTP.", explanation: "Chiếm Session Cookie đồng nghĩa với việc mạo danh bạn hoàn toàn." },
    { question: "Trạm thu phát sóng giả (Stingray) được dùng để làm gì?", options: ["Tăng cường sóng điện thoại khu dân cư.", "Chặn bắt tin nhắn và phát tán tin Brandname lừa đảo.", "Nghe lén Wifi nhà riêng."], correctAnswer: "Chặn bắt tin nhắn và phát tán tin Brandname lừa đảo.", explanation: "Tin nhắn giả nằm chung luồng thật thường xuất phát từ trạm này." },
    { question: "Quyền \"Set Approval for All\" trong giao dịch Crypto nguy hiểm ra sao?", options: ["Giúp giao dịch nhanh chóng hơn.", "Cho phép hacker rút sạch tài sản trong ví bất cứ lúc nào.", "Giúp tiết kiệm phí Gas giao dịch."], correctAnswer: "Cho phép hacker rút sạch tài sản trong ví bất cứ lúc nào.", explanation: "Đây là lệnh cấp quyền tối cao, kẻ gian dùng để vét sạch ví nạn nhân." }
  ]
};

const LEVELS: LevelConfig[] = [
  { id: 'paper', name: 'Khiên Giấy', desc: 'Kiến thức vệ sinh an toàn số cơ bản', target: 8, icon: '📄', color: 'slate', bg: 'bg-slate-50', border: 'border-slate-200', flareColor: 'bg-slate-400' },
  { id: 'silver', name: 'Khiên Bạc', desc: 'Xử lý tình huống lừa đảo tinh vi', target: 10, icon: '🥈', color: 'blue', bg: 'bg-blue-50', border: 'border-blue-200', flareColor: 'bg-blue-400' },
  { id: 'gold', name: 'Khiên Vàng', desc: 'Đối phó công nghệ cao & tâm lý chiến', target: 10, icon: '🥇', color: 'amber', bg: 'bg-amber-50', border: 'border-amber-200', flareColor: 'bg-amber-400' }
];

const SOUND_URLS = {
  victory: 'https://cdn.pixabay.com/audio/2021/08/04/audio_bb4a4f16df.mp3', // Victory Fanfare
  fail: 'https://cdn.pixabay.com/audio/2021/08/09/audio_8ed54e56b4.mp3', // Failure/Defeat
  tick: 'https://cdn.pixabay.com/audio/2021/08/04/audio_06d3910fde.mp3', // Tick (Correct)
  wrong: 'https://cdn.pixabay.com/audio/2022/03/24/audio_7392a3589c.mp3' // Wrong (Buzzer)
};

const Practice: React.FC = () => {
  const [level, setLevel] = useState<LevelConfig | null>(null);
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // Khởi tạo danh sách 10 câu hỏi ngẫu nhiên từ kho dữ liệu khi chọn level
  const questions = useMemo(() => {
    if (!level) return [];
    const pool = QUESTION_POOL[level.id];
    const selected = [...pool].sort(() => Math.random() - 0.5).slice(0, 10);
    return selected.map(q => ({
      ...q,
      options: [...q.options].sort(() => Math.random() - 0.5)
    }));
  }, [level]);

  // Hàm phát âm thanh đảm bảo hoạt động trên nhiều trình duyệt
  const playSound = (url: string) => {
    const audio = new Audio(url);
    audio.volume = 0.5;
    audio.play().catch(e => {
      console.warn("Audio play blocked. Interaction needed.", e);
    });
  };

  const handleAnswer = (option: string) => {
    if (isAnswered) return;
    
    setSelectedOption(option);
    setIsAnswered(true);
    
    const isCorrect = option === questions[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
      playSound(SOUND_URLS.tick);
    } else {
      playSound(SOUND_URLS.wrong);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Phát âm thanh kết quả thắng/thua khi kết thúc
      if (level) {
        const isPassed = score >= level.target;
        playSound(isPassed ? SOUND_URLS.victory : SOUND_URLS.fail);
      }
      setShowResult(true);
    }
  };

  const handleLevelSelect = (l: LevelConfig) => {
    setLevel(l);
    setIsQuizStarted(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const handleStartQuiz = () => {
    setIsQuizStarted(true);
  };

  const resetAll = () => {
    setLevel(null);
    setIsQuizStarted(false);
    setScore(0);
    setCurrentQuestionIndex(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  // 1. Màn hình chọn cấp độ
  if (!level) {
    return (
      <div className="space-y-6 pb-12">
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Đấu trường khiên số</h2>
          <p className="text-slate-500 text-sm mb-6">Thử thách kiến thức bảo mật với 10 câu hỏi thực tế.</p>
          <div className="grid gap-4">
            {LEVELS.map(l => (
              <button 
                key={l.id} 
                onClick={() => handleLevelSelect(l)} 
                className={`p-6 rounded-[2rem] border-2 text-left transition-all hover:scale-[1.02] active:scale-[0.98] group relative overflow-hidden ${l.bg} ${l.border}`}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 ${l.flareColor} opacity-[0.05] rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-110 transition-transform`}></div>
                <div className="flex items-center gap-6 relative z-10">
                  <div className="text-4xl bg-white/60 backdrop-blur-md w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border border-white/80">{l.icon}</div>
                  <div>
                    <h3 className="font-black text-xl text-slate-800">{l.name}</h3>
                    <p className="text-sm font-bold text-slate-500">{l.desc}</p>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 mt-2 bg-white/60 rounded-full border border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                      Mục tiêu: {l.target}/10 câu
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 2. Màn hình chờ "Bắt đầu"
  if (level && !isQuizStarted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 animate-in fade-in zoom-in-95 duration-500">
        <div className={`w-32 h-32 mb-8 rounded-[2.5rem] ${level.bg} ${level.border} border-2 flex items-center justify-center text-6xl shadow-xl relative`}>
          <div className={`absolute inset-0 ${level.flareColor} opacity-20 blur-2xl rounded-full`}></div>
          <span className="relative z-10">{level.icon}</span>
        </div>
        <h2 className="text-3xl font-black text-slate-800 mb-2">{level.name}</h2>
        <p className="text-slate-500 font-bold mb-10 text-center max-w-xs">{level.desc}</p>
        
        <div className="bg-blue-50/50 border border-blue-100 p-6 rounded-3xl mb-10 w-full max-w-xs">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-black text-blue-600 uppercase tracking-widest">Số câu hỏi</span>
            <span className="text-sm font-black text-slate-700">10 Câu</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-black text-blue-600 uppercase tracking-widest">Yêu cầu đạt</span>
            <span className="text-sm font-black text-slate-700">{level.target}/10 Câu</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full max-w-xs">
          <button 
            onClick={handleStartQuiz}
            className="w-full py-5 bg-blue-600 text-white rounded-[1.5rem] font-black shadow-xl shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all uppercase tracking-[0.2em] text-sm"
          >
            Bắt đầu
          </button>
          <button 
            onClick={() => setLevel(null)}
            className="w-full py-4 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-600 transition-colors"
          >
            Hủy và quay lại
          </button>
        </div>
      </div>
    );
  }

  // 3. Màn hình kết quả
  if (showResult) {
    const isPassed = score >= level.target;
    return (
      <div className={`relative p-10 rounded-[3rem] border-2 text-center space-y-8 shadow-2xl animate-in zoom-in-95 duration-500 max-w-lg mx-auto overflow-hidden ${isPassed ? 'bg-gradient-to-br from-white to-emerald-50 border-emerald-100' : 'bg-white border-slate-100'}`}>
        {isPassed && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-32 h-32 bg-emerald-300/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-yellow-300/20 rounded-full blur-3xl animate-pulse [animation-delay:1s]"></div>
          </div>
        )}

        <div className={`w-28 h-28 rounded-full flex items-center justify-center text-6xl mx-auto shadow-xl border-4 relative z-10 ${isPassed ? 'bg-white text-emerald-600 border-emerald-100 animate-bounce' : 'bg-slate-50 text-slate-400 border-slate-100'}`}>
          {isPassed ? '🏆' : '📚'}
        </div>
        
        <div className="relative z-10">
          <h2 className={`text-3xl font-black mb-2 tracking-tight ${isPassed ? 'text-emerald-800' : 'text-slate-800'}`}>
            {isPassed ? 'CHIẾN THẮNG!' : 'Cần cố gắng thêm!'}
          </h2>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-4">Kết quả đạt được</p>
          <div className="inline-flex items-center justify-center gap-3 px-6 py-3 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 shadow-sm">
            <span className={`text-5xl font-black ${isPassed ? 'text-emerald-500' : 'text-slate-700'}`}>{score}</span>
            <div className="h-8 w-[2px] bg-slate-200"></div>
            <span className="text-2xl font-bold text-slate-400">10</span>
          </div>
        </div>

        <div className={`p-6 rounded-2xl border text-xs font-bold leading-relaxed relative z-10 ${isPassed ? 'bg-emerald-100/50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-100 text-slate-600'}`}>
          {isPassed 
            ? `Tuyệt vời! Bạn đã chứng minh được bản lĩnh "Chiến binh số" với danh hiệu ${level.name}. Hãy tiếp tục duy trì cảnh giác nhé!` 
            : `Đừng nản chí! Bạn cần đạt ${level.target}/10 câu đúng để vượt qua thử thách này. Hãy xem lại các lỗi sai và thử lại nhé.`}
        </div>

        <div className="flex flex-col gap-3 relative z-10">
          <button 
            onClick={resetAll} 
            className={`w-full py-4 rounded-2xl font-black shadow-xl active:scale-95 transition-all uppercase tracking-widest text-xs ${isPassed ? 'bg-emerald-600 text-white shadow-emerald-200 hover:bg-emerald-700' : 'bg-slate-800 text-white shadow-slate-200 hover:bg-slate-900'}`}
          >
            Quay lại Menu
          </button>
          <button 
            onClick={() => { setShowResult(false); setScore(0); setCurrentQuestionIndex(0); setSelectedOption(null); setIsAnswered(false); setIsQuizStarted(false); }} 
            className="w-full py-4 bg-white text-slate-700 border-2 border-slate-100 rounded-2xl font-black hover:bg-slate-50 active:scale-95 transition-all uppercase tracking-widest text-xs"
          >
            Luyện tập lại
          </button>
        </div>
      </div>
    );
  }

  // 4. Màn hình câu hỏi
  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="space-y-6 pb-20 animate-in fade-in duration-500 max-w-2xl mx-auto">
      <div className="flex justify-between items-center px-2">
        <div className="flex items-center gap-3">
          <button onClick={() => setLevel(null)} className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100 text-slate-400 hover:text-blue-600 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <div>
            <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest">Đấu trường</span>
            <h4 className="text-sm font-black text-slate-800">{level.name}</h4>
          </div>
        </div>
        <div className="bg-white/60 backdrop-blur-md border border-slate-200 rounded-xl px-4 py-2 shadow-sm">
          <span className="text-[11px] font-black text-slate-400 tabular-nums">{currentQuestionIndex + 1} / 10</span>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 space-y-8 shadow-[0_15px_40px_rgba(0,0,0,0.03)]">
        <h3 className="text-lg font-black text-slate-800 leading-snug min-h-[4rem]">{currentQuestion.question}</h3>
        
        <div className="space-y-3">
          {currentQuestion.options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(option)}
              disabled={isAnswered}
              className={`w-full p-5 rounded-2xl border-2 text-sm text-left transition-all duration-300 font-bold leading-relaxed flex items-center gap-4 ${
                isAnswered
                  ? option === currentQuestion.correctAnswer
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-lg shadow-emerald-50 scale-[1.02]'
                    : option === selectedOption
                    ? 'bg-red-50 border-red-500 text-red-700 shadow-lg shadow-red-50'
                    : 'bg-slate-50 border-slate-100 opacity-40 grayscale'
                  : 'bg-white border-slate-100 text-slate-600 hover:border-blue-300 hover:bg-blue-50/30'
              }`}
            >
              <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-[11px] shrink-0 font-black ${
                isAnswered && option === currentQuestion.correctAnswer ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200'
              }`}>
                {String.fromCharCode(65 + i)}
              </div>
              {option}
            </button>
          ))}
        </div>

        {isAnswered && (
          <div className="p-6 bg-blue-50/50 backdrop-blur-md rounded-3xl border border-blue-100 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">💡</span>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Tại sao lại như vậy?</p>
            </div>
            <p className="text-xs text-blue-800 leading-relaxed font-bold mb-6 italic">{currentQuestion.explanation}</p>
            <button 
              onClick={nextQuestion} 
              className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-blue-100 hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              {currentQuestionIndex < 9 ? 'Câu tiếp theo' : 'Xem kết quả'}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Practice;
