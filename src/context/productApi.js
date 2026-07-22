export const fallbackProducts = [
  {
    id: "fallback-1",
    name: "Anand Store Essentials",
    price: 1299,
    category: "Featured",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
    featured: true,
    company: "Anand Store",
    description: "A sample product to keep the storefront populated while the external API is unavailable.",
    stock: 10,
    stars: 4.5,
    reviews: 15,
    colors: ["#000000"],
  },
  {
    id: "fallback-2",
    name: "Daily Use Combo",
    price: 1899,
    category: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    featured: true,
    company: "Anand Store",
    description: "A second example product so the product grid remains visible and styled correctly.",
    stock: 8,
    stars: 4.2,
    reviews: 9,
    colors: ["#ff0000"],
  },
];

export const getFallbackProducts = () => fallbackProducts;

export const normalizeProductResponse = (payload) => {
  if (Array.isArray(payload) && payload.length > 0) {
    return payload;
  }

  if (payload?.data && Array.isArray(payload.data) && payload.data.length > 0) {
    return payload.data;
  }

  if (payload?.products && Array.isArray(payload.products) && payload.products.length > 0) {
    return payload.products;
  }

  if (payload?.data && payload.data?.products && Array.isArray(payload.data.products) && payload.data.products.length > 0) {
    return payload.data.products;
  }

  return getFallbackProducts();
};

export const normalizeSingleProductResponse = (payload) => {
  if (payload?.data && typeof payload.data === "object") {
    return payload.data;
  }

  if (payload && typeof payload === "object") {
    return payload;
  }

  return {};
};