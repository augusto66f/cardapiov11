// ==========================
// SACOLA / CARRINHO
// ==========================
const cartBtn = document.getElementById("openCartBtn");
let cart = {}; // Armazena produtos no carrinho

function updateCartCount() {
  const count = Object.values(cart).reduce((acc, item) => acc + item.qty, 0);
  document.getElementById("cartCount").textContent = count;
}

function renderCart() {
  let cartWindow = document.getElementById("cartWindow");
  if (!cartWindow) return;

  cartWindow.innerHTML = "<h3>Sacola</h3>";

  if (Object.keys(cart).length === 0) {
    cartWindow.innerHTML += "<p>Sua sacola está vazia</p>";
    return;
  }

  Object.entries(cart).forEach(([id, item]) => {
    const itemDiv = document.createElement("div");
    Object.assign(itemDiv.style, {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "10px"
    });

    itemDiv.innerHTML = `
      <span>${item.name} x ${item.qty}</span>
      <span>R$ ${(item.price * item.qty).toFixed(2).replace(".", ",")}</span>
      <button class="remove-btn" data-id="${id}" style="
        background: #ff4d4d;
        border: none;
        border-radius: 6px;
        color: #fff;
        cursor: pointer;
        padding: 2px 6px;
      ">❌</button>
    `;

    cartWindow.appendChild(itemDiv);
  });

  // Botões de remover
  cartWindow.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      delete cart[id];
      updateCartCount();
      renderCart();
    });
  });

  // Total
  const total = Object.values(cart).reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalDiv = document.createElement("div");
  Object.assign(totalDiv.style, {
    marginTop: "10px",
    fontWeight: "bold",
    fontSize: "16px"
  });
  totalDiv.textContent = `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
  cartWindow.appendChild(totalDiv);

  // Botão WhatsApp
  const whatsappBtn = document.createElement("button");
  whatsappBtn.textContent = "Enviar pedido via WhatsApp";
  Object.assign(whatsappBtn.style, {
    marginTop: "10px",
    width: "100%",
    padding: "10px",
    background: "#25D366",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  });
  whatsappBtn.addEventListener("click", () => {
    let message = "Olá! Gostaria de fazer o pedido:\n";
    Object.values(cart).forEach(item => {
      message += `- ${item.name} x${item.qty}\n`;
    });
    message += `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
    const phone = "5591999999999"; // Substitua pelo número da sua empresa
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank");
  });
  cartWindow.appendChild(whatsappBtn);
}

// Abrir / fechar sacola
cartBtn.addEventListener("click", () => {
  let cartWindow = document.getElementById("cartWindow");
  if (!cartWindow) {
    cartWindow = document.createElement("div");
    cartWindow.id = "cartWindow";
    Object.assign(cartWindow.style, {
      position: "fixed",
      top: "70px",
      right: "20px",
      width: "320px",
      maxHeight: "400px",
      background: "linear-gradient(180deg, #4B0082, #000)",
      color: "#fff",
      padding: "20px",
      borderRadius: "12px",
      overflowY: "auto",
      boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
      zIndex: "9999",
      display: "none",
      fontFamily: "Arial, sans-serif"
    });
    document.body.appendChild(cartWindow);
  }
  cartWindow.style.display = cartWindow.style.display === "block" ? "none" : "block";
  renderCart();
});

// Adicionar produtos
document.querySelectorAll(".add-cart-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const productEl = btn.closest(".product");
    const productId = btn.dataset.productId;
    const name = productEl.querySelector(".product-name").textContent;
    const price = parseFloat(productEl.querySelector(".price").textContent.replace("R$ ", "").replace(",", "."));
    const qty = parseInt(productEl.querySelector(".qty-input").value);

    if (cart[productId]) {
      cart[productId].qty += qty;
    } else {
      cart[productId] = { name, price, qty };
    }

    updateCartCount();
    renderCart();
  });
});

// ==========================
// BOTÕES PRINCIPAIS (Tapioca, Doces, Salgados...)
// ==========================
document.querySelectorAll(".main-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;
    const section = document.getElementById(target);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  });
});

// ==========================
// FILTRO DE CATEGORIAS
// ==========================
const filterButtons = document.querySelectorAll('.filter-btn');
const categories = document.querySelectorAll('.category');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    categories.forEach(cat => {
      if (filter === 'all' || cat.dataset.category === filter) {
        cat.style.display = 'block';
      } else {
        cat.style.display = 'none';
      }
    });
  });
});

// ==========================
// BARRA DE PESQUISA
// ==========================
const searchInput = document.getElementById('search');
searchInput.addEventListener('input', () => {
  const term = searchInput.value.toLowerCase();
  categories.forEach(cat => {
    let anyVisible = false;
    const products = cat.querySelectorAll('.product');
    products.forEach(product => {
      const name = product.querySelector('.product-name').textContent.toLowerCase();
      const tags = product.dataset.tags.toLowerCase();
      if (name.includes(term) || tags.includes(term)) {
        product.style.display = 'block';
        anyVisible = true;
      } else {
        product.style.display = 'none';
      }
    });
    cat.style.display = anyVisible ? 'block' : 'none';
  });
});

// ==========================
// INICIALIZAÇÃO
// ==========================
window.addEventListener('DOMContentLoaded', () => {
  categories.forEach(cat => cat.style.display = 'block');
  updateCartCount();
});
