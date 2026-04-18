const products = [
  {
    id: 1,
    name: "Oversized T-Shirt",
    price: 999,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 2,
    name: "Denim Jacket",
    price: 1999,
    image: "https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/30659784/2024/12/3/6980bb36-31fb-431d-990a-289d15b5e9701733229891366-Roadster-Men-Jackets-6151733229890711-1.jpg"
  },
  {
    id: 3,
    name: "Sneakers",
    price: 2499,
    image: "https://d1fufvy4xao6k9.cloudfront.net/images/blog/posts/2024/01/thumb/sneakers_header.jpg"
  },
  {
    id: 4,
    name: "Women's Dress",
    price: 1799,
    image: "https://images-cdn.ubuy.co.in/6687a16c1c44c9265a377ff9-sunflower-dresses-for-women-dresses-for.jpg"
  }
];

let cart = [];

function displayProducts() {
  const productList = document.getElementById("product-list");

  productList.innerHTML = products.map(product => `
    <div class="col-md-3 mb-4">
      <div class="card p-3 text-center">
        <img src="${product.image}" class="img-fluid mb-3">
        <h5>${product.name}</h5>
        <p class="text-muted">₹${product.price}</p>
        <button class="btn btn-primary" onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  document.getElementById("cart-count").innerText = cart.length;
}

displayProducts();