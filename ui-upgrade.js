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

(() => {
  if (window.__BS_PORTAL_UI__) return;
  window.__BS_PORTAL_UI__ = true;

  const PORTAL_I18N = {
    tr: {
      live: "Sistem Aktif",
      promo: "Fırsatları Yakala, Dijital Setini Kur",
      ctaPrimary: "Hemen Keşfet",
      ctaSecondary: "Kaynakları Gör",
      dealTitle: "Günün Fırsatı",
      hours: "Saat",
      mins: "Dakika",
      secs: "Saniye"
    },
    en: {
      live: "System Online",
      promo: "Catch Deals, Build Your Digital Stack",
      ctaPrimary: "Explore Now",
      ctaSecondary: "View Resources",
      dealTitle: "Deal of the Day",
      hours: "Hours",
      mins: "Mins",
      secs: "Secs"
    }
  };

  function startCountdown(el) {
    const endKey = "bs_deal_end_v1";
    let end = Number(localStorage.getItem(endKey) || 0);
    const now = Date.now();
    if (!end || end <= now) {
      end = now + (7 * 3600 + 48 * 60 + 22) * 1000;
      localStorage.setItem(endKey, String(end));
    }
    const tick = () => {
      const diff = Math.max(0, end - Date.now());
      const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
      const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
      const set = (k, v) => { const n = el.querySelector(`[data-cd="${k}"]`); if (n) n.textContent = v; };
      set("h", h); set("m", m); set("s", s);
    };
    tick();
    setInterval(tick, 1000);
  }

  function mountPortalExtras() {
    if (!document.querySelector(".bs-topbar-strip")) {
      const strip = document.createElement("div");
      strip.className = "bs-topbar-strip";
      strip.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 16px;font-size:12px;background:rgba(15,10,30,.92);border-bottom:1px solid rgba(124,58,237,.35);color:#e9d5ff;flex-wrap:wrap;";
      strip.innerHTML = `<span data-bs-t="live">Sistem Aktif</span><span data-bs-t="promo">Fırsatları Yakala, Dijital Setini Kur</span>`;
      document.body.prepend(strip);
    }

    const main = document.querySelector("main");
    if (main && !document.querySelector(".bs-deal-bar")) {
      const bar = document.createElement("section");
      bar.className = "bs-deal-bar";
      bar.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 20px;padding:14px 18px;border-radius:14px;background:linear-gradient(90deg,rgba(91,33,182,.35),rgba(124,58,237,.18));border:1px solid rgba(167,139,250,.35);flex-wrap:wrap;";
      bar.innerHTML = `
        <strong data-bs-t="dealTitle" style="color:#fff;">Günün Fırsatı</strong>
        <div style="display:flex;gap:8px;font-variant-numeric:tabular-nums;">
          <span style="padding:6px 10px;border-radius:8px;background:#1e1038;color:#fff;"><b data-cd="h">07</b> <small data-bs-t="hours">Saat</small></span>
          <span style="padding:6px 10px;border-radius:8px;background:#1e1038;color:#fff;"><b data-cd="m">48</b> <small data-bs-t="mins">Dakika</small></span>
          <span style="padding:6px 10px;border-radius:8px;background:#1e1038;color:#fff;"><b data-cd="s">22</b> <small data-bs-t="secs">Saniye</small></span>
        </div>`;
      main.prepend(bar);
      startCountdown(bar);
    }

    const syncLang = () => {
      const lang = document.documentElement.lang === "en" ? "en" : "tr";
      const dict = PORTAL_I18N[lang];
      document.querySelectorAll("[data-bs-t]").forEach((el) => {
        const k = el.getAttribute("data-bs-t");
        if (dict[k]) el.textContent = dict[k];
      });
    };
    syncLang();
    document.addEventListener("click", (e) => {
      if (e.target.closest(".lang-switch button[data-lang]")) setTimeout(syncLang, 0);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountPortalExtras);
  } else {
    mountPortalExtras();
  }
})();

(() => {
  if (window.__BS_MOBILE_POLISH__) return;
  window.__BS_MOBILE_POLISH__ = true;

  const style = document.createElement("style");
  style.textContent = `
    .lang-switch { display:inline-flex; gap:4px; padding:3px; border-radius:999px; background:rgba(255,255,255,.08); border:1px solid rgba(167,139,250,.35); margin-bottom:10px; }
    .lang-switch button { border:0; background:transparent; color:#e2e8f0; padding:5px 12px; border-radius:999px; font-weight:700; font-size:12px; cursor:pointer; }
    .lang-switch button.is-active { background:#7c3aed; color:#fff; }
    @media (max-width:640px) {
      .bs-topbar-strip { font-size:11px !important; padding:6px 12px !important; }
      .bs-deal-bar { padding:12px !important; }
    }
  `;
  document.head.appendChild(style);

  const TEXT_MAP_EN = {
    "Ürün veya içerik ara...": "Search products or content...",
    "Ürün veya araç ara...": "Search products or tools...",
    "Giriş Yap": "Sign In",
    "Kayıt Ol": "Sign Up",
    "Yeni dijital ürünler, yapay zeka araçları ve ücretsiz kaynaklar yayında!": "New digital products, AI tools, and free resources are live!",
    "Dijital Ürün & Fırsat Vitrini": "Digital Product & Deal Showcase",
    "İçerik üreticileri, girişimciler ve dijital dünyada büyümek isteyenler için seçilmiş kaynaklar.": "Curated resources for creators, builders, and digital entrepreneurs.",
    "Tümü": "All",
    "Satış Ortaklığı": "Affiliate",
    "Yapay Zeka & Araçlar": "AI & Tools",
    "Ücretsiz Kaynaklar": "Free Resources"
  };

  const mapTR = Object.fromEntries(Object.entries(TEXT_MAP_EN).map(([tr, en]) => [en, tr]));

  function translatePage(lang) {
    const dict = lang === "en" ? TEXT_MAP_EN : mapTR;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const v = node.nodeValue && node.nodeValue.trim();
      if (v && dict[v]) node.nodeValue = node.nodeValue.replace(v, dict[v]);
    }
    document.querySelectorAll("input[placeholder]").forEach((inp) => {
      const ph = inp.placeholder.trim();
      if (dict[ph]) inp.placeholder = dict[ph];
    });
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".lang-switch button[data-lang]");
    if (!btn) return;
    setTimeout(() => translatePage(btn.dataset.lang === "en" ? "en" : "tr"), 0);
  });

  const initial = new URLSearchParams(location.search).get("lang") || localStorage.getItem("bs_lang") || "tr";
  if (initial === "en") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => translatePage("en"));
    } else {
      translatePage("en");
    }
  }
})();

