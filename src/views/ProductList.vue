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
            <div class="product-grid">
              <ProductCard
                v-for="product in products"
                :key="product.id"
                :product="product"
                @click="goToProduct(product.id)"
              />
            </div>

            <!-- Pagination -->
            <Pagination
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
      totalPages: 30,
      products: [
        {
          id: 1,
          name: "PLATFORM 404",
          price: 2800,
          image: "/images/platform-404.jpg",
        },
        {
          id: 2,
          name: "VM001",
          price: 2480,
          image: "/images/vm001.jpg",
        },
        {
          id: 3,
          name: "Molly Kiss",
          price: 4008,
          image: "/images/molly-kiss.jpg",
        },
        {
          id: 4,
          name: "BOOMBLOK",
          price: 3200,
          image: "/images/boombrok.jpg",
        },
        {
          id: 5,
          name: "RUNER",
          price: 4800,
          image: "/images/runer.jpg",
        },
        {
          id: 6,
          name: "Sugar Snap",
          price: 3200,
          image: "/images/sugar-snap.jpg",
        },
        {
          id: 7,
          name: "NeoFoam",
          price: 3600,
          image: "/images/neofoam.jpg",
        },
        {
          id: 8,
          name: "Classic Pro",
          price: 2800,
          image: "/images/classic-pro.jpg",
        },
        {
          id: 9,
          name: "Urban Walk",
          price: 2400,
          image: "/images/urban-walk.jpg",
        },
      ],
    };
  },
  methods: {
    goToProduct(id) {
      this.$router.push(`/product/${id}`);
    },
    goToLogin() {
      this.$router.push("/login");
    },
    handlePageChange(page) {
      this.currentPage = page;
      // 這裡可以實作載入新頁面的邏輯
      console.log("Page changed to:", page);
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
