const formViec = document.getElementById("form-viec");
const oNoiDung = document.getElementById("noi-dung");
const danhSach = document.getElementById("danh-sach");
const chanTrang = document.querySelector(".chan-trang");

// Mảng trạng thái công việc (đúng 3 việc mẫu như đề)
let viecCanLam = [
  { noiDung: "Đọc chương HTML5 cơ bản", hoanThanh: true },
  { noiDung: "Làm bài tập CSS Grid", hoanThanh: false },
  { noiDung: "Quay video OBS nộp bài", hoanThanh: false }
];

function capNhatChanTrang() {
  const soChuaXong = viecCanLam.filter(function (viec) {
    return viec.hoanThanh === false;
  }).length;

  chanTrang.textContent = "Còn " + soChuaXong + " việc chưa hoàn thành";
}

function hienThiDanhSach() {
  danhSach.innerHTML = "";

  viecCanLam.forEach(function (viec, viTri) {
    const dong = document.createElement("li");
    dong.className = viec.hoanThanh ? "done" : "";
    dong.dataset.viTri = viTri;

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.noiDung;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    dong.appendChild(oKiem);
    dong.appendChild(tenViec);
    dong.appendChild(nutXoa);
    danhSach.appendChild(dong);
  });

  capNhatChanTrang();
}

// Bấm vào dòng (hoặc ô vuông) để đổi trạng thái, bấm nút Xoá để xóa
danhSach.addEventListener("click", function (event) {
  const nutXoa = event.target.closest(".nut-xoa");

  if (nutXoa) {
    const viTri = Number(nutXoa.closest("li").dataset.viTri);
    viecCanLam.splice(viTri, 1);
    hienThiDanhSach();
    return;
  }

  const dong = event.target.closest("li");
  if (!dong) return;

  const viTri = Number(dong.dataset.viTri);
  viecCanLam[viTri].hoanThanh = !viecCanLam[viTri].hoanThanh;
  hienThiDanhSach();
});

// Thêm việc mới: bấm nút Thêm hoặc nhấn Enter, sau đó xóa trắng ô nhập
formViec.addEventListener("submit", function (event) {
  event.preventDefault();

  const noiDungMoi = oNoiDung.value.trim();

  if (noiDungMoi === "") return;

  viecCanLam.push({ noiDung: noiDungMoi, hoanThanh: false });
  oNoiDung.value = "";
  hienThiDanhSach();
});

hienThiDanhSach();
