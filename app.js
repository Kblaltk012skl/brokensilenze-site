const SUPABASE_URL = "https://ehsfymjggjljfjyooxqw.supabase.co";
const SUPABASE_KEY = "sb_publishable_5IoCcN1RdeJ8I6mGQvvgyA_cih6-_x-";
const ADMIN_EMAIL = "kubilayaltikarde6@gmail.com";
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let items = [];
let activeCat = "all";
let searchTerm = "";
let currentUser = null;

const grid = document.getElementById("cardGrid");
const authModal = document.getElementById("authModal");
const adminModal = document.getElementById("adminModal");
const openAuthBtn = document.getElementById("openAuthBtn");
const openAdminBtn = document.getElementById("openAdminBtn");

function isAdmin() {
  return currentUser && (currentUser.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase();
}

async function checkUser() {
  const { data } = await sb.auth.getUser();
  currentUser = data?.user || null;
  if (openAuthBtn) {
    openAuthBtn.textContent = currentUser ? "Çıkış Yap" : "Giriş Yap";
  }
  if (openAdminBtn) {
    openAdminBtn.style.display = isAdmin() ? "inline-flex" : "none";
  }
}

async function loadItems() {
  const { data, error } = await sb.from("items").select("*").order("created_at", { ascending: false });
  if (error) {
    if (grid) grid.innerHTML = `<p style="color:#f87171;padding:20px;">Hata: ${error.message}</p>`;
    return;
  }
  items = data || [];
  render();
}

function render() {
  if (!grid) return;
  const filtered = items.filter(it => {
    const matchCat = activeCat === "all" || it.cat === activeCat || (activeCat === "ortaklik" && it.cat === "affiliate");
    const matchSearch = (it.title || "").toLowerCase().includes(searchTerm) || (it.desc || "").toLowerCase().includes(searchTerm);
    return matchCat && matchSearch;
  });
  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color:#9ca3af;grid-column:1/-1;text-align:center;padding:24px;">Henüz ürün yok.</p>`;
    return;
  }
  grid.innerHTML = filtered.map(it => `
    <div class="card" onclick="openDetail(${it.id})">
      <div class="card-cover" style="background-image:url('${it.img || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80"}')">
        <span class="badge">${it.cat}</span>
      </div>
      <div class="card-body">
        <h3>${it.title}</h3>
        <p class="price">${it.price || "Ücretsiz"}</p>
      </div>
    </div>
  `).join("");
}

window.openDetail = async function(id) {
  const it = items.find(x => x.id === id);
  if (!it) return;
  if (it.link && it.link !== "#") {
    const go = confirm(`${it.title}\nFiyat: ${it.price}\n\n${it.desc || ""}\n\nÜrüne/linke gitmek için 'Tamam'a bas.`);
    if (go) window.open(it.link, "_blank");
  } else if (isAdmin()) {
    const del = confirm(`${it.title}\nFiyat: ${it.price}\n\n${it.desc || ""}\n\n(Bu ürünü vitrinden kaldırmak için 'Tamam'a, kapatmak için 'İptal'e bas)`);
    if (del) {
      const { error } = await sb.from("items").delete().eq("id", id);
      if (error) { alert("Hata: " + error.message); return; }
      alert("Ürün kaldırıldı.");
      loadItems();
    }
  } else {
    alert(`${it.title}\nFiyat: ${it.price || "Ücretsiz"}\n${it.desc || ""}`);
  }
};

document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    render();
  };
});

const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.oninput = e => { searchTerm = e.target.value.toLowerCase(); render(); };
}

openAuthBtn?.addEventListener("click", async () => {
  if (currentUser) {
    await sb.auth.signOut();
    alert("Çıkış yapıldı.");
    await checkUser();
  } else {
    if (authModal) authModal.style.display = "flex";
  }
});

openAdminBtn?.addEventListener("click", () => {
  if (!isAdmin()) { alert("Bu alan sadece site yöneticisine özel."); return; }
  if (adminModal) adminModal.style.display = "flex";
});

document.getElementById("closeAuth")?.addEventListener("click", () => { if (authModal) authModal.style.display = "none"; });
document.getElementById("closeAdmin")?.addEventListener("click", () => { if (adminModal) adminModal.style.display = "none"; });

document.getElementById("realLoginBtn")?.addEventListener("click", async () => {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPass").value;
  if (!email || !password) { alert("E-posta ve şifre girin."); return; }
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) { alert("Giriş hatası: " + error.message); return; }
  alert("Giriş başarılı!");
  if (authModal) authModal.style.display = "none";
  await checkUser();
});

document.getElementById("realSignupBtn")?.addEventListener("click", async () => {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPass").value;
  if (!email || !password) { alert("E-posta ve şifre girin."); return; }
  if (password.length < 6) { alert("Şifre en az 6 karakter olmalı."); return; }
  const { error } = await sb.auth.signUp({ email, password });
  if (error) { alert("Kayıt hatası: " + error.message); return; }
  alert("Kayıt oluşturuldu! Giriş yapabilirsin.");
  if (authModal) authModal.style.display = "none";
  await checkUser();
});

document.getElementById("addItemBtn")?.addEventListener("click", async () => {
  if (!isAdmin()) { alert("Yetkisiz işlem."); return; }
  const title = document.getElementById("newTitle").value.trim();
  const cat = document.getElementById("newCategory").value;
  const price = document.getElementById("newPrice").value.trim() || "Ücretsiz";
  const desc = document.getElementById("newDesc")?.value.trim() || "Yeni eklenen vitrin içeriği.";
  const img = document.getElementById("newImg")?.value.trim() || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80";
  const link = document.getElementById("newLink")?.value.trim() || "#";
  if (!title) { alert("Ürün başlığı girin."); return; }
  const { error } = await sb.from("items").insert([{ title, cat, price, desc, img, link }]);
  if (error) { alert("Hata: " + error.message); return; }
  alert("Ürün vitrine eklendi!");
  document.getElementById("newTitle").value = "";
  document.getElementById("newPrice").value = "";
  if (document.getElementById("newDesc")) document.getElementById("newDesc").value = "";
  if (document.getElementById("newImg")) document.getElementById("newImg").value = "";
  if (document.getElementById("newLink")) document.getElementById("newLink").value = "";
  if (adminModal) adminModal.style.display = "none";
  loadItems();
});

checkUser();
loadItems();
