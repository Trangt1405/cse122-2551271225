const kyQuan = [
  {
    ten: "Vịnh Hạ Long",
    anh: "images/1-vinh-ha-long.jpg", rong: 1280, cao: 855,
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
  },
  {
    ten: "Hang Sơn Đoòng",
    anh: "images/2-son-doong.jpg", rong: 768, cao: 1024,
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
  },
  {
    ten: "Thác Bản Giốc",
    anh: "images/3-thac-ban-gioc.jpg", rong: 1280, cao: 960,
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
  },
  {
    ten: "Fansipan",
    anh: "images/4-fansipan.jpg", rong: 1280, cao: 854,
    moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
  },
  {
    ten: "Đồng bằng sông Cửu Long",
    anh: "images/5-mekong.jpg", rong: 1280, cao: 853,
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
  },
  {
    ten: "Động Phong Nha",
    anh: "images/6-phong-nha.jpg", rong: 1280, cao: 763,
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
  }
];

const luoiKyQuan = document.getElementById("luoi-ky-quan");

kyQuan.forEach(function (item, viTri) {
  luoiKyQuan.innerHTML +=
    '<article class="the">' +
      '<img src="' + item.anh + '" width="' + item.rong + '" height="' + item.cao + '" alt="' + item.ten + '">' +
      "<h3>" + (viTri + 1) + ". " + item.ten + "</h3>" +
      "<p>" + item.moTa + "</p>" +
    "</article>";
});
