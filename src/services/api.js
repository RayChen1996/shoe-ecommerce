const API_BASE_URL = "https://fakestoreapi.com";

async function request(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error("無法取得商品資料，請稍後再試。");
  }

  return response.json();
}

function formatProduct(product) {
  return {
    id: product.id,
    name: product.title,
    price: Math.round(product.price * 30),
    image: product.image,
    description: product.description,
    category: product.category,
    rating: product.rating,
  };
}

export async function fetchProducts(options = {}) {
  const params = new URLSearchParams();

  if (options.limit) {
    params.set("limit", String(options.limit));
  }

  if (options.sort) {
    params.set("sort", options.sort);
  }

  const query = params.toString();
  const endpoint = `/products${query ? `?${query}` : ""}`;

  const data = await request(endpoint);
  return Array.isArray(data) ? data.map(formatProduct) : [];
}

export async function fetchAllProducts() {
  return fetchProducts();
}

export async function fetchProductById(id) {
  if (!id) {
    throw new Error("需要商品編號才能取得資料。");
  }

  const data = await request(`/products/${id}`);
  return formatProduct(data);
}
