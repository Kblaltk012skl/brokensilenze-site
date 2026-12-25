(() => {
  if (window.__BS_PORTAL_V13__) return;
  window.__BS_PORTAL_V13__ = true;

  // 1) CSS: Tasarımdaki tüm neon mor, kart, banner ve alt menü stilleri
  const style = document.createElement("style");
  style.id = "bs-portal-v13-css";
  style.textContent = `
    :root {
      --bg-deep: #090612;
      --bg-card: #130e24;
      --bg-card-2: #1b1233;
      --neon-purple: #8b3dff;
      --neon-pink: #c026d3;
      --neon-glow: rgba(139, 61, 255, 0.45);
      --border-soft: rgba(167, 139, 250, 0.28);
      --text-main: #f8f5ff;
      --text-dim: #b4a7d6;
    }

    html, body {
      background:
        radial-gradient(circle at 15% 10%, rgba(139, 61, 255, 0.22), transparent 36%),
        radial-gradient(circle at 85% 28%, rgba(192, 38, 211, 0.16), transparent 34%),
        #090612 !important;
      color: var(--text-main) !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      padding-bottom: 84px !important;
    }

    /* Eski üst şeritleri gizle */
    .bs-topbar-strip, .announcement, header {
      display: none !important;
    }

    /* Yeni Üst Bar */
    .v13-header {
      position: sticky;
      top: 0;
      z-index: 90;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      background: rgba(9, 6, 18, 0.88);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border-soft);
    }
    .v13-h-left, .v13-h-right {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .v13-icon-btn {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      border: 1px solid var(--border-soft);
      background: rgba(25, 17, 46, 0.85);
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      position: relative;
      font-size: 16px;
    }
    .v13-notif-dot {
      position: absolute;
      top: -4px;
      right: -4px;
      background: #ef4444;
      color: #fff;
      font-size: 10px;
      font-weight: 700;
      width: 16px;
      height: 16px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .v13-brand-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      color: #fff;
    }
    .v13-logo {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: linear-gradient(135deg, #6d28d9, #c026d3);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 14px var(--neon-glow);
      font-size: 18px;
    }
    .v13-brand-text {
      line-height: 1.05;
    }
    .v13-brand-text strong {
      font-size: 17px;
      letter-spacing: 0.6px;
      display: block;
    }
    .v13-brand-text strong span {
      color: #c084fc;
    }
    .v13-brand-text small {
      font-size: 10px;
      color: var(--text-dim);
    }

    /* Hero Banner */
    .v13-shell {
      max-width: 1120px;
      margin: 0 auto;
      padding: 12px 14px 20px;
    }
    .v13-hero {
      position: relative;
      overflow: hidden;
      border-radius: 20px;
      border: 1px solid rgba(168, 85, 247, 0.42);
      background:
        radial-gradient(circle at 82% 42%, rgba(168, 85, 247, 0.48), transparent 44%),
        linear-gradient(125deg, #160c2e 0%, #241049 55%, #120824 100%);
      padding: 22px 18px 26px;
      margin-bottom: 12px;
      box-shadow: 0 10px 30px rgba(88, 28, 135, 0.32);
    }
    .v13-hero h2 {
      margin: 0 0 8px;
      font-size: 26px;
      line-height: 1.16;
      font-weight: 800;
      max-width: 280px;
    }
    .v13-hero h2 span {
      background: linear-gradient(90deg, #c084fc, #e879f9);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .v13-hero p {
      margin: 0 0 16px;
      font-size: 13px;
      color: #d8cef0;
      max-width: 240px;
      line-height: 1.45;
    }
    .v13-cta {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border-radius: 999px;
      border: none;
      background: linear-gradient(90deg, #7c3aed, #a855f7);
      color: #fff;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
      box-shadow: 0 0 18px rgba(139, 92, 246, 0.65);
    }
    .v13-hero-art {
      position: absolute;
      right: 12px;
      bottom: 8px;
      width: 118px;
      height: 118px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      filter: drop-shadow(0 0 18px rgba(192, 38, 211, 0.65));
    }
    .v13-dots {
      display: flex;
      gap: 6px;
      justify-content: center;
      margin-top: 14px;
    }
    .v13-dots span {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: rgba(255,255,255,0.28);
    }
    .v13-dots span.active {
      width: 18px;
      background: #c084fc;
    }

    /* Duyuru şeridi */
    .v13-ticker {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      border-radius: 12px;
      background: linear-gradient(90deg, rgba(109, 40, 217, 0.28), rgba(25, 16, 48, 0.9));
      border: 1px solid var(--border-soft);
      font-size: 12px;
      color: #efe9ff;
      margin-bottom: 12px;
    }
    .v13-ticker .bolt { color: #c084fc; font-size: 15px; }
    .v13-ticker .arrow { margin-left: auto; color: #c084fc; }

    /* Arama satırı */
    .v13-search-row {
      display: flex;
      gap: 8px;
      margin-bottom: 14px;
    }
    .v13-search-box {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      background: rgba(21, 14, 39, 0.95);
      border: 1px solid var(--border-soft);
      border-radius: 12px;
      padding: 0 12px;
    }
    .v13-search-box input {
      width: 100%;
      background: transparent !important;
      border: none !important;
      outline: none !important;
      color: #fff !important;
      padding: 11px 0 !important;
      font-size: 13px !important;
    }
    .v13-filter-btn {
      width: 42px;
      border-radius: 12px;
      border: 1px solid var(--border-soft);
      background: rgba(21, 14, 39, 0.95);
      color: #d8b4fe;
      cursor: pointer;
      font-size: 16px;
    }

    /* Günün Fırsatı kartı */
    .v13-deal {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 14px;
      border-radius: 18px;
      border: 1px solid rgba(168, 85, 247, 0.45);
      background: linear-gradient(115deg, #241046 0%, #150c2b 60%, #2a124d 100%);
      margin-bottom: 16px;
      box-shadow: 0 8px 24px rgba(109, 40, 217, 0.25);
    }
    .v13-deal-gift {
      font-size: 40px;
      filter: drop-shadow(0 0 12px rgba(168, 85, 247, 0.8));
      flex-shrink: 0;
    }
    .v13-deal-mid {
      flex: 1;
      min-width: 0;
    }
    .v13-deal-title {
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.6px;
      color: #f3e8ff;
      margin-bottom: 6px;
    }
    .v13-timer {
      display: flex;
      gap: 6px;
    }
    .v13-tbox {
      background: rgba(9, 6, 18, 0.8);
      border: 1px solid rgba(168, 85, 247, 0.35);
      border-radius: 8px;
      padding: 4px 7px;
      text-align: center;
      min-width: 42px;
    }
    .v13-tbox strong {
      display: block;
      font-size: 14px;
      line-height: 1.1;
    }
    .v13-tbox small {
      font-size: 9px;
      color: var(--text-dim);
    }
    .v13-deal-right {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    .v13-deal-btn {
      border: none;
      border-radius: 999px;
      padding: 8px 12px;
      font-size: 11px;
      font-weight: 700;
      color: #fff;
      background: linear-gradient(90deg, #7c3aed, #c026d3);
      cursor: pointer;
      white-space: nowrap;
    }
    .v13-limited {
      font-size: 10px;
      color: #fcd34d;
      white-space: nowrap;
    }

    /* Mevcut main içindeki başlık ve filtreler */
    main {
      max-width: 1120px !important;
      margin: 0 auto !important;
      padding: 0 14px 20px !important;
    }
    section.hero {
      text-align: left !important;
      padding: 4px 2px 10px !important;
      margin: 0 !important;
      background: transparent !important;
      border: none !important;
    }
    section.hero h1 {
      font-size: 19px !important;
      margin: 0 0 4px !important;
      color: #fff !important;
    }
    section.hero h1::before {
      content: "⭐ ";
    }
    section.hero p {
      font-size: 12px !important;
      color: var(--text-dim) !important;
      margin: 0 !important;
    }

    /* Yatay kaydırılabilir kategori çipleri */
    #categoryFilters {
      display: flex !important;
      flex-wrap: nowrap !important;
      overflow-x: auto !important;
      gap: 8px !important;
      padding: 10px 0 14px !important;
      scrollbar-width: none;
    }
    #categoryFilters::-webkit-scrollbar { display: none; }
    #categoryFilters .chip {
      flex-shrink: 0 !important;
      border-radius: 999px !important;
      border: 1px solid var(--border-soft) !important;
      background: rgba(21, 14, 39, 0.9) !important;
      color: #e9d5ff !important;
      padding: 7px 13px !important;
      font-size: 12px !important;
      font-weight: 600 !important;
    }
    #categoryFilters .chip.active {
      background: linear-gradient(90deg, #7c3aed, #a855f7) !important;
      border-color: transparent !important;
      color: #fff !important;
      box-shadow: 0 0 14px rgba(139, 92, 246, 0.55) !important;
    }

    /* Ürün Grid: Masaüstünde 3 sütun, mobilde 2 sütun (görseldeki gibi) */
    #productGrid, .grid {
      display: grid !important;
      grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
      gap: 12px !important;
    }
    @media (max-width: 768px) {
      #productGrid, .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 10px !important;
      }
    }
    #productGrid .card, .grid .card {
      background: linear-gradient(180deg, #17102c 0%, #100b1e 100%) !important;
      border: 1px solid rgba(167, 139, 250, 0.28) !important;
      border-radius: 16px !important;
      overflow: hidden !important;
      position: relative !important;
      display: flex !important;
      flex-direction: column !important;
    }
    #productGrid .card-cover {
      height: 112px !important;
      position: relative !important;
    }
    .v13-badge-left {
      position: absolute;
      top: 8px;
      left: 8px;
      z-index: 2;
      font-size: 10px;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 999px;
      color: #fff;
      background: linear-gradient(90deg, #ec4899, #9333ea);
    }
    .v13-badge-right {
      position: absolute;
      top: 8px;
      right: 8px;
      z-index: 2;
      font-size: 10px;
      font-weight: 800;
      padding: 4px 6px;
      border-radius: 8px;
      line-height: 1.05;
      text-align: center;
      color: #fff;
      background: rgba(88, 28, 135, 0.92);
      border: 1px solid rgba(216, 180, 254, 0.45);
    }
    #productGrid .card-body {
      padding: 10px !important;
      flex: 1 1 auto !important;
      display: flex !important;
      flex-direction: column !important;
    }
    #productGrid .card-title {
      font-size: 13px !important;
      line-height: 1.25 !important;
      margin: 0 0 4px !important;
      color: #fff !important;
    }
    #productGrid .card-desc {
      font-size: 11px !important;
      line-height: 1.35 !important;
      color: var(--text-dim) !important;
      margin: 0 0 8px !important;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    #productGrid .card-footer {
      margin-top: auto !important;
      padding: 8px 10px 10px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 6px !important;
      border-top: 1px solid rgba(167, 139, 250, 0.14) !important;
    }
    .v13-rating {
      font-size: 10px;
      color: #fcd34d;
      white-space: nowrap;
    }
    #productGrid .card-cta {
      background: linear-gradient(90deg, #6d28d9, #9333ea) !important;
      color: #fff !important;
      border-radius: 999px !important;
      padding: 5px 10px !important;
      font-size: 10px !important;
      font-weight: 700 !important;
      white-space: nowrap !important;
    }

    /* Güven şeridi (7/24 Destek YOK) */
    .v13-trust {
      margin: 18px 14px 10px;
      padding: 12px 14px;
      border-radius: 14px;
      border: 1px solid var(--border-soft);
      background: rgba(21, 14, 39, 0.92);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-size: 12px;
      color: #e9d5ff;
      text-align: center;
    }

    /* Sabit Alt Gezinme Çubuğu */
    .v13-bottom-nav {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 95;
      height: 64px;
      background: rgba(10, 7, 20, 0.95);
      backdrop-filter: blur(12px);
      border-top: 1px solid var(--border-soft);
      display: grid;
      grid-template-columns: repeat(4, 1fr);
    }
    .v13-bnav-item {
      border: none;
      background: transparent;
      color: var(--text-dim);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      font-size: 10px;
      cursor: pointer;
    }
    .v13-bnav-item span.ico { font-size: 18px; }
    .v13-bnav-item.active {
      color: #e879f9;
      font-weight: 700;
    }

    .v13-header {
      gap: 8px !important;
      padding: 10px 12px !important;
    }
    .v13-brand-text strong {
      font-size: 14px !important;
    }
    .v13-brand-text small {
      display: none !important;
    }
    .v13-icon-btn {
      width: 32px !important;
      height: 32px !important;
      font-size: 14px !important;
    }
    .v13-shell, main, #productGrid {
      display: block !important;
      visibility: visible !important;
      opacity: 1 !important;
      position: relative !important;
      z-index: 10 !important;
    }
    #productGrid {
      display: grid !important;
    }

  `;
  document.head.appendChild(style);

  // 2) Yeni Üst Bar, Hero, Ticker, Arama ve Günün Fırsatı Ekle
  const main = document.querySelector("main");
  if (!main) return;

  const header = document.createElement("div");
  header.className = "v13-header";
  header.innerHTML = `
    <div class="v13-h-left">
      <button type="button" class="v13-icon-btn" id="v13MenuBtn" aria-label="Menü">☰</button>
      <a href="#" class="v13-brand-wrap">
        <div class="v13-logo">🐺</div>
        <div class="v13-brand-text">
          <strong>BROKEN<span>SILENZE</span></strong>
          <small>Dijital Dünyanın Güvenilir Adresi</small>
        </div>
      </a>
    </div>
    <div class="v13-h-right">
      <button type="button" class="v13-icon-btn" id="v13LangBtn" title="Dil">TR</button>
      <button type="button" class="v13-icon-btn" id="v13NotifBtn" aria-label="Bildirimler">🔔<span class="v13-notif-dot">3</span></button>
      <button type="button" class="v13-icon-btn" id="v13ProfileBtn" aria-label="Profil">👤</button>
    </div>
  `;
  document.body.insertBefore(header, document.body.firstChild);

  const shell = document.createElement("div");
  shell.className = "v13-shell";
  shell.innerHTML = `
    <div class="v13-hero">
      <h2>Dijital Dünyada<br>Yeni Nesil <span>Deneyim</span></h2>
      <p>Oyun, yazılım ve daha fazlası için en iyi çözümler burada!</p>
      <button type="button" class="v13-cta" id="v13ExploreBtn">Keşfet →</button>
      <div class="v13-hero-art">
        <div style="font-size:28px;margin-bottom:-8px;">👑</div>
        <div style="font-size:58px;line-height:1;">🥷</div>
      </div>
      <div class="v13-dots">
        <span class="active"></span><span></span><span></span><span></span>
      </div>
    </div>

    <div class="v13-ticker">
      <span class="bolt">⚡</span>
      <span>Yeni dijital ürünler, yapay zeka araçları ve ücretsiz kaynaklar yayında!</span>
      <span class="arrow">›</span>
    </div>

    <div class="v13-search-row">
      <div class="v13-search-box">
        <span>🔍</span>
        <input type="text" id="v13SearchInput" placeholder="Ürün, araç veya fırsat ara..." />
      </div>
      <button type="button" class="v13-filter-btn" id="v13FilterBtn" aria-label="Filtre">🎛️</button>
    </div>

    <div class="v13-deal" id="v13DealBox">
      <div class="v13-deal-gift">🎁</div>
      <div class="v13-deal-mid">
        <div class="v13-deal-title">GÜNÜN FIRSATI</div>
        <div class="v13-timer">
          <div class="v13-tbox"><strong id="v13H">06</strong><small>Saat</small></div>
          <div class="v13-tbox"><strong id="v13M">52</strong><small>Dakika</small></div>
          <div class="v13-tbox"><strong id="v13S">14</strong><small>Saniye</small></div>
        </div>
      </div>
      <div class="v13-deal-right">
        <button type="button" class="v13-deal-btn" id="v13DealBtn">Fırsatı Yakala →</button>
        <div class="v13-limited">🔥 Sınırlı Süre!</div>
      </div>
    </div>
  `;
  header.insertAdjacentElement('afterend', shell);

  // Alt güven şeridi (7/24 destek olmadan)
  const trust = document.createElement("div");
  trust.className = "v13-trust";
  trust.innerHTML = `🛡️ <strong>Güvenli Alışveriş</strong> &nbsp;•&nbsp; <strong>Anında Teslimat</strong>`;
  main.parentNode.insertBefore(trust, main.nextSibling);

  // Sabit Alt Gezinme Çubuğu
  const bnav = document.createElement("nav");
  bnav.className = "v13-bottom-nav";
  bnav.innerHTML = `
    <button type="button" class="v13-bnav-item active" data-target="top"><span class="ico">🏠</span><span>Ana Sayfa</span></button>
    <button type="button" class="v13-bnav-item" data-target="grid"><span class="ico">⊞</span><span>Vitrin</span></button>
    <button type="button" class="v13-bnav-item" data-target="deal"><span class="ico">🏷️</span><span>Fırsatlar</span></button>
    <button type="button" class="v13-bnav-item" data-target="auth"><span class="ico">👤</span><span>Profilim</span></button>
  `;
  document.body.appendChild(bnav);

  // 3) Etkileşimleri mevcut siteye bağla
  const realSearch = document.getElementById("searchInput");
  const v13Search = document.getElementById("v13SearchInput");
  if (realSearch && v13Search) {
    v13Search.addEventListener("input", () => {
      realSearch.value = v13Search.value;
      realSearch.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }

  document.getElementById("v13ExploreBtn")?.addEventListener("click", () => {
    document.getElementById("productGrid")?.scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("v13DealBtn")?.addEventListener("click", () => {
    document.getElementById("productGrid")?.scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("v13FilterBtn")?.addEventListener("click", () => {
    document.getElementById("categoryFilters")?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  document.getElementById("v13ProfileBtn")?.addEventListener("click", () => {
    if (typeof window.openAuthModal === "function") window.openAuthModal("login");
  });
  document.getElementById("v13MenuBtn")?.addEventListener("click", () => {
    document.getElementById("categoryFilters")?.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Dil butonu (mevcut TR/EN switch ile senkron)
  const v13LangBtn = document.getElementById("v13LangBtn");
  v13LangBtn?.addEventListener("click", () => {
    const next = document.documentElement.lang === "en" ? "tr" : "en";
    const btn = document.querySelector(`.lang-switch button[data-lang="${next}"]`);
    if (btn) btn.click();
    v13LangBtn.textContent = next.toUpperCase();
  });

  // Alt menü geçişleri
  bnav.querySelectorAll(".v13-bnav-item").forEach((item) => {
    item.addEventListener("click", () => {
      bnav.querySelectorAll(".v13-bnav-item").forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
      const t = item.dataset.target;
      if (t === "top") window.scrollTo({ top: 0, behavior: "smooth" });
      if (t === "grid") document.getElementById("productGrid")?.scrollIntoView({ behavior: "smooth" });
      if (t === "deal") document.getElementById("v13DealBox")?.scrollIntoView({ behavior: "smooth", block: "center" });
      if (t === "auth" && typeof window.openAuthModal === "function") window.openAuthModal("login");
    });
  });

  // 4) Canlı geri sayım
  let left = 6 * 3600 + 52 * 60 + 14;
  setInterval(() => {
    if (left > 0) left--;
    const h = String(Math.floor(left / 3600)).padStart(2, "0");
    const m = String(Math.floor((left % 3600) / 60)).padStart(2, "0");
    const s = String(left % 60).padStart(2, "0");
    const hEl = document.getElementById("v13H");
    const mEl = document.getElementById("v13M");
    const sEl = document.getElementById("v13S");
    if (hEl) hEl.textContent = h;
    if (mEl) mEl.textContent = m;
    if (sEl) sEl.textContent = s;
  }, 1000);

  // 5) Ürün kartlarına rozet, indirim etiketi ve yıldız puanı ekle
  const badges = [
    { left: "🔥 En Popüler", right: "%50\nİndirim", rating: "⭐ 4.9 (142)" },
    { left: "🌱 Yeni", right: "%40\nİndirim", rating: "⭐ 4.8 (89)" },
    { left: "💎 Çok Satan", right: "%60\nİndirim", rating: "⭐ 5.0 (210)" },
    { left: "SaaS", right: "%45\nİndirim", rating: "⭐ 4.7 (64)" },
  ];

  const decorateCards = () => {
    document.querySelectorAll("#productGrid .card").forEach((card, i) => {
      if (card.dataset.v13Done) return;
      card.dataset.v13Done = "1";
      const meta = badges[i % badges.length];
      const cover = card.querySelector(".card-cover");
      if (cover) {
        const bl = document.createElement("span");
        bl.className = "v13-badge-left";
        bl.textContent = meta.left;
        const br = document.createElement("span");
        br.className = "v13-badge-right";
        br.innerText = meta.right;
        cover.appendChild(bl);
        cover.appendChild(br);
      }
      const footer = card.querySelector(".card-footer");
      if (footer && !footer.querySelector(".v13-rating")) {
        const r = document.createElement("span");
        r.className = "v13-rating";
        r.textContent = meta.rating;
        footer.insertBefore(r, footer.firstChild);
      }
    });
  };

  const grid = document.getElementById("productGrid");
  if (grid) {
    new MutationObserver(decorateCards).observe(grid, { childList: true });
    setTimeout(decorateCards, 300);
  }
})();

(() => {
  const s = document.createElement("style");
  s.textContent = `
    html, body {
      overflow-y: auto !important;
      overflow-x: hidden !important;
      height: auto !important;
      min-height: 100vh !important;
      padding-bottom: 96px !important;
    }
    main, section.hero, #categoryFilters, #productGrid, .v13-trust {
      display: block !important;
      visibility: visible !important;
      opacity: 1 !important;
      position: relative !important;
      z-index: 20 !important;
    }
    #categoryFilters {
      display: flex !important;
    }
    #productGrid {
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      gap: 10px !important;
    }
    @media (min-width: 769px) {
      #productGrid {
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
      }
    }
  `;
  document.head.appendChild(s);

  const ensureVisible = () => {
    const deal = document.getElementById("v13DealBox");
    const main = document.querySelector("main");
    if (deal && main && deal.parentElement && deal.parentElement.nextElementSibling !== main) {
      deal.parentElement.insertAdjacentElement("afterend", main);
    }
  };
  setTimeout(ensureVisible, 150);
  setTimeout(ensureVisible, 600);
})();

(() => {
  const s = document.createElement("style");
  s.id = "bs-v16-click-fix";
  s.textContent = `
    /* Rozetler tıklamayı engellemesin */
    .v13-badge-left, .v13-badge-right {
      pointer-events: none !important;
    }

    /* Kart ve butonlar her zaman tıklanabilir olsun */
    #productGrid .card, #productGrid .card-cta, #productGrid a, #productGrid button {
      pointer-events: auto !important;
      cursor: pointer !important;
    }

    /* Modallar her zaman en üstte açılsın */
    .modal, .modal-backdrop, [id*="Modal"], [id*="modal"] {
      z-index: 200 !important;
    }

    /* Kart alt satır taşmasını düzelt: üstte puan, altta fiyat + İncele */
    #productGrid .card-footer {
      flex-wrap: wrap !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 6px !important;
      padding: 8px 10px 10px !important;
    }
    .v13-rating {
      flex: 0 0 100% !important;
      font-size: 11px !important;
      margin-bottom: 2px !important;
    }
    #productGrid .card-cta {
      padding: 5px 10px !important;
      font-size: 11px !important;
      flex-shrink: 0 !important;
    }
  `;
  document.head.appendChild(s);

  
})();

(() => {
  const s = document.createElement("style");
  s.id = "bs-v18-modal-fix";
  s.textContent = `
    .modal-backdrop {
      position: fixed !important;
      inset: 0 !important;
      z-index: 9999 !important;
      pointer-events: auto !important;
    }
    .modal-backdrop.open {
      display: flex !important;
      opacity: 1 !important;
      visibility: visible !important;
      pointer-events: auto !important;
    }
    .modal-backdrop .modal {
      position: relative !important;
      z-index: 10000 !important;
      opacity: 1 !important;
      visibility: visible !important;
    }
    .v13-badge-left, .v13-badge-right, .v13-rating {
      pointer-events: none !important;
    }
  `;
  document.head.appendChild(s);
})();
