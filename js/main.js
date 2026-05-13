 // ── 1. SCROLL ANIMATION ──────────────────────────────────────
  // IntersectionObserver: API của trình duyệt, theo dõi phần tử
  // Khi phần tử xuất hiện trong viewport → thêm class .visible → CSS animate
  const observer = new IntersectionObserver(
    // Arrow function rút gọn: entries.forEach(e => ...)
    entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
    // && (AND): chỉ chạy classList.add nếu isIntersecting = true
    { threshold: 0.1 } // Kích hoạt khi 10% phần tử vào viewport
  );
  // Áp dụng observer cho tất cả phần tử có class .fade-in
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
 
 
  // ── 2. COUNTDOWN TIMER ──────────────────────────────────────
  // Đếm ngược từ 8h 42m 17s, cập nhật DOM mỗi giây
  let totalSec = 8 * 3600 + 42 * 60 + 17; // Đổi tất cả ra giây
 
  setInterval(() => {
    if (!totalSec--) return; // Dừng khi hết giờ (totalSec-- giảm 1 sau mỗi lần)
 
    // Hàm pad: thêm "0" phía trước nếu số chỉ có 1 chữ số (vd: 5 → "05")
    const pad = n => String(n).padStart(2, '0');
 
    // Tính giờ/phút/giây từ tổng số giây
    // Math.floor: làm tròn xuống | %: lấy phần dư
    document.getElementById('h').textContent = pad(Math.floor(totalSec / 3600));
    document.getElementById('m').textContent = pad(Math.floor(totalSec % 3600 / 60));
    document.getElementById('s').textContent = pad(totalSec % 60);
  }, 1000); // Chạy lặp mỗi 1000ms = 1 giây
 
 
  // ── 3. WISHLIST TOGGLE ──────────────────────────────────────
  // Click nút tim: toggle trạng thái thích/chưa thích
  document.querySelectorAll('.wish-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation(); // Ngăn click lan lên .prod-card (bubble up)
      btn.classList.toggle('active'); // toggle: có thì xóa, không có thì thêm
      // Đổi icon dựa theo trạng thái .active
      btn.querySelector('i').className = btn.classList.contains('active')
        ? 'fa-solid fa-heart'    // Đã thích: icon tim đặc
        : 'fa-regular fa-heart'; // Chưa thích: icon tim rỗng
    });
  });
 
 
  // ── 4. ADD TO CART ──────────────────────────────────────────
  // Click "+ Giỏ" → đổi text + màu, sau 1.5s tự đổi lại
  document.querySelectorAll('.cart-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = '✓ Đã thêm';
      btn.style.cssText = 'background:rgba(0,229,255,.25);color:var(--accent)';
      // cssText: gán nhiều style inline 1 lúc
      setTimeout(() => {
        btn.textContent = '+ Giỏ';
        btn.style.cssText = ''; // Xóa inline style → CSS gốc áp dụng lại
      }, 1500); // Sau 1.5 giây
    });
  });