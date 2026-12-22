const nutGat = document.getElementById("nut-gat");
const tenCheDo = document.getElementById("ten-che-do");

function capNhatGat() {
  if (document.body.classList.contains("toi")) {
    tenCheDo.textContent = "Tối";
    nutGat.setAttribute("aria-pressed", "true");
  } else {
    tenCheDo.textContent = "Sáng";
    nutGat.setAttribute("aria-pressed", "false");
  }
}

nutGat.addEventListener("click", function () {
  document.body.classList.toggle("toi");
  capNhatGat();
});

capNhatGat();
