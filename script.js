// Aktuálny rok v pätičke
document.getElementById("rok").textContent = new Date().getFullYear();

// Prepínanie tmavého režimu
const temaBtn = document.getElementById("tema-btn");
temaBtn.addEventListener("click", () => {
  document.body.classList.toggle("tmavy");
  temaBtn.textContent = document.body.classList.contains("tmavy")
    ? "Prepnúť svetlý režim"
    : "Prepnúť tmavý režim";
});

// Počítadlo
let pocet = 0;
const cislo = document.getElementById("cislo");

function aktualizuj() {
  cislo.textContent = pocet;
}

document.getElementById("plus").addEventListener("click", () => {
  pocet++;
  aktualizuj();
});

document.getElementById("minus").addEventListener("click", () => {
  pocet--;
  aktualizuj();
});

document.getElementById("reset").addEventListener("click", () => {
  pocet = 0;
  aktualizuj();
});

// Formulár
document.getElementById("formular").addEventListener("submit", (e) => {
  e.preventDefault();
  const meno = document.getElementById("meno").value.trim();
  document.getElementById("sprava").textContent = `Ahoj, ${meno}! Ďakujeme za správu.`;
  e.target.reset();
});
