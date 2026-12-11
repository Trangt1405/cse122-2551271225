const ketQua = document.getElementById("ket-qua");
const formLich = document.getElementById("form-lich");
const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

// Đổ Ngày / Tháng / Năm / Thứ của một đối tượng Date lên tờ lịch
function hienThiLich(date) {
  ketQua.querySelector(".nam").textContent = date.getFullYear();
  ketQua.querySelector(".thang").textContent = "Tháng " + (date.getMonth() + 1);
  ketQua.querySelector(".ngay").textContent = date.getDate();
  ketQua.querySelector(".thu").textContent = dinhDangThu.format(date);
}

// Lời chào theo giờ thực tế của máy: trước 12h sáng, 12h-17h chiều, từ 18h tối
function capNhatLoiChao() {
  const gio = new Date().getHours();
  let loiChao = "Chào buổi tối!";

  if (gio < 12) {
    loiChao = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều!";
  }

  document.getElementById("loi-chao").textContent = loiChao;
}

// Khởi động: tính thứ cho ngày có sẵn trong biểu mẫu và cập nhật lời chào
function docBieuMau() {
  return new Date(
    parseInt(oNam.value, 10),
    parseInt(oThang.value, 10) - 1,
    parseInt(oNgay.value, 10)
  );
}

hienThiLich(docBieuMau());
capNhatLoiChao();

// Bấm "In lịch": in lại tờ lịch, chặn biểu mẫu tải lại trang
formLich.addEventListener("submit", function (event) {
  event.preventDefault();
  hienThiLich(docBieuMau());
});
