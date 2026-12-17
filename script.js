const $ = (id) => document.getElementById(id);

// Isi teks dari data.js
["nama", "peran", "ringkasan", "lokasi"].forEach((k) => ($(k).textContent = DATA[k]));
$("isiTentang").textContent = DATA.tentang;
$("namaFooter").textContent = DATA.nama;
$("tahun").textContent = new Date().getFullYear();
$("email").textContent = DATA.email;
$("email").href = "mailto:" + DATA.email;
$("github").href = DATA.github;
$("linkedin").href = DATA.linkedin;

// Foto, atau inisial jika belum ada foto
if (DATA.foto) {
  const img = document.createElement("img");
  img.src = DATA.foto;
  img.alt = "Foto " + DATA.nama;
  $("foto").append(img);
} else {
  $("foto").textContent = DATA.nama.split(" ").slice(0, 2).map((w) => w[0]).join("");
}

function buat(tag, teks) {
  const el = document.createElement(tag);
  el.textContent = teks;
  return el;
}

DATA.keahlian.forEach((s) => $("listKeahlian").append(buat("li", s)));

function kartu(wadah, list) {
  list.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    if (item.waktu) card.append(buat("small", item.waktu));
    card.append(buat("h3", item.judul), buat("p", item.isi));
    if (item.link) {
      const a = buat("a", "Lihat proyek →");
      a.href = item.link;
      a.target = "_blank";
      card.append(a);
    }
    $(wadah).append(card);
  });
}
kartu("listPengalaman", DATA.pengalaman);
kartu("listPendidikan", DATA.pendidikan);
kartu("listProyek", DATA.proyek);

// Menu HP
const menu = $("menu");
const menuBtn = $("menuBtn");
menuBtn.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", menu.classList.toggle("open"));
});
menu.addEventListener("click", () => {
  menu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
});

$("logout").addEventListener("click", () => {
  sessionStorage.removeItem("login");
  location.replace("index.html");
});
