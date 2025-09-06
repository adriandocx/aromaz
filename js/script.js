// --- Carrito (queda listo aunque no lo uses aún) ---
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  document.querySelectorAll("#cartCount").forEach(span => span.textContent = cart.length);
}
function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}
document.addEventListener("DOMContentLoaded", updateCartCount);

// --- Función distancia Levenshtein ---
function levenshtein(a, b) {
  const matrix = Array.from({ length: b.length + 1 }, (_, i) =>
    Array.from({ length: a.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b[i - 1] === a[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

// --- Buscador genérico y reciclable ---
function initSearch(inputId, cardsClass) {
  const input = document.getElementById(inputId);
  if (!input) return;

  // Ejecuta filtro en cada cambio de texto
  input.addEventListener("input", () => {
    const filter = input.value.toLowerCase().trim();
    const cards = document.querySelectorAll(cardsClass);
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (!filter) {
        card.style.display = "";
        return;
      }
      if (text.includes(filter)) {
        card.style.display = "";
        return;
      }
      const words = text.split(/\s+/);
      const match = words.some(word => levenshtein(filter, word) <= 2);
      card.style.display = match ? "" : "none";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Vistas de categoría (cards .producto)
  initSearch("searchInput", ".producto");
  // Index (cards .card de 'Más Vendidos' y preview de caballeros)
  initSearch("searchIndex", ".card");
});

// === Back inteligente reutilizable ===
(function enableSmartBack(){
  function handler(e){
    e.preventDefault();
    if (document.referrer && document.referrer !== location.href) {
      history.back();
    } else {
      // Si estamos en /html/* volvemos a ../index.html; si ya estamos en index, recarga.
      const toIndex = location.pathname.includes("/html/") ? "../index.html" : "index.html";
      location.href = toIndex;
    }
  }
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("a.back-icon").forEach(a => {
      a.addEventListener("click", handler);
    });
  });
})();
