const products = [
  {
    name: "Denim Jacket",
    price: "₹999",
    image: "images/jacket.jpg",
    category: "Boys"
  },
  {
    name: "Floral Dress",
    price: "₹799",
    image: "images/dress.jpg",
    category: "Girls"
  },
  {
    name: "Baby Romper",
    price: "₹499",
    image: "images/romper.jpg",
    category: "Newborn"
  }
];

const container = document.getElementById("product-list");

function displayProducts(items) {
  container.innerHTML = "";

  items.forEach(product => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      <a href="https://wa.me/91XXXXXXXXXX?text=I want ${product.name}" target="_blank">
        <button>Order on WhatsApp</button>
      </a>
    `;

    container.appendChild(div);
  });
}

function filterProducts(category) {
  if (category === "All") {
    displayProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    displayProducts(filtered);
  }
}

displayProducts(products);