// Fungsi Dark Mode
const darkBtn = document.getElementById("dark-btn");
const body = document.body;

darkBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  // Ganti ikon bulan ke matahari
  if (body.classList.contains("dark-mode")) {
    darkBtn.classList.replace("fa-moon", "fa-sun");
  } else {
    darkBtn.classList.replace("fa-sun", "fa-moon");
  }
});

// Smooth Scrolling untuk navigasi
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});
function openModal(id) {
  document.getElementById(id).style.display = "block";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// Tutup modal jika user klik di luar kotak modal
window.onclick = function (event) {
  if (event.target.className === "modal") {
    event.target.style.display = "none";
  }
};
