function showToast(msg, isError = false) {
  let box = document.getElementById("toastBox");
  if (!box) {
    box = document.createElement("div");
    box.id = "toastBox";
    box.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);padding:12px 20px;border-radius:10px;color:#fff;font-size:14px;font-weight:500;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,0.45);transition:opacity .3s;max-width:90%;text-align:center;";
    document.body.appendChild(box);
  }
  box.style.background = isError ? "#dc2626" : "#6d28d9";
  box.style.border = isError ? "1px solid #f87171" : "1px solid #a78bfa";
  box.textContent = msg;
  box.style.opacity = "1";
  box.style.display = "block";
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { box.style.opacity = "0"; setTimeout(() => box.style.display = "none", 300); }, 3200);
}
window.alert = (m) => showToast(m, String(m).toLowerCase().includes("hata"));
