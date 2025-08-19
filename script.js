// --- Popup liên hệ ---
const popupOverlay = document.getElementById("popupOverlay");
const floatingBtn  = document.getElementById("floatingBtn");
const closePopup   = document.getElementById("closePopup");
const contactForm  = document.getElementById("contactForm");
const thankMessage = document.getElementById("thankMessage");

// Hàm bật/tắt popup
function togglePopup(show = true) {
  if (show) popupOverlay.classList.add("active");
  else popupOverlay.classList.remove("active");
}

// Nút + mở popup
floatingBtn.addEventListener("click", () => togglePopup(true));
// Nút X đóng popup
closePopup.addEventListener("click", () => togglePopup(false));
// Click ra ngoài để đóng
popupOverlay.addEventListener("click", (e) => {
  if (e.target === popupOverlay) togglePopup(false);
});

// Nút "Kết nối" mở popup
document.querySelector(".connect-btn").addEventListener("click", () => {
  togglePopup(true);
});

// --- Xử lý gửi form ---
contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Ẩn form, hiện trạng thái gửi
  contactForm.style.display = "none";
  thankMessage.style.display = "block";
  thankMessage.innerHTML = "⏳ Đang gửi tin nhắn...";

  try {
    // Gửi dữ liệu qua Formspree (hoặc API server của bạn)
    const response = await fetch(contactForm.action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });

    if (response.ok) {
      thankMessage.innerHTML = `✅ Cảm ơn <strong>${name}</strong>! Tin nhắn đã được gửi thành công.`;
    } else {
      thankMessage.innerHTML = `❌ Xin lỗi <strong>${name}</strong>, đã có lỗi xảy ra.`;
    }
  } catch (error) {
    thankMessage.innerHTML = `⚠️ Lỗi kết nối, vui lòng thử lại sau.`;
  }

  // Tự động đóng popup sau 2.5 giây
  setTimeout(() => {
    togglePopup(false);
    contactForm.reset();
    contactForm.style.display = "block";
    thankMessage.style.display = "none";
  }, 2500);
});
