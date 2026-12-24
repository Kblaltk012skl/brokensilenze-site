const items = [
  { title: "Sosyal Medya Tasarım Paketi", cat: "dijital", price: "₺149", grad: "linear-gradient(135deg,#6b21a8,#1e3a8a)" },
  { title: "Yapay Zeka Prompt Rehberi", cat: "dijital", price: "₺99", grad: "linear-gradient(135deg,#9333ea,#be123c)" },
  { title: "Önerilen Hosting Fırsatı", cat: "ortaklik", price: "Sponsorlu", grad: "linear-gradient(135deg,#0f766e,#1d4ed8)" },
  { title: "Mobil Video Kurgu Şablonu", cat: "ucretsiz", price: "Ücretsiz", grad: "linear-gradient(135deg,#312e81,#0284c7)" },
  { title: "VIP Topluluk Erişimi", cat: "vip", price: "₺249/ay", grad: "linear-gradient(135deg,#4c1d95,#701a75)" },
  { title: "E-Ticaret Başlangıç Seti", cat: "ortaklik", price: "İndirimli", grad: "linear-gradient(135deg,#1e293b,#7c3aed)" }
];

let currentCat = "all";
const grid = document.getElementById("cardGrid");

function render() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  const filtered = items.filter(i =>
    (currentCat === "all" || i.cat === currentCat) &&
    i.title.toLowerCase().includes(q)
  );
  grid.innerHTML = filtered.map(i => `
    <article class="card">
      <div class="card-cover" style="background:${i.grad}">${i.title.split(" ")[0]}</div>
      <div class="card-body">
        <span class="card-cat">${i.cat}</span>
        <div class="card-title">${i.title}</div>
        <div class="card-footer">
          <span class="price">${i.price}</span>
          <button class="btn-outline" style="padding:4px 10px;font-size:0.78rem;">İncele</button>
        </div>
      </div>
    </article>
  `).join("");
}

function filterItems(cat, btn) {
  currentCat = cat;
  if (btn) {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  }
  render();
}

document.getElementById("searchInput").addEventListener("input", render);

const authModal = document.getElementById("authModal");
const adminModal = document.getElementById("adminModal");
document.getElementById("openAuthBtn").onclick = () => authModal.style.display = "flex";
document.getElementById("closeAuth").onclick = () => authModal.style.display = "none";
document.getElementById("openAdminBtn").onclick = () => adminModal.style.display = "flex";
document.getElementById("closeAdmin").onclick = () => adminModal.style.display = "none";

document.getElementById("fakeLoginBtn").onclick = () => {
  alert("Demo giriş başarılı! Gerçek üyelik için Supabase/Firebase bağlayabiliriz.");
  authModal.style.display = "none";
};

document.getElementById("addItemBtn").onclick = () => {
  const title = document.getElementById("newTitle").value.trim();
  const cat = document.getElementById("newCategory").value;
  const price = document.getElementById("newPrice").value.trim() || "Ücretsiz";
  if (!title) return;
  items.unshift({ title, cat, price, grad: "linear-gradient(135deg,#7c4dff,#2563eb)" });
  document.getElementById("newTitle").value = "";
  document.getElementById("newPrice").value = "";
  adminModal.style.display = "none";
  render();
};

render();
