/**
 * 昱果短劇 — 全站共用互動腳本
 * 處理站內搜尋高亮、商店購買確認視窗與聯絡表單回饋
 */
document.addEventListener("DOMContentLoaded", () => {
  initSearchForm();
  initShopModal();
  initContactForm();
});

/**
 * 讓導覽列的搜尋列支援即時搜尋並捲動至頁面上符合的區塊
 */
function initSearchForm() {
  const searchForm = document.querySelector("[data-site-search]");
  if (!searchForm) return;

  const input = searchForm.querySelector('input[type="search"]');
  if (!input) return;

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const keyword = input.value.trim().toLowerCase();

    document
      .querySelectorAll(".search-highlight")
      .forEach((el) => el.classList.remove("search-highlight"));

    if (!keyword) return;

    const candidates = document.querySelectorAll(
      "main h1, main h2, main h3, main p, main li, main td"
    );
    const match = Array.from(candidates).find((el) =>
      el.textContent.toLowerCase().includes(keyword)
    );

    if (match) {
      const target = match.closest("section, .card, .row") || match;
      target.classList.add("search-highlight");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => target.classList.remove("search-highlight"), 2500);
    } else {
      window.alert(`在本頁找不到符合「${input.value.trim()}」的內容。`);
    }
  });
}

/**
 * 商店頁點擊購買按鈕時，將商品名稱與價格帶入確認 Modal
 */
function initShopModal() {
  const modalEl = document.getElementById("purchaseModal");
  if (!modalEl || typeof bootstrap === "undefined") return;

  const modal = new bootstrap.Modal(modalEl);
  const nameEl = document.getElementById("modalProductName");
  const priceEl = document.getElementById("modalProductPrice");
  const confirmBtn = document.getElementById("confirmPurchaseBtn");
  const statusEl = document.getElementById("purchaseStatus");

  document.querySelectorAll("[data-buy-product]").forEach((button) => {
    button.addEventListener("click", () => {
      if (nameEl) nameEl.textContent = button.dataset.buyProduct || "";
      if (priceEl) priceEl.textContent = button.dataset.buyPrice || "";
      if (statusEl) statusEl.classList.add("d-none");
      modal.show();
    });
  });

  if (confirmBtn && statusEl) {
    confirmBtn.addEventListener("click", () => {
      statusEl.classList.remove("d-none");
    });
  }
}

/**
 * 聯絡頁表單驗證與送出回饋
 */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("contactFeedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }
    feedback.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  });
}
