// Ürün Detay Penceresini (Modal) oluştur
if (!document.getElementById("detailModal")) {
  const modal = document.createElement("div");
  modal.id = "detailModal";
  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-box" style="max-width:440px;padding:0;overflow:hidden;">
      <div id="detImg" style="width:100%;height:200px;background-size:cover;background-position:center;position:relative;">
        <span id="detCat" class="badge" style="top:12px;left:12px;"></span>
        <span class="close" id="closeDetail" style="position:absolute;top:10px;right:14px;background:rgba(0,0,0,0.6);width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;">&times;</span>
      </div>
      <div style="padding:20px;">
        <h2 id="detTitle" style="margin:0 0 6px;font-size:20px;"></h2>
        <p id="detPrice" style="margin:0 0 12px;color:#a78bfa;font-weight:700;font-size:17px;"></p>
        <p id="detDesc" style="margin:0 0 18px;color:#cbd5e1;font-size:14px;line-height:1.5;"></p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <a id="detLink" href="#" target="_blank" class="btn-primary full" style="text-align:center;text-decoration:none;display:none;">Ürüne / Fırsata Git</a>
          <button id="detDelBtn" class="btn-outline full" style="border-color:#ef4444;color:#f87171;display:none;">Vitrinden Sil</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  document.getElementById("closeDetail").onclick = () => { modal.style.display = "none"; };
  modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
}

// Eski openDetail yerine şık detay penceresini bağla
window.openDetail = function(id) {
  const it = (typeof items !== "undefined" ? items : []).find(x => x.id === id);
  if (!it) return;
  const modal = document.getElementById("detailModal");
  document.getElementById("detImg").style.backgroundImage = `url('${it.img || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80"}')`;
  document.getElementById("detCat").textContent = it.cat || "";
  document.getElementById("detTitle").textContent = it.title || "";
  document.getElementById("detPrice").textContent = it.price || "Ücretsiz";
  document.getElementById("detDesc").textContent = it.desc || "Bu içerik hakkında detayları incelemek için bağlantıya göz atabilirsiniz.";

  const linkBtn = document.getElementById("detLink");
  if (it.link && it.link !== "#") {
    linkBtn.href = it.link;
    linkBtn.style.display = "block";
  } else {
    linkBtn.style.display = "none";
  }

  const delBtn = document.getElementById("detDelBtn");
  if (typeof isAdmin === "function" && isAdmin()) {
    delBtn.style.display = "block";
    delBtn.onclick = async () => {
      const { error } = await sb.from("items").delete().eq("id", id);
      if (error) { alert("Hata: " + error.message); return; }
      alert("Ürün vitrinden kaldırıldı.");
      modal.style.display = "none";
      loadItems();
    };
  } else {
    delBtn.style.display = "none";
  }
  modal.style.display = "flex";
};

// Keşfet ve Mağaza butonlarını aktif et
document.querySelectorAll("button, a").forEach(el => {
  const txt = (el.textContent || "").trim();
  if (txt === "Keşfet") {
    el.onclick = () => document.getElementById("cardGrid")?.scrollIntoView({ behavior: "smooth" });
  } else if (txt === "Mağaza") {
    el.onclick = () => {
      const dijitalBtn = Array.from(document.querySelectorAll(".cat-btn")).find(b => b.textContent.includes("Dijital"));
      if (dijitalBtn) dijitalBtn.click();
      document.getElementById("cardGrid")?.scrollIntoView({ behavior: "smooth" });
    };
  }
});

// Kartlara şık hover efekti ekle
const st = document.createElement("style");
st.textContent = `
  .card { transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease; }
  .card:hover { transform: translateY(-4px); box-shadow: 0 10px 26px rgba(124,58,237,0.28); border-color: #7c3aed !important; }
`;
document.head.appendChild(st);

// 1. Detay penceresindeki kategori etiketini görselin içine tam hizala
const detCatEl = document.getElementById("detCat");
if (detCatEl) {
  detCatEl.style.cssText = "position:absolute;top:12px;left:12px;background:rgba(15,15,26,0.85);backdrop-filter:blur(4px);padding:5px 10px;border-radius:6px;font-size:12px;font-weight:600;color:#e2e8f0;border:1px solid rgba(167,139,250,0.4);text-transform:uppercase;";
}

// 2. "Reklam Alanı" kutusunu şık duyuru / öne çıkanlar bandına çevir
document.querySelectorAll("div, section, p").forEach(el => {
  if (el.children.length === 0 && (el.textContent || "").includes("Reklam Alanı")) {
    el.innerHTML = `<span style="color:#a78bfa;font-weight:600;">✦ YENİ:</span> Haftanın öne çıkan dijital kaynakları ve özel içerikleri güncellendi.`;
    el.style.color = "#e2e8f0";
    el.style.fontSize = "14px";
    if (el.parentElement) {
      el.parentElement.style.background = "linear-gradient(90deg, rgba(109,40,217,0.18), rgba(15,15,26,0.9), rgba(109,40,217,0.18))";
      el.parentElement.style.borderColor = "rgba(167,139,250,0.35)";
    }
  }
});

// 3. Profesyonel alt bilgi (Footer) ekle
if (!document.getElementById("siteFooter")) {
  const ft = document.createElement("footer");
  ft.id = "siteFooter";
  ft.style.cssText = "text-align:center;padding:28px 16px;margin-top:32px;border-top:1px solid rgba(255,255,255,0.08);color:#64748b;font-size:13px;";
  ft.innerHTML = `© 2026 <strong style="color:#cbd5e1;">BROKENSILENZE</strong> · Tüm hakları saklıdır.`;
  document.body.appendChild(ft);
}

(() => {
  if (window.__BS_I18N_INIT__) return;
  window.__BS_I18N_INIT__ = true;
  const I18N = {
    tr: {
      title: "BROKENSILENZE – Dijital Ürün Vitrini & Yapay Zeka Kaynakları",
      desc: "İçerik üreticileri ve dijital girişimciler için seçilmiş satış ortaklığı ürünleri, yapay zeka araçları ve ücretsiz dijital kaynaklar.",
      heroTitle: "BROKENSILENZE",
      heroSub: "Seçilmiş yapay zeka araçları, dijital ürünler ve başlangıç kaynakları."
    },
    en: {
      title: "BROKENSILENZE – Digital Product Showcase & AI Resources",
      desc: "Curated affiliate products, AI tools, and free digital resources for creators and builders.",
      heroTitle: "BROKENSILENZE",
      heroSub: "Curated AI tools, digital products, and starter resources."
    }
  };
  const params = new URLSearchParams(location.search);
  const initial = (params.get("lang") || localStorage.getItem("bs_lang") || "tr") === "en" ? "en" : "tr";
  function applyLang(next) {
    const t = I18N[next] || I18N.tr;
    localStorage.setItem("bs_lang", next);
    document.documentElement.lang = next;
    document.title = t.title;
    const setMeta = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute("content", val); };
    setMeta('meta[name="description"]', t.desc);
    setMeta('meta[property="og:title"]', t.title);
    setMeta('meta[property="og:description"]', t.desc);
    setMeta('meta[property="og:locale"]', next === "en" ? "en_US" : "tr_TR");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
    document.querySelectorAll(".lang-switch button").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === next));
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".lang-switch button[data-lang]");
    if (b) applyLang(b.dataset.lang);
  });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => applyLang(initial));
  } else {
    applyLang(initial);
  }
})();
