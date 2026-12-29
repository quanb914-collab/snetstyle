const SNETSTYLE_CART_KEY = "snetstyle_cart_v1";

function formatVnd(amount) {
  const cfg = typeof SNETSTYLE_CONFIG !== "undefined" ? SNETSTYLE_CONFIG.store : null;
  const locale = cfg ? cfg.locale : "vi-VN";
  const currency = cfg ? cfg.currency : "₫";
  return `${Number(amount || 0).toLocaleString(locale)}${currency}`;
}

function getCart() {
  try {
    const raw = localStorage.getItem(SNETSTYLE_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(SNETSTYLE_CART_KEY, JSON.stringify(items));
  updateCartBadges();
}

function addToCart(item) {
  const cart = getCart();
  const idx = cart.findIndex(
    (x) => x.id === item.id && x.variant === item.variant
  );

  if (idx >= 0) {
    cart[idx].qty += item.qty || 1;
  } else {
    cart.push({ ...item, qty: item.qty || 1 });
  }
  saveCart(cart);
}

function updateCartBadges() {
  const totalQty = getCart().reduce((sum, item) => sum + (item.qty || 0), 0);
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = totalQty;
  });
}

function renderSharedChrome() {
  if (typeof SNETSTYLE_CONFIG === "undefined") return;
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const navEl = document.getElementById("header-nav");
  if (navEl) {
    navEl.innerHTML = SNETSTYLE_CONFIG.nav.header
      .map((item) => {
        const active = item.href === currentPage ? ' class="active"' : "";
        return `<li><a href="${item.href}"${active}>${item.label}</a></li>`;
      })
      .join("");
  }

  const brandEl = document.getElementById("brand-name");
  if (brandEl) brandEl.textContent = SNETSTYLE_CONFIG.brand.name;

  const footerEl = document.getElementById("footer-content");
  if (footerEl) {
    const { brand, contact, nav } = SNETSTYLE_CONFIG;
    footerEl.innerHTML = `
      <div class="footer-grid">
        <div>
          <h4>${brand.name}</h4>
          <ul class="footer-list">
            <li>${brand.tagline}</li>
            <li>${brand.warehouseNote}</li>
          </ul>
        </div>
        <div>
          <h4>Mua sắm</h4>
          <ul class="footer-list">
            ${nav.footerShop.map((t) => `<li>${t}</li>`).join("")}
          </ul>
        </div>
        <div>
          <h4>Hỗ trợ</h4>
          <ul class="footer-list">
            ${nav.footerSupport.map((t) => `<li>${t}</li>`).join("")}
          </ul>
        </div>
        <div>
          <h4>Liên hệ</h4>
          <ul class="footer-list">
            <li>${contact.shortAddress}</li>
            <li>${contact.phone}</li>
            <li>${contact.email}</li>
          </ul>
        </div>
      </div>
      <p style="margin-top:28px;color:#b8b0a9;">${brand.copyright}</p>
    `;
  }

  const toggleBtn = document.getElementById("menu-toggle");
  if (toggleBtn && navEl) {
    toggleBtn.addEventListener("click", () => {
      navEl.classList.toggle("is-open");
    });
  }

  updateCartBadges();
}

document.addEventListener("DOMContentLoaded", renderSharedChrome);