// Catatan: ini login demo di sisi browser, bukan pengaman data sungguhan.
if (sessionStorage.getItem("login") === "ya") location.replace("portofolio.html");

const form = document.getElementById("loginForm");
const user = document.getElementById("username");
const pass = document.getElementById("password");
const pesan = document.getElementById("pesan");

document.getElementById("demo").textContent =
  `Akun demo: ${DATA.username} / ${DATA.password}`;

document.getElementById("lihat").addEventListener("change", (e) => {
  pass.type = e.target.checked ? "text" : "password";
});

form.addEventListener("submit", (e) => {
  e.preventDefault(); // cegah halaman reload
  if (!user.value.trim() || !pass.value) {
    pesan.textContent = "Username dan password wajib diisi.";
  } else if (user.value.trim() === DATA.username && pass.value === DATA.password) {
    sessionStorage.setItem("login", "ya");
    location.href = "portofolio.html";
  } else {
    pesan.textContent = "Username atau password salah.";
  }
});
