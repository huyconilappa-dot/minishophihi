/* ------------------- DATA mẫu sản phẩm ------------------- */
const PRODUCTS = [
  {
    id: 1,
    name: "Áo cardigan nam phong cách Hàn Quốc",
    price: 164999,
    img: "https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lm32b9lozbvje3.webp",
    category: "Áo",
    discount: 15,
    rating: 4.5,
    description:
      "Áo cardigan nam chất liệu len mềm mại, phong cách Hàn Quốc, giữ ấm tốt, có 4 màu: đen, xám, be, navy.",
  },
  {
    id: 2,
    name: "Dép bánh mì nữ dễ thương đế dày",
    price: 42000,
    img: "https://down-vn.img.susercontent.com/file/cn-11134207-7r98o-luipi16v2y80a2.webp",
    category: "Giày dép",
    discount: 10,
    rating: 4.3,
    description:
      "Dép bánh mì đế dày 3cm, êm ái, chống trơn trượt, nhiều màu pastel dễ thương.",
  },
  {
    id: 3,
    name: "Nhẫn thời trang nam mạ bạc cao cấp",
    price: 29000,
    img: "https://down-vn.img.susercontent.com/file/sg-11134301-7rdys-lyk6z165bj1k7c.webp",
    category: "Phụ kiện",
    rating: 4.7,
    description:
      "Nhẫn mạ bạc sáng bóng, không gỉ, thiết kế tối giản, size từ 6-12.",
  },
  {
    id: 4,
    name: "Áo thun cổ tròn form rộng unisex",
    price: 99000,
    img: "https://aothunnhatrang.com/wp-content/uploads/2022/12/kiotviet_e4a5d42d06c878fc1d91f152060d1a8b.jpg",
    category: "Áo",
    discount: 25,
    rating: 4.4,
    description:
      "Áo thun cotton 100%, form rộng thoải mái, in hình độc đáo, size S-XXL.",
  },
  {
    id: 5,
    name: "Quần jean nữ rách gối cao cấp",
    price: 239000,
    img: "https://cdn.boo.vn/media/catalog/product/1/_/1.2.21.1.24.003.124.01.30600015_1__4.jpg",
    category: "Quần",
    discount: 30,
    rating: 4.6,
    description:
      "Quần jean denim cao cấp, kiểu dáng skinny, rách gối thời trang, size 26-32.",
  },
  {
    id: 6,
    name: "Túi vải mini thời trang đi chơi",
    price: 75900,
    img: "https://cf.shopee.vn/file/809416a75aa9982544f46701a0f2c44a",
    category: "Túi xách",
    rating: 4.2,
    description:
      "Túi vải canvas, có khóa kéo, ngăn chính rộng, dây đeo có thể điều chỉnh.",
  },
  {
    id: 7,
    name: "Kính thời trang unisex",
    price: 29000,
    img: "https://cf.shopee.vn/file/ccf55bc09846c7b932c5864f2bfb49ec",
    category: "Phụ kiện",
    rating: 4.9,
    description:
      "Kính thời trang chống UV, gọng nhựa dẻo, nhiều màu sắc, phù hợp cả nam và nữ.",
  },
  {
    id: 8,
    name: "Quần sọc kẻ nữ công sở",
    price: 55809,
    img: "https://tse2.mm.bing.net/th/id/OIP.FhhJYGDBIEz5wQDUgDYjPQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "Quần",
    rating: 5.0,
    description:
      "Quần tây sọc kẻ, chất liệu vải tixi cao cấp, form thẳng, phù hợp công sở.",
  },
  {
    id: 9,
    name: "Balo đi học cute",
    price: 301090,
    img: "https://tse4.mm.bing.net/th/id/OIP.1Q6zpsvmRtPkFMgA4Ef2EQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "Túi xách",
    discount: 11,
    rating: 3.7,
    description:
      "Balo hình thú ngộ nghĩnh, ngăn laptop 15 inch, nhiều ngăn tiện lợi.",
  },
  {
    id: 10,
    name: "Áo khoác dù nam chống nước",
    price: 189000,
    img: "https://th.bing.com/th/id/OIP.hiNPq-O_JyH_Ve7Q55wSVgHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "Áo khoác",
    rating: 4.8,
    description:
      "Áo khoác dù chống nước, có mũ trùm, nhiều túi, màu sắc trung tính.",
  },
  {
    id: 11,
    name: "Giày thể thao nữ êm ái",
    price: 159000,
    img: "https://th.bing.com/th/id/R.ea3ce5045984504ad284d18657cb0b0d?rik=L2hNuEh3TkLfxg&pid=ImgRaw&r=0",
    category: "Giày dép",
    rating: 4.5,
    description:
      "Giày thể thao đế êm, nhẹ, thiết kế năng động, phù hợp chạy bộ và tập gym.",
  },
  {
    id: 12,
    name: "Balo laptop chống nước",
    price: 129000,
    img: "https://tse2.mm.bing.net/th/id/OIP.2m28LASBohg69nbHdJkMbQHaHY?rs=1&pid=ImgDetMain&o=7&rm=3",
    category: "Túi xách",
    discount: 15,
    rating: 4.7,
    description:
      "Balo chống nước, ngăn đựng laptop 15.6 inch, có ngăn chống sốc.",
  },
];

/* ------------- State: cart, coupon, user ---------------- */
/* ------------- State: cart, coupon, user, pending orders ---------------- */
let cart = JSON.parse(localStorage.getItem("matmat_cart") || "[]");
let coupon = JSON.parse(localStorage.getItem("matmat_coupon") || "null");
let currentMethod = "zalopay";
function getCurrentUser() {
  return JSON.parse(localStorage.getItem("matmat_user") || "null");
}

function updateUserUI() {
  const user = getCurrentUser();
  const userText = document.getElementById("userText");
  const userMenu = document.getElementById("userMenu");

  if (user) {
    const displayName = user.name || user.email.split("@")[0];
    userText.textContent = displayName;

    userMenu.innerHTML = `
            <div class="user-info">${displayName}</div>
            <div class="menu-item" onclick="viewProfile()">Thông tin cá nhân</div>
            <div class="menu-item" onclick="viewOrders()">Đơn hàng của tôi</div>
            <div class="menu-item" onclick="logout()">Đăng xuất</div>
        `;
  } else {
    userText.textContent = "Đăng nhập";
    userMenu.innerHTML = `
            <div class="menu-item" onclick="goToLoginPage()">Đăng nhập / Đăng ký</div>
        `;
  }
}

function goToLoginPage() {
  window.location.href = "dnhap.html";
}