(() => {
  window.__BS_FORCE_LANG__ = function(next) {
    const lang = next === "en" ? "en" : "tr";
    try { localStorage.setItem("bs_lang", lang); } catch (_) {}
    document.documentElement.lang = lang;

    const url = new URL(location.href);
    if (lang === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    history.replaceState(null, "", url.toString());

    document.querySelectorAll(".lang-switch button[data-lang]").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    const dict = lang === "en" ? {
      "BROKENSILENZE – Dijital Ürün Vitrini & Yapay Zeka Kaynakları": "BROKENSILENZE – Digital Product Showcase & AI Resources",
      "Ürün veya içerik ara...": "Search products or content...",
      "Ürün veya araç ara...": "Search products or tools...",
      "Giriş Yap": "Sign In",
      "Kayıt Ol": "Sign Up",
      "Yeni dijital ürünler, yapay zeka araçları ve ücretsiz kaynaklar yayında!": "New digital products, AI tools, and free resources are live!",
      "Dijital Ürün & Fırsat Vitrini": "Digital Product & Deal Showcase",
      "İçerik üreticileri, girişimciler ve dijital dünyada büyümek isteyenler için seçilmiş kaynaklar.": "Curated resources for creators, builders, and digital entrepreneurs.",
      "Tümü": "All",
      "Satış Ortaklığı": "Affiliate",
      "Yapay Zeka & Araçlar": "AI & Tools",
      "Ücretsiz Kaynaklar": "Free Resources",
      "Sistem Aktif": "System Online",
      "Fırsatları Yakala, Dijital Setini Kur": "Catch Deals, Build Your Digital Stack",
      "Günün Fırsatı": "Deal of the Day",
      "Saat": "Hours",
      "Dakika": "Mins",
      "Saniye": "Secs"
    } : {
      "BROKENSILENZE – Digital Product Showcase & AI Resources": "BROKENSILENZE – Dijital Ürün Vitrini & Yapay Zeka Kaynakları",
      "Search products or content...": "Ürün veya içerik ara...",
      "Search products or tools...": "Ürün veya araç ara...",
      "Sign In": "Giriş Yap",
      "Sign Up": "Kayıt Ol",
      "New digital products, AI tools, and free resources are live!": "Yeni dijital ürünler, yapay zeka araçları ve ücretsiz kaynaklar yayında!",
      "Digital Product & Deal Showcase": "Dijital Ürün & Fırsat Vitrini",
      "Curated resources for creators, builders, and digital entrepreneurs.": "İçerik üreticileri, girişimciler ve dijital dünyada büyümek isteyenler için seçilmiş kaynaklar.",
      "All": "Tümü",
      "Affiliate": "Satış Ortaklığı",
      "AI & Tools": "Yapay Zeka & Araçlar",
      "Free Resources": "Ücretsiz Kaynaklar",
      "System Online": "Sistem Aktif",
      "Catch Deals, Build Your Digital Stack": "Fırsatları Yakala, Dijital Setini Kur",
      "Deal of the Day": "Günün Fırsatı",
      "Hours": "Saat",
      "Mins": "Dakika",
      "Secs": "Saniye"
    };

    if (dict[document.title]) document.title = dict[document.title];

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const raw = n.nodeValue;
      if (!raw) continue;
      const trimmed = raw.trim();
      if (trimmed && dict[trimmed]) n.nodeValue = raw.replace(trimmed, dict[trimmed]);
    }

    document.querySelectorAll("input[placeholder]").forEach((inp) => {
      const ph = inp.placeholder.trim();
      if (dict[ph]) inp.placeholder = dict[ph];
    });
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".lang-switch button[data-lang], [data-lang].lang-btn");
    if (!btn) return;
    e.preventDefault();
    window.__BS_FORCE_LANG__(btn.dataset.lang);
  }, true);

  const boot = () => {
    const q = new URLSearchParams(location.search).get("lang");
    let saved = "tr";
    try { saved = localStorage.getItem("bs_lang") || "tr"; } catch (_) {}
    const initial = (q || saved) === "en" ? "en" : "tr";
    window.__BS_FORCE_LANG__(initial);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();

(() => {
  if (window.__BS_3X2_GRID__) return;
  window.__BS_3X2_GRID__ = true;

  const style = document.createElement("style");
  style.id = "bs-portal-3x2-style";
  style.textContent = `
    /* Beyaz kalan ilk arama kutusunu karanlik temaya cek */
    header input[type="search"],
    header input[type="text"],
    .topbar input[type="search"],
    .topbar input[type="text"],
    input[placeholder*="ara"] {
      background: rgba(24, 14, 48, 0.92) !important;
      color: #f3e8ff !important;
      border: 1px solid rgba(167, 139, 250, 0.45) !important;
      border-radius: 10px !important;
      padding: 8px 12px !important;
    }

    /* Tekrarlanan ust giris/arama kutusunu mobilde sikistir */
    @media (max-width: 768px) {
      .hero-auth-card,
      .auth-card,
      .quick-auth {
        display: none !important;
      }
    }

    /* Kategori ve vitrin kartlari: masaustunde 3x2, tablette 2, mobilde 1 */
    .cards-grid,
    .category-grid,
    .portal-grid,
    .grid-3x2,
    main .grid {
      display: grid !important;
      grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
      gap: 16px !important;
      align-items: stretch !important;
    }

    @media (max-width: 960px) {
      .cards-grid,
      .category-grid,
      .portal-grid,
      .grid-3x2,
      main .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      }
    }

    @media (max-width: 600px) {
      .cards-grid,
      .category-grid,
      .portal-grid,
      .grid-3x2,
      main .grid {
        grid-template-columns: 1fr !important;
      }
    }
  `;
  document.head.appendChild(style);
})();

(() => {
  if (window.__BS_PRODUCT_GRID_FINAL__) return;
  window.__BS_PRODUCT_GRID_FINAL__ = true;

  const style = document.createElement("style");
  style.id = "bs-product-grid-final";
  style.textContent = `
    #productGrid, .grid {
      display: grid !important;
      grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
      gap: 16px !important;
      align-items: stretch !important;
    }
    #productGrid .card, .grid .card {
      display: flex !important;
      flex-direction: column !important;
      height: 100% !important;
    }
    #productGrid .card-body, .grid .card-body {
      flex: 1 1 auto !important;
      display: flex !important;
      flex-direction: column !important;
    }
    #productGrid .card-footer, .grid .card-footer {
      margin-top: auto !important;
    }
    @media (max-width: 960px) {
      #productGrid, .grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
    }
    @media (max-width: 600px) {
      #productGrid, .grid { grid-template-columns: 1fr !important; }
    }
  `;
  document.head.appendChild(style);

  const syncCards = () => {
    const isEn = document.documentElement.lang === "en";
    document.querySelectorAll(".card-cta").forEach((el) => {
      const txt = el.textContent.trim();
      if (isEn && txt.startsWith("İncele")) el.textContent = txt.replace("İncele", "Inspect");
      if (!isEn && txt.startsWith("Inspect")) el.textContent = txt.replace("Inspect", "İncele");
    });
  };

  const grid = document.getElementById("productGrid");
  if (grid) {
    new MutationObserver(syncCards).observe(grid, { childList: true, subtree: true });
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest(".lang-switch button[data-lang]")) setTimeout(syncCards, 0);
  }, true);
  setTimeout(syncCards, 200);
})();

