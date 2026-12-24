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