function logout() {
  localStorage.removeItem("matmat_user");
  updateUserUI();
  toggleUserMenu(false);
  openToast("Đã đăng xuất");
}

function viewProfile() {
  const user = getCurrentUser();
  if (!user) return goToLoginPage();

  alert(
    `Thông tin cá nhân:\n\nEmail: ${user.email}\nTên: ${
      user.name || "Chưa cập nhật"
    }`
  );
  toggleUserMenu(false);
}

function viewOrders() {
  const user = getCurrentUser();
  if (!user) return goToLoginPage();

  alert("Trang đơn hàng (chức năng đang phát triển)");
  toggleUserMenu(false);
}

function toggleUserMenu(show) {
  const menu = document.getElementById("userMenu");
  if (show) {
    menu.classList.add("show");
  } else {
    menu.classList.remove("show");
  }
}

/* --------------- Render products ---------------- */
const productGrid = document.getElementById("productGrid");
function renderProducts(list = PRODUCTS, containerId = "productGrid") {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  list.forEach((p) => {
    const discountPrice = p.discount
      ? Math.round(p.price * (1 - p.discount / 100))
      : p.price;

    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
        <div>
            ${
              p.discount
                ? `<span class="badge badge-discount">-${p.discount}%</span>`
                : ""
            }
            ${p.id <= 3 ? `<span class="badge badge-new">Mới</span>` : ""}
            ${p.rating >= 4.5 ? `<span class="badge badge-hot">Hot</span>` : ""}
        </div>
        <img src="${p.img}" alt="${p.name}" />
        <h4>${p.name}</h4>
        
        <div class="rating">
            <div class="stars">
                ${"★".repeat(Math.floor(p.rating))}${"☆".repeat(
      5 - Math.floor(p.rating)
    )}
            </div>
            <span class="rating-count">(${p.rating})</span>
        </div>
        
        <div class="price-container">
            ${
              p.discount
                ? `<div class="original-price">${p.price.toLocaleString(
                    "vi-VN"
                  )} VNĐ</div>`
                : ""
            }
            <div class="final-price">${discountPrice.toLocaleString(
              "vi-VN"
            )} VNĐ</div>
        </div>
        
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
            <div style="font-size:12px;color:var(--muted)">${p.category}</div>
            <div style="display:flex;gap:8px">
                <button class="btn btn-view" onclick="viewProduct(${
                  p.id
                })">Xem</button>
                <button class="btn btn-add" onclick="addToCart(${
                  p.id
                })">Thêm vào giỏ</button>
            </div>
        </div>
        `;
    container.appendChild(div);
  });
}

function setupCategoryFilter() {
  const categoryButtons = document.querySelectorAll(".category-btn");
  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      categoryButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.dataset.category;
      filterProducts(category);
    });
  });
}

function filterProducts(category) {
  if (category === "all") {
    renderProducts(PRODUCTS, "productGrid");
  } else {
    const filtered = PRODUCTS.filter((p) => p.category === category);
    renderProducts(filtered, "productGrid");
  }
}

function renderDiscountedProducts() {
  const discounted = PRODUCTS.filter(
    (p) => p.discount && p.discount >= 20
  ).slice(0, 4);
  renderProducts(discounted, "discountedProducts");
}

/* ----------------- Cart helpers ----------------- */
function saveCart() {
  localStorage.setItem("matmat_cart", JSON.stringify(cart));
}

function findProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function addToCart(id) {
  const user = getCurrentUser();
  if (!user) {
    if (
      confirm(
        "Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng. Đăng nhập ngay?"
      )
    ) {
      goToLoginPage();
    }
    return;
  }

  const p = findProduct(id);
  if (!p) return;

  const ex = cart.find((c) => c.id === id);
  if (ex) {
    ex.qty++;
  } else {
    cart.push({
      id: p.id,
      name: p.name,
      price: p.price,
      img: p.img,
      qty: 1,
    });
  }

  saveCart();

  // Cập nhật giỏ hàng mini ngay lập tức
  updateMiniCart();

  // Hiệu ứng cho badge
  const badge = document.getElementById("topCount");
  badge.classList.add("pulse");
  setTimeout(() => badge.classList.remove("pulse"), 500);

  // Hiệu ứng nút thêm
  const button = event.target;
  const originalText = button.textContent;
  button.textContent = "✓ Đã thêm";
  button.style.background = "#2ed573";

  setTimeout(() => {
    button.textContent = originalText;
    button.style.background = "";
  }, 1500);

  openToast("Đã thêm vào giỏ");
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty < 1) item.qty = 1;

  saveCart();
  updateMiniCart();
  renderCartTable();
}

function removeItem(id) {
  cart = cart.filter((c) => c.id !== id);
  saveCart();
  updateMiniCart();
  renderCartTable();
}

function clearCart() {
  if (!confirm("Xác nhận xóa toàn bộ giỏ hàng?")) return;
  cart = [];
  saveCart();
  updateMiniCart();
  renderCartTable();
}

function subtotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

/* ---------------- Mini cart UI ---------------- */
function updateMiniCart() {
  const list = document.getElementById("miniCartList");
  const topCount = document.getElementById("topCount");
  const miniSubtotal = document.getElementById("miniSubtotal");
  const miniShip = document.getElementById("miniShip");
  const miniTotal = document.getElementById("miniTotal");

  // Xóa thống kê nếu có
  const statsBox = list.querySelector(".stats-box");
  if (statsBox) {
    statsBox.remove();
  }

  if (cart.length === 0) {
    list.innerHTML = `
            <div style="text-align:center;color:var(--muted);padding:20px 0">
                <i class="fas fa-shopping-cart" style="font-size:36px;margin-bottom:12px;color:#e0e0e0;"></i>
                <div>Giỏ hàng trống</div>
                <div style="font-size:14px;margin-top:4px">Hãy thêm sản phẩm để xem tại đây</div>
            </div>
            
            <div class="stats-box">
                <div class="stats-title">Thống kê cửa hàng</div>
                <div class="stat-item">
                    <span>Tổng sản phẩm:</span>
                    <span>${PRODUCTS.length}</span>
                </div>
                <div class="stat-item">
                    <span>Sản phẩm khuyến mãi:</span>
                    <span>${PRODUCTS.filter((p) => p.discount).length}</span>
                </div>
                <div class="stat-item">
                    <span>Sản phẩm mới:</span>
                    <span>${PRODUCTS.filter((p) => p.id <= 3).length}</span>
                </div>
                <div class="stat-item">
                    <span>Đánh giá trung bình:</span>
                    <span>${(
                      PRODUCTS.reduce((sum, p) => sum + p.rating, 0) /
                      PRODUCTS.length
                    ).toFixed(1)}/5</span>
                </div>
            </div>
        `;
  } else {
    list.innerHTML = "";
    cart.forEach((i) => {
      const el = document.createElement("div");
      el.className = "cart-item";
      el.innerHTML = `
            <img src="${i.img}" />
            <div style="flex:1">
                <div style="font-weight:700;font-size:14px">${i.name}</div>
                <div style="color:var(--muted);font-size:12px">${i.price.toLocaleString(
                  "vi-VN"
                )} VNĐ</div>
                <div class="qty" style="margin-top:6px">
                    <button onclick="changeQty(${i.id},-1)">-</button>
                    <div style="padding:4px 8px;border-radius:4px;border:1px solid #eef2f6;min-width:30px;text-align:center">${
                      i.qty
                    }</div>
                    <button onclick="changeQty(${i.id},1)">+</button>
                    <button class="btn" style="margin-left:8px;padding:4px 8px;font-size:12px" onclick="removeItem(${
                      i.id
                    })">Xóa</button>
                </div>
            </div>
            <div style="text-align:right;font-weight:700;font-size:14px">${(
              i.price * i.qty
            ).toLocaleString("vi-VN")} VNĐ</div>
            `;
      list.appendChild(el);
    });
  }

  // Cập nhật số lượng trên badge
  const count = cart.reduce((s, i) => s + i.qty, 0);
  topCount.innerText = count;
  topCount.style.display = count > 0 ? "inline-block" : "none";

  // Cập nhật tổng tiền
  const sub = subtotal();
  const ship = shippingFee();
  const discount = discountValue();
  const total = sub - discount + ship;

  miniSubtotal.innerText = sub.toLocaleString("vi-VN") + " VNĐ";
  miniShip.innerText = ship.toLocaleString("vi-VN") + " VNĐ";
  miniTotal.innerText = total.toLocaleString("vi-VN") + " VNĐ";

  // Cập nhật drawer
  document.getElementById("drawerSubtotal").innerText =
    sub.toLocaleString("vi-VN") + " VNĐ";
  document.getElementById("drawerShip").innerText =
    ship.toLocaleString("vi-VN") + " VNĐ";
  document.getElementById("drawerDiscount").innerText =
    "-" + discount.toLocaleString("vi-VN") + " VNĐ";
  document.getElementById("drawerTotal").innerText =
    total.toLocaleString("vi-VN") + " VNĐ";

  // Cập nhật mã giảm giá trong drawer
  const appliedCouponDiv = document.getElementById("appliedCouponDrawer");
  if (coupon) {
    appliedCouponDiv.style.display = "block";
    document.getElementById("couponCodeDrawer").textContent = coupon.code;

    if (coupon.type === "percent") {
      document.getElementById(
        "couponValueDrawer"
      ).textContent = `${coupon.value}%`;
    } else {
      document.getElementById(
        "couponValueDrawer"
      ).textContent = `${coupon.value.toLocaleString("vi-VN")} VNĐ`;
    }
  } else {
    appliedCouponDiv.style.display = "none";
  }

  saveCart();
}

function shippingFee() {
  const s = subtotal();
  if (s === 0) return 0;
  if (s < 100000) return 30000;
  if (s < 300000) return 20000;
  return 0;
}

function discountValue() {
  const s = subtotal();
  if (!coupon) return 0;
  if (coupon.type === "percent") return Math.round(s * (coupon.value / 100));
  if (coupon.type === "fixed") return coupon.value;
  return 0;
}

/* ---------------- Cart drawer & table ---------------- */
function openCart(autoCheckout = false) {
  const user = getCurrentUser();
  if (!user) {
    if (confirm("Bạn cần đăng nhập để xem giỏ hàng. Đăng nhập ngay?")) {
      goToLoginPage();
    }
    return;
  }

  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartOverlay").classList.add("show");
  document.body.style.overflow = "hidden";

  renderCartTable();
  if (autoCheckout) {
    setTimeout(() => proceedToCheckout(), 200);
  }
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("show");
  document.body.style.overflow = "";
}

function renderCartTable() {
  const table = document.getElementById("cartTable");
  if (cart.length === 0) {
    table.innerHTML = `
            <tr>
                <td colspan="3" style="text-align: center; padding: 40px; color: var(--muted)">
                    <i class="fas fa-shopping-cart" style="font-size: 48px; margin-bottom: 16px; display: block; color: #e0e0e0"></i>
                    <div>Giỏ hàng của bạn đang trống</div>
                    <button class="btn btn-add" onclick="closeCart()" style="margin-top: 16px">Tiếp tục mua sắm</button>
                </td>
            </tr>
        `;
    updateMiniCart();
    return;
  }

  let html = `
        <thead>
            <tr>
                <th style="width: 50%">Sản phẩm</th>
                <th style="width: 25%">Số lượng</th>
                <th style="width: 25%; text-align: right">Thành tiền</th>
            </tr>
        </thead>
        <tbody>
    `;

  cart.forEach((i) => {
    html += `
        <tr>
            <td>
                <div style="display: flex; gap: 12px; align-items: center">
                    <img src="${
                      i.img
                    }" style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover" />
                    <div>
                        <div style="font-weight: 700; margin-bottom: 4px">${
                          i.name
                        }</div>
                        <div style="color: var(--muted); font-size: 14px">${i.price.toLocaleString(
                          "vi-VN"
                        )} VNĐ</div>
                    </div>
                </div>
            </td>
            <td>
                <div style="display: flex; align-items: center; gap: 8px">
                    <button onclick="changeQty(${
                      i.id
                    },-1)" style="width: 32px; height: 32px; border-radius: 6px; border: 1px solid #e6e9ef; background: white; cursor: pointer">-</button>
                    <div style="padding: 6px 12px; border-radius: 6px; border: 1px solid #eef2f6; min-width: 40px; text-align: center">${
                      i.qty
                    }</div>
                    <button onclick="changeQty(${
                      i.id
                    },1)" style="width: 32px; height: 32px; border-radius: 6px; border: 1px solid #e6e9ef; background: white; cursor: pointer">+</button>
                </div>
                <button class="btn" onclick="removeItem(${
                  i.id
                })" style="margin-top: 8px; padding: 6px 12px; font-size: 13px; background: #fff5f5; color: #ff4757; border: 1px solid #ffcccc">
                    <i class="fas fa-trash-alt" style="margin-right: 4px"></i> Xóa
                </button>
            </td>
            <td style="text-align: right; font-weight: 700">
                ${(i.price * i.qty).toLocaleString("vi-VN")} VNĐ
            </td>
        </tr>
        `;
  });

  html += `</tbody>`;
  table.innerHTML = html;
  updateMiniCart();
}

/* ---------------- Coupon ---------------- */
function applyCoupon() {
  const code = document
    .getElementById("couponInput")
    .value.trim()
    .toUpperCase();
  applyCouponCommon(code, false);
}

function applyCouponModal() {
  const code = document
    .getElementById("couponInputModal")
    .value.trim()
    .toUpperCase();
  applyCouponCommon(code, true);
}

function applyCouponCommon(code, isFromModal = false) {
  if (!code) {
    alert("Nhập mã giảm giá");
    return;
  }

  let newCoupon = null;
  let message = "";

  if (code === "MATMAT10") {
    newCoupon = { code: "MATMAT10", type: "percent", value: 10 };
    message = "Áp dụng mã MATMAT10 - giảm 10%";
  } else if (code === "GIAO20K") {
    newCoupon = { code: "GIAO20K", type: "fixed", value: 20000 };
    message = "Áp dụng mã GIAO20K - giảm 20.000 VNĐ";
  } else if (code === "KHAITRUONG") {
    newCoupon = { code: "KHAITRUONG", type: "fixed", value: 100000 };
    message = "Áp dụng mã KHAITRUONG - giảm 100.000 VNĐ";
  } else if (code === "GIUATHANG") {
    newCoupon = { code: "GIUATHANG", type: "percent", value: 50 };
    message = "Áp dụng mã GIUATHANG - giảm 50%";
  } else {
    alert("Mã không hợp lệ hoặc đã hết hạn");
    return;
  }

  coupon = newCoupon;
  localStorage.setItem("matmat_coupon", JSON.stringify(coupon));

  updateMiniCart();
  renderCartTable();
  updatePaymentModal();

  if (isFromModal) {
    document.getElementById("couponInputModal").value = "";
  } else {
    document.getElementById("couponInput").value = "";
  }

  openToast(message);
}

function removeCoupon() {
  coupon = null;
  localStorage.removeItem("matmat_coupon");

  updateMiniCart();
  renderCartTable();
  updatePaymentModal();

  openToast("Đã xóa mã giảm giá");
}

/* ---------------- Checkout flow ---------------- */
function proceedToCheckout() {
  const user = getCurrentUser();
  if (!user) {
    if (confirm("Bạn cần đăng nhập để thanh toán. Đăng nhập ngay?")) {
      goToLoginPage();
    }
    return;
  }

  if (cart.length === 0) {
    alert("Giỏ hàng trống");
    return;
  }

  closeCart();

  setTimeout(() => {
    openModal();
    renderPaymentSummary();
    updatePaymentModal();
    switchPaymentContent("zalopay");
  }, 300);
}

function updatePaymentModal() {
  const sub = subtotal();
  const discount = discountValue();
  const ship = shippingFee();
  const total = sub - discount + ship;

  document.getElementById("paySubtotal").innerText =
    sub.toLocaleString("vi-VN") + " VNĐ";
  document.getElementById("payDiscount").innerText =
    "-" + discount.toLocaleString("vi-VN") + " VNĐ";
  document.getElementById("payShip").innerText =
    ship.toLocaleString("vi-VN") + " VNĐ";
  document.getElementById("payTotal").innerText =
    total.toLocaleString("vi-VN") + " VNĐ";

  const appliedCouponDiv = document.getElementById("appliedCoupon");
  const couponStatus = document.getElementById("couponStatus");

  if (coupon) {
    appliedCouponDiv.style.display = "block";
    document.getElementById("couponCode").textContent = coupon.code;

    if (coupon.type === "percent") {
      document.getElementById("couponValue").textContent = `${coupon.value}%`;
    } else {
      document.getElementById(
        "couponValue"
      ).textContent = `${coupon.value.toLocaleString("vi-VN")} VNĐ`;
    }

    couponStatus.innerHTML = `<span style="color: #2ed573">✓ Mã đã được áp dụng</span>`;
  } else {
    appliedCouponDiv.style.display = "none";
    couponStatus.textContent = "Nhập mã giảm giá để tiết kiệm hơn";
  }
}

function renderPaymentSummary() {
  const sumBox = document.getElementById("checkoutSummary");
  sumBox.innerHTML = "";

  if (cart.length === 0) {
    sumBox.innerHTML =
      '<div style="text-align:center;padding:20px;color:var(--muted)">Giỏ hàng trống</div>';
    return;
  }

  cart.forEach((i) => {
    const div = document.createElement("div");
    div.style.display = "flex";
    div.style.gap = "12px";
    div.style.padding = "8px 0";
    div.style.borderBottom = "1px solid #f1f1f1";
    div.style.alignItems = "center";

    div.innerHTML = `
            <img src="${
              i.img
            }" style="width: 50px; height: 50px; border-radius: 6px; object-fit: cover" />
            <div style="flex: 1">
                <div style="font-weight: 600; font-size: 14px">${i.name}</div>
                <div style="color: var(--muted); font-size: 13px">${i.price.toLocaleString(
                  "vi-VN"
                )} VNĐ × ${i.qty}</div>
            </div>
            <div style="font-weight: 700">${(i.price * i.qty).toLocaleString(
              "vi-VN"
            )} VNĐ</div>
        `;
    sumBox.appendChild(div);
  });
}

function openModal() {
  document.getElementById("modalBackdrop").classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("show");
  document.body.style.overflow = "";
}

function switchMethod(e) {
  const method = e.target.dataset.method;
  currentMethod = method;
  document
    .querySelectorAll(".tab")
    .forEach((t) => t.classList.remove("active"));
  e.target.classList.add("active");
  switchPaymentContent(method);
}

function switchPaymentContent(method) {
  currentMethod = method;
  const content = document.getElementById("paymentContent");
  if (method === "zalopay") {
    content.innerHTML = `
        <div style="text-align: center">
            <p>Quét mã QR dưới đây bằng ứng dụng ZaloPay để hoàn tất thanh toán.</p>
            <div class='qr-wrapper'>
                <img class='qr' src='https://sf-static.upanhlaylink.com/img/image_2025121082d97f3cc4bc430608f8dd41e7cc5602.jpg' alt='QR' />
            </div>
            <div style='margin-top:12px;font-weight:600'>Số tiền: ${(
              subtotal() -
              discountValue() +
              shippingFee()
            ).toLocaleString("vi-VN")} VNĐ</div>
            <div style='display:flex;gap:8px;margin-top:16px;justify-content:center'>
                <button class='btn btn-add' onclick='confirmPayment()'><i class="fas fa-check" style="margin-right:6px"></i> Tôi đã thanh toán</button>
                <button class='btn' onclick='closeModal()'>Hủy</button>
            </div>
        </div>
        `;
  } else if (method === "bank") {
    content.innerHTML = `
        <div style="text-align: center">
            <p>Vui lòng chuyển khoản tới tài khoản bên dưới, ghi mã đơn hàng.</p>
            <div class='qr-wrapper'>
                <img class='qr' src='https://sf-static.upanhlaylink.com/img/image_202512109b924479d977e84f75038ce0814f41ac.jpg' alt='QR' />
            </div>
            <div style='margin-top:12px;background:#f8f9fa;padding:12px;border-radius:8px'>
                <div><strong>Ngân hàng:</strong>BIDV</div>
                <div><strong>Số tài khoản:</strong> 8803713182</div>
                <div><strong>Chủ tài khoản:</strong>Vu Duc Huy</div>
            </div>
            <div style='display:flex;gap:8px;margin-top:16px;justify-content:center'>
                <button class='btn btn-add' onclick='confirmPayment()'><i class="fas fa-check" style="margin-right:6px"></i> Tôi đã chuyển tiền</button>
                <button class='btn' onclick='closeModal()'>Hủy</button>
            </div>
        </div>
        `;
  } else {
    content.innerHTML = `
        <div style="text-align: center">
            <p>Thu tiền trực tiếp tại địa chỉ giao hàng. Nhà vận chuyển sẽ thu đầy đủ đơn hàng.</p>
            <div style='margin-top:12px;background:#f8f9fa;padding:20px;border-radius:8px'>
                <i class="fas fa-truck" style="font-size:48px;color:var(--accent);margin-bottom:12px"></i>
                <div><strong>Phí thu hộ:</strong> 0 VNĐ</div>
                <div><strong>Dự kiến giao hàng:</strong> 2-4 ngày làm việc</div>
            </div>
            <div style='display:flex;gap:8px;margin-top:16px;justify-content:center'>
                <button class='btn btn-add' onclick='confirmPayment()'><i class="fas fa-check" style="margin-right:6px"></i> Xác nhận đơn (COD)</button>
                <button class='btn' onclick='closeModal()'>Hủy</button>
            </div>
        </div>
        `;
  }
}

function confirmPayment() {
  closeModal();
  closeCart();
  const orderId = "MM" + Math.floor(Math.random() * 900000 + 100000);

  // Lấy địa chỉ giao hàng
  const addressSelect =
    document.getElementById("addressSelectModal") ||
    document.getElementById("addressSelect");
  const shippingAddress = addressSelect
    ? addressSelect.options[addressSelect.selectedIndex].text
    : "167 Thanh Nhàn, Hai Bà Trưng, Hà Nội";

  // Lưu lịch sử đơn hàng với đầy đủ thông tin
  const user = getCurrentUser();
  if (user) {
    const orders = JSON.parse(localStorage.getItem("matmat_orders") || "[]");
    orders.unshift({
      id: orderId,
      date: new Date().toISOString(),
      dateFormatted: new Date().toLocaleDateString("vi-VN"),
      items: [...cart],
      total: subtotal() - discountValue() + shippingFee(),
      shippingFee: shippingFee(),
      discount: discountValue(),
      status: "pending",
      paymentMethod: currentMethod,
      shippingAddress: shippingAddress,
      coupon: coupon,
    });
    localStorage.setItem("matmat_orders", JSON.stringify(orders));
  }

  // Xóa giỏ hàng và cập nhật giao diện
  cart = [];
  coupon = null;
  localStorage.removeItem("matmat_cart");
  localStorage.removeItem("matmat_coupon");

  updateMiniCart();
  renderCartTable();

  // Hiển thị thông báo chi tiết
  const itemCount = cart.reduce((total, item) => total + item.qty, 0);
  const orderTotal = subtotal() - discountValue() + shippingFee();

  openToast(
    `✅ Thanh toán thành công!\nMã đơn: ${orderId}\nTổng tiền: ${orderTotal.toLocaleString(
      "vi-VN"
    )} VNĐ`
  );

  // Tự động mở modal đơn hàng sau 1 giây
  setTimeout(() => {
    viewOrders();
  }, 1500);
}
/* ---------------- Utility UI ---------------- */
function openToast(msg) {
  const el = document.createElement("div");
  el.style.position = "fixed";
  el.style.right = "20px";
  el.style.bottom = "20px";
  el.style.background = "rgba(0,0,0,0.9)";
  el.style.color = "white";
  el.style.padding = "12px 16px";
  el.style.borderRadius = "10px";
  el.style.zIndex = 99;
  el.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
  el.innerText = msg;
  document.body.appendChild(el);
  setTimeout(() => (el.style.opacity = "0"), 2500);
  setTimeout(() => el.remove(), 3000);
}

function viewProduct(id) {
  const p = findProduct(id);
  alert(
    `${p.name}\n\nGiá: ${p.price.toLocaleString("vi-VN")} VNĐ\nDanh mục: ${
      p.category
    }\nĐánh giá: ${p.rating}/5\n${p.description || ""}`
  );
}

function doSearch() {
  const t = document.getElementById("searchInput").value.toLowerCase();
  const res = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(t) || p.category.toLowerCase().includes(t)
  );

  if (res.length === 0) {
    document.getElementById("productGrid").innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <i class="fas fa-search" style="font-size: 48px; color: var(--muted); margin-bottom: 16px;"></i>
                <h3>Không tìm thấy sản phẩm</h3>
                <p>Không có sản phẩm nào phù hợp với từ khóa "${t}"</p>
                <button class="btn btn-add" onclick="document.getElementById('searchInput').value=''; renderProducts();" style="margin-top: 16px">
                    Xem tất cả sản phẩm
                </button>
            </div>
        `;
  } else {
    renderProducts(res, "productGrid");
  }
}
/* --------------- Orders Management ---------------- */

