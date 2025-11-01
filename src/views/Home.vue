<template>
  <Layout>
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">URBNSTEP</h1>
          <p class="hero-subtitle">Your Step, Your Statement</p>
          <button class="btn btn-primary hero-btn" @click="goToProducts">
            SHOP
          </button>
        </div>
        <div class="hero-image">
          <div class="shoe-placeholder">
            <!-- 這裡會放置鞋子圖片 -->
            <div class="shoe-silhouette"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- New Arrival Section -->
    <section class="new-arrival">
      <div class="container">
        <h2 class="section-title">New Arrival</h2>
        <p class="section-subtitle">最新商品</p>
        <div v-if="isLoading" class="state-message">商品載入中...</div>
        <div v-else-if="error" class="state-message error">{{ error }}</div>
        <div v-else-if="!newArrivals.length" class="state-message">
          目前沒有可顯示的商品。
        </div>
        <div v-else class="product-grid">
          <ProductCard
            v-for="product in newArrivals"
            :key="product.id"
            :product="product"
            @click="goToProduct(product.id)"
          />
        </div>
      </div>
    </section>

    <!-- Recommended Products Section -->
    <section class="recommended">
      <div class="container">
        <h2 class="section-title">推薦商品</h2>
        <div v-if="isLoading" class="state-message">商品載入中...</div>
        <div v-else-if="error" class="state-message error">{{ error }}</div>
        <div v-else-if="!recommendedProducts.length" class="state-message">
          目前沒有可顯示的商品。
        </div>
        <div v-else class="product-grid">
          <ProductCard
            v-for="product in recommendedProducts"
            :key="product.id"
            :product="product"
            @click="goToProduct(product.id)"
          />
        </div>
      </div>
    </section>

    <!-- Promotional Banner -->
    <Banner
      title="URBNSTEP x Kevin Chen"
      subtitle="聯名系列"
      buttonText="SHOP NOW"
      @click="goToProducts"
    />

    <!-- More Products Section -->
    <section class="more-products">
      <div class="container">
        <h2 class="section-title">更多商品</h2>
        <div v-if="isLoading" class="state-message">商品載入中...</div>
        <div v-else-if="error" class="state-message error">{{ error }}</div>
        <div v-else-if="!moreProducts.length" class="state-message">
          目前沒有可顯示的商品。
        </div>
        <div v-else class="product-grid">
          <ProductCard
            v-for="product in moreProducts"
            :key="product.id"
            :product="product"
            @click="goToProduct(product.id)"
          />
        </div>
        <div class="text-center">
          <button class="btn btn-outline" @click="goToProducts">
            查看更多商品
          </button>
        </div>
      </div>
    </section>

    <!-- Membership Banner -->
    <section class="membership-banner">
      <div class="container">
        <div class="banner-content">
          <div class="banner-text">
            <h3>加入會員取得9折優惠</h3>
          </div>
          <button class="btn btn-secondary" @click="goToLogin">馬上註冊</button>
        </div>
      </div>
    </section>
  </Layout>
</template>

<script>
import Layout from "../components/Layout.vue";
import ProductCard from "../components/ProductCard.vue";
import Banner from "../components/Banner.vue";
import { fetchProducts } from "../services/api";

export default {
  name: "Home",
  components: {
    Layout,
    ProductCard,
    Banner,
  },
  data() {
    return {
      newArrivals: [],
      recommendedProducts: [],
      moreProducts: [],
      isLoading: false,
      error: null,
    };
  },
  created() {
    this.loadProducts();
  },
  methods: {
    async loadProducts() {
      this.isLoading = true;
      this.error = null;

      try {
        const products = await fetchProducts({ limit: 12, sort: "desc" });
        const taggedProducts = products.map((product, index) => ({
          ...product,
          isNew: index < 4,
        }));

        this.newArrivals = taggedProducts.slice(0, 4);
        this.recommendedProducts = taggedProducts.slice(4, 8);
        this.moreProducts = taggedProducts.slice(8, 12);
      } catch (error) {
        this.error = error.message || "載入商品時發生錯誤。";
      } finally {
        this.isLoading = false;
      }
    },
    goToProducts() {
      this.$router.push("/products");
    },
    goToProduct(id) {
      this.$router.push(`/product/${id}`);
    },
    goToLogin() {
      this.$router.push("/login");
    },
  },
};
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: white;
  padding: 4rem 0;
  min-height: 60vh;
  display: flex;
  align-items: center;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  letter-spacing: 2px;
}

.hero-subtitle {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-btn {
  font-size: 1.1rem;
  padding: 1rem 2rem;
}

.hero-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.shoe-placeholder {
  width: 300px;
  height: 200px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
}

.shoe-silhouette {
  width: 200px;
  height: 100px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50px;
  position: relative;
}

.shoe-silhouette::before {
  content: "";
  position: absolute;
  top: -20px;
  left: 20px;
  width: 160px;
  height: 60px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 30px;
}

.new-arrival,
.recommended,
.more-products {
  padding: 4rem 0;
}

.new-arrival {
  background-color: var(--background-white);
}

.recommended {
  background-color: var(--background-gray);
}

.more-products {
  background-color: var(--background-white);
}

.section-title {
  font-size: 2.5rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 0.5rem;
  color: var(--text-dark);
}

.section-subtitle {
  text-align: center;
  color: var(--text-light);
  margin-bottom: 3rem;
  font-size: 1.1rem;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.text-center {
  text-align: center;
}

.membership-banner {
  background-color: var(--accent-color);
  padding: 2rem 0;
}

.banner-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.banner-text h3 {
  color: white;
  font-size: 1.5rem;
  font-weight: 600;
}

@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .product-grid {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
  }

  .banner-content {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}

.state-message {
  text-align: center;
  color: var(--text-light);
  padding: 2rem 0;
}

.state-message.error {
  color: #d32f2f;
}
</style>
