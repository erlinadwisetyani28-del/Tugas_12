// GANTI data anggota di bawah ini dengan data kelompok kamu
const ANGGOTA = [
  { nama: "Nama Anggota 1", nim: "1301230001", peran: "Front-end" },
  { nama: "Nama Anggota 2", nim: "1301230002", peran: "Desain UI" },
  { nama: "Nama Anggota 3", nim: "1301230003", peran: "Dokumentasi" },
  { nama: "Nama Anggota 4", nim: "1301230004", peran: "Deployment" }
];
const box = document.getElementById("members");
if (box) {
  box.innerHTML = ANGGOTA.map(a => `
    <div class="member">
      <div class="av">${a.nama.split(" ").map(w => w[0]).slice(0, 2).join("")}</div>
      <b>${a.nama}</b><span>${a.nim}</span><span>${a.peran}</span>
    </div>`).join("");
}
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("note").style.display = "block";
  });
}
