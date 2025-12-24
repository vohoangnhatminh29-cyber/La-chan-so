
// Lắng nghe sự kiện Push từ Server (FCM)
self.addEventListener('push', function(event) {
  let data = { title: 'Cảnh báo mới!', body: 'Có thủ đoạn lừa đảo mới vừa được phát hiện.' };
  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data = { title: 'Lá Chắn Số Cảnh Báo', body: event.data.text() };
    }
  }

  const options = {
    body: data.body,
    icon: '/icon-192.png', // Thay bằng đường dẫn icon của bạn
    badge: '/badge.png',
    vibrate: [200, 100, 200],
    data: {
      url: data.url || '/'
    },
    actions: [
      { action: 'open', title: 'Xem chi tiết' },
      { action: 'close', title: 'Đóng' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Xử lý khi người dùng nhấn vào thông báo
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  if (event.action === 'open' || !event.action) {
    event.waitUntil(
      clients.openWindow(event.notification.data.url)
    );
  }
});
