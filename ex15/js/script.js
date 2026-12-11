const phepTin = document.getElementById("phep-tinh");
const ketQua = document.getElementById("ket-qua");
const banPhim = document.getElementById("ban-phim");

let bieuThuc = "12 + 8 × 3";
let moiBatDau = true; // màn hình đang ở ví dụ mẫu, phím đầu tiên sẽ mở biểu thức mới

// Tính giá trị biểu thức an toàn: chỉ nhận ký tự số và phép tính, bọc try/catch
function tinhGiaTri(chuoi) {
  const phepTinh = chuoi.replace(/×/g, "*").replace(/÷/g, "/");

  if (!/^[0-9+\-*/().%\s]+$/.test(phepTinh)) {
    return "Lỗi";
  }

  try {
    const ketQuaTinh = Function('"use strict"; return (' + phepTinh + ")")();

    if (typeof ketQuaTinh !== "number" || !isFinite(ketQuaTinh)) {
      return "Lỗi";
    }

    return Math.round(ketQuaTinh * 1e10) / 1e10;
  } catch (loi) {
    return "Lỗi";
  }
}

// Nút ( ) tự chèn dấu mở hoặc đóng cho cân bằng
function themNgoac() {
  const moNgoac = (bieuThuc.match(/\(/g) || []).length;
  const dongNgoac = (bieuThuc.match(/\)/g) || []).length;

  bieuThuc += moNgoac > dongNgoac ? ")" : "(";
}

banPhim.addEventListener("click", function (event) {
  const nut = event.target.closest("button");
  if (!nut) return;

  const giaTri = nut.dataset.giaTri;

  if (giaTri === "C") {
    bieuThuc = "";
    moiBatDau = false;
    phepTin.textContent = "";
    ketQua.textContent = "0";
    return;
  }

  if (giaTri === "=") {
    ketQua.textContent = tinhGiaTri(bieuThuc);
    return;
  }

  if (moiBatDau) {
    bieuThuc = "";
    moiBatDau = false;
  }

  if (giaTri === "()") {
    themNgoac();
  } else if (["+", "-", "×", "÷", "%"].indexOf(giaTri) !== -1) {
    bieuThuc += " " + giaTri + " ";
  } else {
    bieuThuc += giaTri;
  }

  phepTin.textContent = bieuThuc;
});