// Hàm mở modal xem đơn hàng
function viewOrders() {
  const user = getCurrentUser();
  if (!user) {
    goToLoginPage();
    return;
  }

  openOrdersModal();
  renderOrdersList();
}

// Hàm mở modal đơn hàng
function openOrdersModal() {
  document.getElementById("ordersModal").style.display = "flex";
  document.body.style.overflow = "hidden";
}

// Hàm đóng modal đơn hàng
function closeOrdersModal() {
  document.getElementById("ordersModal").style.display = "none";
  document.body.style.overflow = "";
}

// Hàm mở modal chi tiết đơn hàng
function openOrderDetailModal(orderId) {
  document.getElementById("orderDetailModal").style.display = "flex";
  document.body.style.overflow = "hidden";
  renderOrderDetail(orderId);
}

// Hàm đóng modal chi tiết đơn hàng
function closeOrderDetailModal() {
  document.getElementById("orderDetailModal").style.display = "none";
  document.body.style.overflow = "";
}

// Hàm lấy tên trạng thái đơn hàng
function getStatusText(status) {
  const statusMap = {
    pending: "Chờ xác nhận",
    processing: "Đang xử lý",
    shipping: "Đang giao hàng",
    delivered: "Đã giao hàng",
    cancelled: "Đã hủy",
  };
  return statusMap[status] || status;
}

