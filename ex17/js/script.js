const formDk = document.getElementById("form-dk");
const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");

const MAU_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mỗi hàm trả về chuỗi lỗi, rỗng nghĩa là hợp lệ
function kiemTraHoTen(giaTri) {
  const ten = giaTri.trim();

  if (ten === "") return "Họ và tên không được để trống";
  if (ten.length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
  return "";
}

function kiemTraEmail(giaTri) {
  const email = giaTri.trim();

  if (email === "") return "Email không được để trống";
  if (!MAU_EMAIL.test(email)) return "Email không hợp lệ (thiếu tên miền)";
  return "";
}

function kiemTraMatKhau(giaTri) {
  if (giaTri.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
  return "";
}

function kiemTraXacNhan(giaTri) {
  if (giaTri === "") return "Mật khẩu xác nhận không được để trống";
  if (giaTri !== oMatKhau.value) return "Mật khẩu xác nhận không khớp";
  return "";
}

function hienThiTrangThai(oNhap, loi) {
  const tb = document.getElementById("tb-" + oNhap.id);

  if (loi === "") {
    oNhap.className = "ok";
    tb.className = "tb ok";
    tb.textContent = "✓ Hợp lệ";
  } else {
    oNhap.className = "loi";
    tb.className = "tb loi";
    tb.textContent = "✕ " + loi;
  }
}

function kiemTraTruong(oNhap, loi) {
  hienThiTrangThai(oNhap, loi);
  return loi === "";
}

// Kiểm tra lại toàn bộ biểu mẫu
function kiemTraTatCa() {
  const hoTenHopLe = kiemTraTruong(oHoTen, kiemTraHoTen(oHoTen.value));
  const emailHopLe = kiemTraTruong(oEmail, kiemTraEmail(oEmail.value));
  const matKhauHopLe = kiemTraTruong(oMatKhau, kiemTraMatKhau(oMatKhau.value));
  const xacNhanHopLe = kiemTraTruong(oXacNhan, kiemTraXacNhan(oXacNhan.value));

  return hoTenHopLe && emailHopLe && matKhauHopLe && xacNhanHopLe;
}

// Phản hồi ngay khi người dùng gõ sửa
oHoTen.addEventListener("input", function () {
  kiemTraTruong(oHoTen, kiemTraHoTen(oHoTen.value));
});

oEmail.addEventListener("input", function () {
  kiemTraTruong(oEmail, kiemTraEmail(oEmail.value));
});

oMatKhau.addEventListener("input", function () {
  kiemTraTruong(oMatKhau, kiemTraMatKhau(oMatKhau.value));
  // Mật khẩu đổi thì xác nhận phải so khớp lại
  kiemTraTruong(oXacNhan, kiemTraXacNhan(oXacNhan.value));
});

oXacNhan.addEventListener("input", function () {
  kiemTraTruong(oXacNhan, kiemTraXacNhan(oXacNhan.value));
});

// Gõ sửa xong; bấm Đăng ký kiểm tra lại tất cả trước khi gửi
formDk.addEventListener("submit", function (event) {
  event.preventDefault();
  kiemTraTatCa();
});

kiemTraTatCa();