(() => {
  if (window.__BS_HERO_COMPACT__) return;
  window.__BS_HERO_COMPACT__ = true;
  const s = document.createElement("style");
  s.id = "bs-hero-compact";
  s.textContent = `
    @media (max-width: 768px) {
      section.hero .auth-box,
      section.hero .hero-card,
      section.hero form,
      section.hero [class*="auth"] {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(s);
})();

(() => {
  if (window.__BS_HEADER_CLEAN__) return;
  window.__BS_HEADER_CLEAN__ = true;

  const s = document.createElement("style");
  s.id = "bs-header-clean";
  s.textContent = `
    #openAuthBtn, #openAdminBtn { display: none !important; }
    header .nav-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    header .search-wrap { flex: 1 1 240px; }
    header .nav-actions { display: flex; gap: 8px; align-items: center; }
    #categoryFilters { display: flex; flex-wrap: wrap; gap: 8px; }
  `;
  document.head.appendChild(s);

  const chipMap = {
    "Tümü": "All",
    "Satış Ortaklığı": "Affiliate",
    "Yapay Zeka & Araçlar": "AI & Tools",
    "Ücretsiz Kaynaklar": "Free Resources"
  };
  const revChip = Object.fromEntries(Object.entries(chipMap).map(([k, v]) => [v, k]));

  const syncChips = () => {
    const isEn = document.documentElement.lang === "en";
    document.querySelectorAll("#categoryFilters .chip").forEach((btn) => {
      const t = btn.textContent.trim();
      if (isEn && chipMap[t]) btn.textContent = chipMap[t];
      if (!isEn && revChip[t]) btn.textContent = revChip[t];
    });
  };

  document.addEventListener("click", (e) => {
    if (e.target.closest(".lang-switch button[data-lang]")) setTimeout(syncChips, 0);
  }, true);
  setTimeout(syncChips, 250);
})();

(() => {
  if (window.__BS_DEDUP_HEADER__) return;
  window.__BS_DEDUP_HEADER__ = true;

  const style = document.createElement("style");
  style.id = "bs-dedup-header";
  style.textContent = `
    .lang-switch {
      display: inline-flex !important;
      margin-left: auto !important;
      margin-bottom: 0 !important;
    }
    .bs-topbar-strip {
      position: sticky;
      top: 0;
      z-index: 50;
    }
  `;
  document.head.appendChild(style);

  const dedup = () => {
    const header = document.querySelector("header");
    if (!header) return;
    const brands = Array.from(document.querySelectorAll("header .brand, .brand"));
    if (brands.length > 1) {
      brands.slice(1).forEach((el) => {
        const box = el.closest("section, .card, .auth-card, .hero-card, div");
        if (box && !header.contains(box) && box.textContent.includes("Kayıt Ol")) {
          box.style.display = "none";
        }
      });
    }
    const sw = document.querySelector(".lang-switch");
    const navInner = document.querySelector("header .nav-inner");
    if (sw && navInner && sw.parentElement !== navInner) {
      navInner.appendChild(sw);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", dedup, { once: true });
  } else {
    dedup();
  }
  setTimeout(dedup, 300);
})();

(() => {
  if (window.__BS_HIDE_OLD_BAR__) return;
  window.__BS_HIDE_OLD_BAR__ = true;

  const hideOld = () => {
    const ann = document.querySelector(".announcement");
    if (!ann) return;
    let prev = ann.previousElementSibling;
    while (prev && !prev.classList.contains("bs-topbar-strip") && !prev.classList.contains("lang-switch")) {
      const nextPrev = prev.previousElementSibling;
      if (prev.tagName !== "SCRIPT" && prev.tagName !== "STYLE") {
        prev.style.display = "none";
      }
      prev = nextPrev;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hideOld, { once: true });
  } else {
    hideOld();
  }
  setTimeout(hideOld, 200);
})();

(() => {
  if (window.__BS_HIDE_DUP_BRAND__) return;
  window.__BS_HIDE_DUP_BRAND__ = true;

  const clean = () => {
    const header = document.querySelector("header");
    document.querySelectorAll("body *").forEach((el) => {
      if (header && header.contains(el)) return;
      if (el.children.length === 0 && el.textContent.trim() === "BROKENSILENZE") {
        const parent = el.parentElement;
        if (parent && parent.children.length <= 2 && !parent.classList.contains("bs-topbar-strip")) {
          parent.style.display = "none";
        } else {
          el.style.display = "none";
        }
      }
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", clean, { once: true });
  } else {
    clean();
  }
  setTimeout(clean, 200);
})();