// Hàm lấy màu cho trạng thái đơn hàng
function getStatusColor(status) {
  const colorMap = {
    pending: "#ffa502",
    processing: "#1e90ff",
    shipping: "#3742fa",
    delivered: "#2ed573",
    cancelled: "#747d8c",
  };
  return colorMap[status] || "#ff4757";
}

// Hàm lấy tên phương thức thanh toán
function getPaymentMethodName(method) {
  const methodMap = {
    zalopay: "ZaloPay",
    bank: "Chuyển khoản ngân hàng",
    cod: "Thanh toán khi nhận hàng (COD)",
  };
  return methodMap[method] || method;
}

// Hàm hiển thị danh sách đơn hàng
function renderOrdersList() {
  const user = getCurrentUser();
  if (!user) return;

  const orders = JSON.parse(localStorage.getItem("matmat_orders") || "[]");
  const ordersList = document.getElementById("ordersList");

  if (orders.length === 0) {
    ordersList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: var(--muted)">
                <i class="fas fa-box-open" style="font-size: 48px; margin-bottom: 16px; color: #e0e0e0"></i>
                <div style="font-size: 18px; font-weight: 600; margin-bottom: 8px">Bạn chưa có đơn hàng nào</div>
                <div style="font-size: 14px; margin-bottom: 20px">Hãy mua sắm và tạo đơn hàng đầu tiên!</div>
                <button class="btn btn-add" onclick="closeOrdersModal()">
                    <i class="fas fa-shopping-bag" style="margin-right: 6px"></i>
                    Mua sắm ngay
                </button>
            </div>
        `;
    return;
  }

  let ordersHTML = `
        <div style="display: flex; flex-direction: column; gap: 16px">
            <div style="font-size: 14px; color: var(--muted); margin-bottom: 8px">
                Tổng số đơn hàng: <strong>${orders.length}</strong>
            </div>
    `;

  // Sắp xếp đơn hàng theo thời gian (mới nhất đầu tiên)
  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  sortedOrders.forEach((order, index) => {
    const orderDate =
      order.dateFormatted || new Date(order.date).toLocaleDateString("vi-VN");
    const orderTime = new Date(order.date).toLocaleTimeString("vi-VN");
    const statusColor = getStatusColor(order.status);
    const statusText = getStatusText(order.status);
    const itemCount = order.items.reduce((total, item) => total + item.qty, 0);

    ordersHTML += `
            <div class="order-card" onclick="openOrderDetailModal('${
              order.id
            }')">
                <div class="order-header">
                    <div>
                        <div style="font-weight: 700; color: var(--accent); font-size: 16px">${
                          order.id
                        }</div>
                        <div style="font-size: 14px; color: var(--muted)">
                            <i class="far fa-calendar" style="margin-right: 4px"></i>
                            ${orderDate} ${orderTime}
                        </div>
                    </div>
                    <div class="order-status" style="background: ${statusColor}">${statusText}</div>
                </div>
                
                <div class="order-items">
                    ${order.items
                      .slice(0, 2)
                      .map(
                        (item) => `
                        <div class="order-item">
                            <img src="${item.img}" alt="${item.name}" />
                            <div class="order-item-info">
                                <div style="font-weight: 600; font-size: 14px">${
                                  item.name
                                }</div>
                                <div style="color: var(--muted); font-size: 12px">
                                    ${item.price.toLocaleString(
                                      "vi-VN"
                                    )} VNĐ × ${item.qty}
                                </div>
                            </div>
                            <div style="font-weight: 700; font-size: 14px">
                                ${(item.price * item.qty).toLocaleString(
                                  "vi-VN"
                                )} VNĐ
                            </div>
                        </div>
                    `
                      )
                      .join("")}
                    
                    ${
                      order.items.length > 2
                        ? `
                        <div style="text-align: center; padding: 8px; color: var(--accent); font-size: 14px">
                            + ${order.items.length - 2} sản phẩm khác
                        </div>
                    `
                        : ""
                    }
                </div>
                
                <div class="order-summary">
                    <div>
                        <strong>Số lượng</strong>
                        <div>${itemCount} sản phẩm</div>
                    </div>
                    <div>
                        <strong>Phương thức</strong>
                        <div>${getPaymentMethodName(
                          order.paymentMethod || currentMethod
                        )}</div>
                    </div>
                    <div>
                        <strong>Tổng tiền</strong>
                        <div style="font-weight: 700; color: var(--accent); font-size: 16px">
                            ${order.total.toLocaleString("vi-VN")} VNĐ
                        </div>
                    </div>
                </div>
            </div>
        `;
  });

  ordersHTML += `</div>`;
  ordersList.innerHTML = ordersHTML;
}

// Hàm hiển thị chi tiết đơn hàng
function renderOrderDetail(orderId) {
  const orders = JSON.parse(localStorage.getItem("matmat_orders") || "[]");
  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    document.getElementById("orderDetailContent").innerHTML = `
            <div style="text-align: center; padding: 40px; color: var(--muted)">
                <i class="fas fa-exclamation-triangle" style="font-size: 48px; margin-bottom: 16px; color: #ff4757"></i>
                <div style="font-size: 18px; font-weight: 600">Không tìm thấy đơn hàng</div>
                <div style="font-size: 14px; margin-top: 8px">Đơn hàng với mã ${orderId} không tồn tại</div>
            </div>
        `;
    return;
  }

  const orderDate =
    order.dateFormatted || new Date(order.date).toLocaleDateString("vi-VN");
  const orderTime = new Date(order.date).toLocaleTimeString("vi-VN");
  const statusColor = getStatusColor(order.status);
  const statusText = getStatusText(order.status);
  const itemCount = order.items.reduce((total, item) => total + item.qty, 0);
  const subtotal = order.items.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );
  const shippingFee = order.shippingFee || 0;
  const discount = order.discount || 0;
  const user = getCurrentUser();

  // Cập nhật tiêu đề
  document.getElementById(
    "orderDetailTitle"
  ).textContent = `Chi tiết đơn hàng ${order.id}`;

  let detailHTML = `
        <div style="display: flex; flex-direction: column; gap: 16px">
            
            <!-- Thông tin chung -->
            <div class="order-detail-section">
                <h4>Thông tin đơn hàng</h4>
                <div class="order-info-grid">
                    <div class="order-info-item">
                        <span class="order-info-label">Mã đơn hàng</span>
                        <span class="order-info-value">${order.id}</span>
                    </div>
                    <div class="order-info-item">
                        <span class="order-info-label">Ngày đặt hàng</span>
                        <span class="order-info-value">${orderDate} ${orderTime}</span>
                    </div>
                    <div class="order-info-item">
                        <span class="order-info-label">Trạng thái</span>
                        <span class="order-info-value">
                            <span style="background: ${statusColor}; color: white; padding: 2px 8px; border-radius: 12px; font-size: 12px">
                                ${statusText}
                            </span>
                        </span>
                    </div>
                    <div class="order-info-item">
                        <span class="order-info-label">Phương thức thanh toán</span>
                        <span class="order-info-value">${getPaymentMethodName(
                          order.paymentMethod || currentMethod
                        )}</span>
                    </div>
                </div>
            </div>
            
            <!-- Danh sách sản phẩm -->
            <div class="order-detail-section">
                <h4>Danh sách sản phẩm (${itemCount} sản phẩm)</h4>
                <div class="order-items">
    `;

  // Danh sách sản phẩm - Lấy thông tin đầy đủ từ PRODUCTS
  order.items.forEach((cartItem, index) => {
    // Tìm sản phẩm đầy đủ trong PRODUCTS
    const product = PRODUCTS.find((p) => p.id === cartItem.id);
    const productName = product ? product.name : cartItem.name;
    const productDescription = product ? product.description : "";
    const productCategory = product ? product.category : "";
    const productRating = product ? product.rating : 0;

    detailHTML += `
            <div class="order-item" style="cursor: default">
                <img src="${cartItem.img}" alt="${productName}" 
                     onclick="viewProductFromOrder(${cartItem.id})"
                     style="cursor: pointer"/>
                <div class="order-item-info" style="flex: 1; cursor: pointer" onclick="viewProductFromOrder(${
                  cartItem.id
                })">
                    <div style="font-weight: 600; font-size: 14px">${productName}</div>
                    <div style="color: var(--muted); font-size: 12px; margin-top: 2px">
                        Mã SP: SP${cartItem.id.toString().padStart(4, "0")}
                    </div>
                    <div style="color: var(--muted); font-size: 12px; margin-top: 2px">
                        Danh mục: ${productCategory}
                    </div>
                    ${
                      productDescription
                        ? `
                        <div style="color: var(--muted); font-size: 12px; margin-top: 2px; font-style: italic">
                            ${
                              productDescription.length > 50
                                ? productDescription.substring(0, 50) + "..."
                                : productDescription
                            }
                        </div>
                    `
                        : ""
                    }
                </div>
                <div style="text-align: right">
                    <div style="font-size: 14px">${cartItem.price.toLocaleString(
                      "vi-VN"
                    )} VNĐ</div>
                    <div style="color: var(--muted); font-size: 12px">Số lượng: ${
                      cartItem.qty
                    }</div>
                    <div style="font-weight: 700; font-size: 16px; margin-top: 4px; color: var(--accent)">
                        ${(cartItem.price * cartItem.qty).toLocaleString(
                          "vi-VN"
                        )} VNĐ
                    </div>
                    <button class="btn" style="padding: 4px 8px; font-size: 12px; margin-top: 8px" 
                            onclick="viewProductFromOrder(${cartItem.id})">
                        <i class="fas fa-eye" style="margin-right: 4px"></i>
                        Xem chi tiết
                    </button>
                </div>
            </div>
        `;
  });

  detailHTML += `
                </div>
            </div>
            
            <!-- Chi tiết thanh toán -->
            <div class="order-detail-section">
                <h4>Chi tiết thanh toán</h4>
                <div class="order-total-breakdown">
                    <div class="order-total-row">
                        <span>Tạm tính (${itemCount} sản phẩm)</span>
                        <span>${subtotal.toLocaleString("vi-VN")} VNĐ</span>
                    </div>
    `;

  // Thêm giảm giá nếu có
  if (discount > 0) {
    detailHTML += `
            <div class="order-total-row">
                <span>Giảm giá</span>
                <span>- ${discount.toLocaleString("vi-VN")} VNĐ</span>
            </div>
        `;
  }

  // Thêm phí vận chuyển
  detailHTML += `
                    <div class="order-total-row">
                        <span>Phí vận chuyển</span>
                        <span>${shippingFee.toLocaleString("vi-VN")} VNĐ</span>
                    </div>
                    <div class="order-total-row final">
                        <span>Tổng thanh toán</span>
                        <span>${order.total.toLocaleString("vi-VN")} VNĐ</span>
                    </div>
                </div>
            </div>
            
            <!-- Địa chỉ giao hàng -->
            <div class="order-detail-section">
                <h4>Địa chỉ giao hàng</h4>
                <div style="display: flex; align-items: center; gap: 12px">
                    <i class="fas fa-map-marker-alt" style="color: var(--accent); font-size: 18px"></i>
                    <div>
                        <div style="font-weight: 600">${
                          user
                            ? user.name || user.email.split("@")[0]
                            : "Khách hàng"
                        }</div>
                        <div style="color: var(--muted); font-size: 14px; margin-top: 4px">
                            ${
                              order.shippingAddress ||
                              "167 Thanh Nhàn, Hai Bà Trưng, Hà Nội"
                            }
                        </div>
                        <div style="color: var(--muted); font-size: 14px">
                            <i class="fas fa-phone" style="margin-right: 4px"></i>
                            ${
                              user
                                ? user.phone || "0968 888 888"
                                : "0968 888 888"
                            }
                        </div>
                        <div style="color: var(--muted); font-size: 14px">
                            <i class="fas fa-envelope" style="margin-right: 4px"></i>
                            ${user ? user.email : "example@email.com"}
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Thông tin mã giảm giá (nếu có) -->
            ${
              order.coupon
                ? `
            <div class="order-detail-section">
                <h4>Mã giảm giá đã sử dụng</h4>
                <div style="display: flex; align-items: center; gap: 12px; background: #f0fff4; padding: 12px; border-radius: 8px">
                    <i class="fas fa-tag" style="color: #2ed573; font-size: 18px"></i>
                    <div>
                        <div style="font-weight: 600; color: #2ed573">${
                          order.coupon.code
                        }</div>
                        <div style="color: var(--muted); font-size: 14px; margin-top: 2px">
                            ${
                              order.coupon.type === "percent"
                                ? `Giảm ${order.coupon.value}%`
                                : `Giảm ${order.coupon.value.toLocaleString(
                                    "vi-VN"
                                  )} VNĐ`
                            }
                        </div>
                    </div>
                </div>
            </div>
            `
                : ""
            }
            
            <!-- Thông tin thêm -->
            <div class="order-detail-section">
                <h4>Thông tin thêm</h4>
                <div style="font-size: 14px; color: var(--muted)">
                    <p><i class="fas fa-info-circle" style="margin-right: 6px"></i> Đơn hàng này đã được xác nhận và đang được xử lý.</p>
                    <p style="margin-top: 8px"><i class="fas fa-truck" style="margin-right: 6px"></i> Thời gian giao hàng dự kiến: 2-4 ngày làm việc</p>
                    <p style="margin-top: 8px"><i class="fas fa-headset" style="margin-right: 6px"></i> Hotline hỗ trợ: <strong>1900 1009</strong> (7:00 - 22:00)</p>
                </div>
            </div>
            
            <!-- Các nút hành động -->
            <div class="order-actions">
                <button class="btn" onclick="closeOrderDetailModal()">
                    <i class="fas fa-arrow-left" style="margin-right: 6px"></i>
                    Quay lại
                </button>
                <button class="btn btn-add" onclick="reorderItems('${
                  order.id
                }')">
                    <i class="fas fa-redo" style="margin-right: 6px"></i>
                    Đặt lại đơn hàng
                </button>
                <button class="btn" style="background: #ff4757; color: white" onclick="cancelOrder('${
                  order.id
                }')" ${
    order.status !== "pending"
      ? 'disabled style="opacity: 0.5; cursor: not-allowed"'
      : ""
  }>
                    <i class="fas fa-times" style="margin-right: 6px"></i>
                    Hủy đơn hàng
                </button>
                <button class="btn" style="background: #3742fa; color: white" onclick="printOrder('${
                  order.id
                }')">
                    <i class="fas fa-print" style="margin-right: 6px"></i>
                    In đơn hàng
                </button>
            </div>
        </div>
    `;

  document.getElementById("orderDetailContent").innerHTML = detailHTML;
}

// Hàm xem chi tiết sản phẩm từ đơn hàng
function viewProductFromOrder(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (product) {
    // Đóng modal đơn hàng trước
    closeOrderDetailModal();
    closeOrdersModal();

    // Hiển thị chi tiết sản phẩm
    setTimeout(() => {
      viewProduct(productId);
    }, 300);
  } else {
    alert("Không tìm thấy thông tin sản phẩm");
  }
}

// Hàm đặt lại đơn hàng
function reorderItems(orderId) {
  const orders = JSON.parse(localStorage.getItem("matmat_orders") || "[]");
  const order = orders.find((o) => o.id === orderId);

  if (!order) return;

  // Xóa giỏ hàng hiện tại
  cart = [];

  // Thêm tất cả sản phẩm từ đơn hàng cũ vào giỏ hàng mới
  order.items.forEach((item) => {
    const existing = cart.find((c) => c.id === item.id);
    if (existing) {
      existing.qty += item.qty;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        img: item.img,
        qty: item.qty,
      });
    }
  });

  // Lưu giỏ hàng
  saveCart();
  updateMiniCart();

  // Đóng modal và thông báo
  closeOrderDetailModal();
  closeOrdersModal();

  // Mở giỏ hàng để xem
  setTimeout(() => {
    openCart();
    openToast(
      `Đã thêm ${order.items.length} sản phẩm vào giỏ hàng từ đơn hàng ${orderId}`
    );
  }, 300);
}

// Hàm hủy đơn hàng
// Hàm hủy đơn hàng
function cancelOrder(orderId) {
  if (!confirm("Bạn có chắc chắn muốn hủy đơn hàng này không?")) return;

  const orders = JSON.parse(localStorage.getItem("matmat_orders") || "[]");
  const orderIndex = orders.findIndex((o) => o.id === orderId);

  if (orderIndex !== -1 && orders[orderIndex].status === "pending") {
    orders[orderIndex].status = "cancelled";
    orders[orderIndex].cancelledAt = new Date().toISOString();
    localStorage.setItem("matmat_orders", JSON.stringify(orders));

    // Thông báo hủy thành công
    openToast("Đã hủy đơn hàng thành công");

    // Đợi 1 giây rồi tự động quay về danh sách đơn hàng
    setTimeout(() => {
      // Đóng modal chi tiết
      closeOrderDetailModal();

      // Mở lại modal danh sách đơn hàng
      openOrdersModal();

      // Render lại danh sách đơn hàng
      renderOrdersList();

      // Hiển thị thông báo chi tiết hơn
      const order = orders[orderIndex];
      openToast(
        `✅ Đã hủy đơn hàng ${orderId}\nTổng tiền hoàn: ${order.total.toLocaleString(
          "vi-VN"
        )} VNĐ`
      );
    }, 1000);
  } else {
    let errorMessage = "Không thể hủy đơn hàng này.";
    if (orders[orderIndex].status !== "pending") {
      errorMessage = `Không thể hủy đơn hàng này vì đơn hàng đã ở trạng thái "${getStatusText(
        orders[orderIndex].status
      )}".\n\nChỉ có thể hủy đơn hàng khi đang ở trạng thái "Chờ xác nhận".`;
    }
    alert(errorMessage);
  }
}
// Hàm quay lại danh sách đơn hàng từ modal chi tiết
function goBackToOrdersList() {
  closeOrderDetailModal();
  openOrdersModal();
  renderOrdersList();
}
/* ---------------- Init ---------------- */
function init() {
  document.getElementById("homeBtn").addEventListener("click", () => {
    document.getElementById("searchInput").value = "";
    renderProducts();
  });

  document.getElementById("userBtn").addEventListener("click", function (e) {
    const user = getCurrentUser();
    if (!user) {
      goToLoginPage();
    } else {
      const menu = document.getElementById("userMenu");
      menu.classList.toggle("show");
    }
    e.stopPropagation();
  });

  document.addEventListener("click", function () {
    toggleUserMenu(false);
  });

  updateUserUI();
  renderProducts();
  setupCategoryFilter();
  renderDiscountedProducts();
  renderCartTable();
  updateMiniCart();
}

document.addEventListener("DOMContentLoaded", init);
