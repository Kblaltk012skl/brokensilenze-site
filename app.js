const defaultItems = [
  { title: "Sosyal Medya Tasarım Paketi", cat: "dijital", price: "₺149", desc: "Instagram, TikTok ve YouTube için 50+ koyu tema şablonu.", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80", link: "https://example.com/urun-1" },
  { title: "Yapay Zeka Prompt Rehberi", cat: "dijital", price: "₺99", desc: "İçerik üretimi ve kodlama için 200+ hazır prompt.", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80", link: "https://example.com/urun-2" },
  { title: "Önerilen Hosting Fırsatı", cat: "ortaklik", price: "Sponsorlu", desc: "Yüksek hızlı SSD hosting (%40 indirimli).", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80", link: "https://example.com/hosting" },
  { title: "Mobil Video Kurgu Şablonu", cat: "ucretsiz", price: "Ücretsiz", desc: "CapCut ve Alight Motion hazır geçiş paketleri.", img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80", link: "https://example.com/video" },
  { title: "VIP Topluluk Erişimi", cat: "vip", price: "₺249/ay", desc: "Özel eğitimler ve tüm dijital ürünlere erişim.", img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80", link: "https://example.com/vip" },
  { title: "E-Ticaret Başlangıç Seti", cat: "ortaklik", price: "İndirimli", desc: "Mağaza kurulumu ve reklam rehberi.", img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", link: "https://example.com/eticaret" }
];
let items = JSON.parse(localStorage.getItem("bs_items")) || defaultItems;
let currentCat = "all";
const grid = document.getElementById("cardGrid");
function saveItems() { localStorage.setItem("bs_items", JSON.stringify(items)); }
function render() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  const filtered = items.filter(i => (currentCat === "all" || i.cat === currentCat) && i.title.toLowerCase().includes(q));
  grid.innerHTML = filtered.map(i => `<article class="card" onclick="openDetail(${items.indexOf(i)})" style="cursor:pointer;"><div class="card-cover" style="background:url('${i.img}') center/cover no-repeat;"><span class="badge">${i.cat}</span></div><div class="card-body"><div class="card-title">${i.title}</div><div class="card-footer"><span class="price">${i.price}</span><button class="btn-outline" style="padding:4px 10px;font-size:0.78rem;">İncele</button></div></div></article>`).join("");
}
function filterItems(cat, btn) {
  currentCat = cat;
  if (btn) {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  }
  render();
}
function openDetail(index) {
  const item = items[index];
  if (!item) return;
  let modal = document.getElementById("detailModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "detailModal";
    modal.className = "modal";
    modal.innerHTML = `<div class="modal-box"><span class="close" onclick="document.getElementById('detailModal').style.display='none'">&times;</span><img id="dImg" style="width:100%;height:170px;object-fit:cover;border-radius:10px;" /><h2 id="dTitle" style="font-size:1.15rem;"></h2><p id="dDesc" class="muted" style="text-align:left;font-size:0.88rem;"></p><div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;"><span id="dPrice" class="price" style="font-size:1.1rem;"></span><a id="dLink" href="#" target="_blank" rel="noopener" class="btn-primary" style="text-decoration:none;font-size:0.9rem;">Satın Al / Git</a></div><button class="btn-outline full" onclick="deleteItem()" style="border-color:#ef4444;color:#f87171;margin-top:6px;">Vitrinden Kaldır (Admin)</button></div>`;
    document.body.appendChild(modal);
  }
  window.currentDetailIdx = index;
  document.getElementById("dImg").src = item.img;
  document.getElementById("dTitle").textContent = item.title;
  document.getElementById("dDesc").textContent = item.desc || "";
  document.getElementById("dPrice").textContent = item.price;
  document.getElementById("dLink").href = item.link || "#";
  modal.style.display = "flex";
}
function deleteItem() {
  if (typeof window.currentDetailIdx === "number") {
    items.splice(window.currentDetailIdx, 1);
    saveItems(); render();
    document.getElementById("detailModal").style.display = "none";
  }
}
document.getElementById("searchInput").addEventListener("input", render);
const authModal = document.getElementById("authModal");
const adminModal = document.getElementById("adminModal");
document.getElementById("openAuthBtn").onclick = () => authModal.style.display = "flex";
document.getElementById("closeAuth").onclick = () => authModal.style.display = "none";
document.getElementById("openAdminBtn").onclick = () => adminModal.style.display = "flex";
document.getElementById("closeAdmin").onclick = () => adminModal.style.display = "none";
document.getElementById("fakeLoginBtn").onclick = () => { alert("Demo giriş başarılı!"); authModal.style.display = "none"; };
document.getElementById("addItemBtn").onclick = () => {
  const title = document.getElementById("newTitle").value.trim();
  const cat = document.getElementById("newCategory").value;
  const price = document.getElementById("newPrice").value.trim() || "Ücretsiz";
  if (!title) return;
  items.unshift({ title, cat, price, desc: "Yeni eklenen vitrin içeriği.", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80", link: "#" });
  saveItems();
  document.getElementById("newTitle").value = "";
  document.getElementById("newPrice").value = "";
  adminModal.style.display = "none";
  render();
};
render();
