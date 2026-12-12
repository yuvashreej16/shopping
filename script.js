
const dresses = [
  {
    id: 1,
    name: "Elegant Floral Dress",
    category: "Casual",
    price: 1499,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
  },
  {
    id: 2,
    name: "Luxury Party Gown",
    category: "Party",
    price: 2499,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600"
  },
  {
    id: 3,
    name: "Classic Summer Dress",
    category: "Casual",
    price: 1199,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
  },
  {
    id: 4,
    name: "Traditional Ethnic Dress",
    category: "Traditional",
    price: 1999,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600"
  },
  {
    id: 5,
    name: "Designer Evening Dress",
    category: "Party",
    price: 2999,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
  },
  {
    id: 6,
    name: "Modern Casual Outfit",
    category: "Casual",
    price: 1699,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
  },
  {
    id: 7,
    name: "Festive Traditional Wear",
    category: "Traditional",
    price: 2799,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e8?w=600"
  },
  {
    id: 8,
    name: "Glamour Party Dress",
    category: "Party",
    price: 2199,
    image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=600"
  }
];

let cart = [];
let currentCategory = "All";

function renderProducts() {
  const search = document
    .getElementById("search")
    .value.toLowerCase();

  const filtered = dresses.filter(d => {
    const matchesCategory =
      currentCategory === "All" ||
      d.category === currentCategory;

    const matchesSearch =
      d.name.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  document.getElementById("products").innerHTML =
    filtered.length
      ? filtered.map(d => `
        <div class="product">
          <img src="${d.image}" alt="${d.name}" loading="lazy">
          <div class="product-info">
            <p class="category">${d.category}</p>
            <h3>${d.name}</h3>
            <div class="price">₹${d.price.toLocaleString("en-IN")}</div>
            <button class="add-btn" onclick="addToCart(${d.id})">
              Add To Cart +
            </button>
          </div>
        </div>
      `).join("")
      : "<p>No dresses found. Try another search.</p>";
}

function filterCategory(category, button) {
  currentCategory = category;

  document.querySelectorAll(".filters button")
    .forEach(b => b.classList.remove("active"));

  button.classList.add("active");

  renderProducts();
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...dresses.find(d => d.id === id),
      quantity: 1
    });
  }

  updateCart();
}

function updateCart() {
  document.getElementById("count").innerText =
    cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cartItems").innerHTML =
    cart.length
      ? cart.map(item => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong><br>
            ₹${item.price.toLocaleString("en-IN")} × ${item.quantity}
          </div>
          <button class="remove" onclick="removeItem(${item.id})">
            Remove
          </button>
        </div>
      `).join("")
      : "<p>Your cart is empty.</p>";

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  document.getElementById("total").innerText =
    "Total: ₹" + total.toLocaleString("en-IN");
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function openCart() {
  document.getElementById("cartPanel").style.display = "block";
}

function closeCart() {
  document.getElementById("cartPanel").style.display = "none";
}

function checkout() {
  if (cart.length === 0) {
    alert("Your shopping cart is empty!");
    return;
  }

  alert(
    "Your cart is ready! Connect a payment gateway and checkout system to accept orders."
  );
}

document.getElementById("search")
  .addEventListener("input", renderProducts);

renderProducts();
updateCart();
