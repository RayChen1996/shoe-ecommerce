<template>
  <Layout>
    <div class="product-list-page">
      <div class="container">
        <div class="page-layout">
          <!-- Sidebar -->
          <aside class="sidebar">
            <div class="sidebar-content">
              <h2 class="category-title">女鞋</h2>
              <nav class="category-nav">
                <ul class="category-list">
                  <li class="category-item active">
                    <a href="#" class="category-link">熱銷推薦</a>
                  </li>
                  <li class="category-item">
                    <a href="#" class="category-link">最新商品</a>
                  </li>
                  <li class="category-item">
                    <a href="#" class="category-link">品牌</a>
                  </li>
                  <li class="category-item">
                    <a href="#" class="category-link">尺寸</a>
                  </li>
                  <li class="category-item">
                    <a href="#" class="category-link">顏色</a>
                  </li>
                  <li class="category-item">
                    <a href="#" class="category-link">價格</a>
                  </li>
                </ul>
              </nav>
            </div>
          </aside>

          <!-- Main Content -->
          <main class="main-content">
            <div v-if="isLoading" class="state-message">商品載入中...</div>
            <div v-else-if="error" class="state-message error">{{ error }}</div>
            <div v-else-if="!paginatedProducts.length" class="state-message">
              目前沒有可顯示的商品。
            </div>
            <div v-else class="product-grid">
              <ProductCard
                v-for="product in paginatedProducts"
                :key="product.id"
                :product="product"
                @click="goToProduct(product.id)"
              />
            </div>

            <!-- Pagination -->
            <Pagination
              v-if="totalPages > 1 && !isLoading && !error"
              :current-page="currentPage"
              :total-pages="totalPages"
              @page-change="handlePageChange"
            />

            <!-- Membership Banner -->
            <div class="membership-banner">
              <div class="banner-content">
                <div class="banner-text">
                  <h3>加入會員取得9折優惠</h3>
                </div>
                <button class="btn btn-secondary" @click="goToLogin">
                  馬上註冊
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script>
import Layout from "../components/Layout.vue";
import ProductCard from "../components/ProductCard.vue";
import Pagination from "../components/Pagination.vue";
import { fetchAllProducts } from "../services/api";

export default {
  name: "ProductList",
  components: {
    Layout,
    ProductCard,
    Pagination,
  },
  data() {
    return {
      currentPage: 1,
      pageSize: 9,
      allProducts: [],
      isLoading: false,
      error: null,
    };
  },
  computed: {
    totalPages() {
      return this.allProducts.length
        ? Math.ceil(this.allProducts.length / this.pageSize)
        : 1;
    },
    paginatedProducts() {
      const start = (this.currentPage - 1) * this.pageSize;
      return this.allProducts.slice(start, start + this.pageSize);
    },
  },
  created() {
    this.loadProducts();
  },
  methods: {
    async loadProducts() {
      this.isLoading = true;
      this.error = null;

      try {
        this.allProducts = await fetchAllProducts();

        if (this.currentPage > this.totalPages) {
          this.currentPage = 1;
        }
      } catch (error) {
        this.error = error.message || "載入商品列表時發生錯誤。";
      } finally {
        this.isLoading = false;
      }
    },
    goToProduct(id) {
      this.$router.push(`/product/${id}`);
    },
    goToLogin() {
      this.$router.push("/login");
    },
    handlePageChange(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
      }
    },
  },
};
</script>

<style scoped>
.product-list-page {
  padding: 2rem 0;
}

.page-layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 3rem;
}

.sidebar {
  background: white;
  border-radius: 8px;
  box-shadow: var(--shadow);
  padding: 2rem;
  height: fit-content;
  position: sticky;
  top: 100px;
}

.category-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--text-dark);
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid var(--primary-color);
}

.category-list {
  list-style: none;
}

.category-item {
  margin-bottom: 0.5rem;
}

.category-item.active .category-link {
  color: var(--primary-color);
  font-weight: 600;
}

.category-link {
  color: var(--text-dark);
  text-decoration: none;
  padding: 0.5rem 0;
  display: block;
  transition: color 0.3s ease;
}

.category-link:hover {
  color: var(--primary-color);
}

.main-content {
  min-height: 600px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.membership-banner {
  background-color: var(--accent-color);
  padding: 2rem;
  border-radius: 8px;
  margin-top: 3rem;
}

.banner-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.banner-text h3 {
  color: white;
  font-size: 1.3rem;
  font-weight: 600;
}

.state-message {
  text-align: center;
  color: var(--text-light);
  padding: 2rem 0;
}

.state-message.error {
  color: #d32f2f;
}

@media (max-width: 768px) {
  .page-layout {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .sidebar {
    position: static;
    padding: 1.5rem;
  }

  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }

  .banner-content {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}
</style>
