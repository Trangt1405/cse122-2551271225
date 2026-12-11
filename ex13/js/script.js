// Gắn ảnh chữ số tương ứng: 0 -> images/00.gif ... 9 -> images/09.gif
function datHinh(id, so) {
  document.getElementById(id).src = "images/0" + so + ".gif";
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  // Tách hàng chục và hàng đơn vị của Giờ - Phút - Giây
  datHinh("gio-chuc", Math.floor(gio / 10));
  datHinh("gio-don-vi", gio % 10);

  datHinh("phut-chuc", Math.floor(phut / 10));
  datHinh("phut-don-vi", phut % 10);

  datHinh("giay-chuc", Math.floor(giay / 10));
  datHinh("giay-don-vi", giay % 10);

  // Lời chào theo giờ hệ thống
  let loiChao = "Chào buổi tối";

  if (gio < 12) {
    loiChao = "Chào buổi sáng";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều";
  }

  document.getElementById("loi-chao").textContent = loiChao;
}

capNhat();
setInterval(capNhat, 1000);
