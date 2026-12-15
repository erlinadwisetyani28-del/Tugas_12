// GANTI data anggota di bawah ini dengan data kelompok kamu
const ANGGOTA = [
  { nama: "Sultan Arrose", nim: "21102300", peran: "Front-end" },
  { nama: "Erlina Dwi", nim: "103112430229", peran: "Desain UI" }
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
