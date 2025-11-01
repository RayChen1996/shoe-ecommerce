<template>
  <Layout>
    <div class="product-detail-page">
      <div class="container">
        <div class="page-layout">
          <!-- Main Content -->
          <main class="main-content">
            <div v-if="isLoading" class="state-message">商品載入中...</div>
            <div v-else-if="error" class="state-message error">{{ error }}</div>
            <div v-else-if="!product" class="state-message">找不到對應的商品。</div>
            <div v-else class="product-content">
              <div class="product-info">
                <h1 class="product-title">{{ product.name }}</h1>
                <p class="product-price">{{ formattedPrice }}</p>
              </div>

              <!-- Product Images -->
              <div class="product-images">
                <div class="image-grid">
                  <div
                    v-for="(image, index) in galleryImages"
                    :key="index"
                    class="image-item"
                    :class="{ active: index === 0 }"
                  >
                    <img
                      v-if="image"
                      :src="image"
                      :alt="`${product.name} 圖片 ${index + 1}`"
                      class="gallery-photo"
                      loading="lazy"
                    />
                    <div v-else class="image-placeholder">
                      <div class="shoe-icon"></div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Product Description -->
              <div class="product-description">
                <p>{{ productDescription }}</p>
              </div>

              <!-- Color Selection -->
              <div class="color-selection">
                <h3 class="section-title">顏色</h3>
                <div class="color-options">
                  <div class="color-option active">
                    <div class="color-circle navy"></div>
                    <span>Navy</span>
                  </div>
                  <div class="color-option">
                    <div class="color-circle beige"></div>
                    <span>Beige</span>
                  </div>
                </div>
              </div>

              <!-- Size Selection -->
              <div class="size-selection">
                <h3 class="section-title">尺寸</h3>
                <div class="size-grid">
                  <button
                    v-for="size in sizes"
                    :key="size.value"
                    class="size-btn"
                    :class="{ active: size.value === selectedSize }"
                    @click="selectSize(size.value)"
                  >
                    {{ size.value }}<br />
                    <small>({{ size.cm }}cm)</small>
                  </button>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="action-buttons">
                <button class="btn btn-outline wishlist-btn">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                    ></path>
                  </svg>
                  加入會員
                </button>
                <button class="btn btn-secondary buy-btn">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="m1 1 4 4 13 13"></path>
                  </svg>
                  立即購買
                </button>
              </div>

              <!-- Product Details -->
              <div class="product-details">
                <h3 class="section-title">商品詳情</h3>
                <ul class="details-list">
                  <li>鞋面材質: Synthetic Leather</li>
                  <li>內裡: 透氣網布</li>
                  <li>鞋底: 2cm 防滑橡膠底</li>
                  <li>產地: 台灣</li>
                  <li>製造日期: 2022年10月</li>
                </ul>
              </div>

              <!-- Shipping Info -->
              <div class="shipping-info">
                <h3 class="section-title">運送資訊</h3>
                <ul class="info-list">
                  <li>全台免運費</li>
                  <li>3-5個工作天送達</li>
                  <li>提供貨到付款服務</li>
                  <li>可指定送達時間</li>
                </ul>
              </div>

              <!-- Return Policy -->
              <div class="return-policy">
                <h3 class="section-title">退換貨方式</h3>
                <ul class="info-list">
                  <li>7天鑑賞期</li>
                  <li>商品需保持全新狀態</li>
                  <li>提供完整包裝</li>
                  <li>退貨運費由買方負擔</li>
                </ul>
              </div>

              <div class="recommended-products">
                <h3 class="section-title">你可能也喜歡...</h3>
                <div v-if="primaryRecommendation" class="recommended-item">
                  <div class="recommended-image">
                    <img
                      v-if="primaryRecommendation.image"
                      :src="primaryRecommendation.image"
                      :alt="primaryRecommendation.name"
                      class="recommended-photo"
                      loading="lazy"
                    />
                    <div v-else class="image-placeholder">
                      <div class="shoe-icon"></div>
                    </div>
                  </div>
                  <div class="recommended-info">
                    <h4>{{ primaryRecommendation.name }}</h4>
                    <p>{{ formatPrice(primaryRecommendation.price) }}</p>
                  </div>
                </div>
                <p v-else class="state-message">目前沒有推薦商品。</p>
              </div>
            </div>
          </main>

          <!-- Sticky Sidebar -->
          <aside
            class="sticky-sidebar"
            v-if="!isLoading && !error && product"
          >
            <div class="sidebar-content">
              <div class="product-info">
                <h2 class="product-title">{{ product.name }}</h2>
                <p class="product-price">{{ formattedPrice }}</p>
              </div>

              <div class="product-description">
                <p>{{ productDescription }}</p>
              </div>

              <div class="color-selection">
                <h3 class="section-title">顏色</h3>
                <div class="color-options">
                  <div class="color-option active">
                    <div class="color-circle navy"></div>
                    <span>Navy</span>
                  </div>
                  <div class="color-option">
                    <div class="color-circle beige"></div>
                    <span>Beige</span>
                  </div>
                </div>
              </div>

              <div class="size-selection">
                <h3 class="section-title">尺寸</h3>
                <div class="size-grid">
                  <button
                    v-for="size in sizes.slice(0, 6)"
                    :key="size.value"
                    class="size-btn"
                    :class="{ active: size.value === selectedSize }"
                    @click="selectSize(size.value)"
                  >
                    {{ size.value }}<br />
                    <small>({{ size.cm }}cm)</small>
                  </button>
                </div>
              </div>

              <div class="action-buttons">
                <button class="btn btn-outline wishlist-btn">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                    ></path>
                  </svg>
                  加入會員
                </button>
                <button class="btn btn-secondary buy-btn">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="m1 1 4 4 13 13"></path>
                  </svg>
                  立即購買
                </button>
              </div>

              <div class="recommended-products" v-if="primaryRecommendation">
                <h3 class="section-title">你可能也喜歡...</h3>
                <div class="recommended-item">
                  <div class="recommended-image">
                    <img
                      v-if="primaryRecommendation.image"
                      :src="primaryRecommendation.image"
                      :alt="primaryRecommendation.name"
                      class="recommended-photo"
                      loading="lazy"
                    />
                    <div v-else class="image-placeholder">
                      <div class="shoe-icon"></div>
                    </div>
                  </div>
                  <div class="recommended-info">
                    <h4>{{ primaryRecommendation.name }}</h4>
                    <p>{{ formatPrice(primaryRecommendation.price) }}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <!-- You Might Also Like Section -->
        <section
          class="recommended-section"
          v-if="!isLoading && !error && product"
        >
          <h2 class="section-title">你可能也喜歡...</h2>
          <div
            v-if="secondaryRecommendations.length"
            class="recommended-grid"
          >
            <div
              class="recommended-card"
              v-for="product in secondaryRecommendations"
              :key="product.id"
            >
              <div class="recommended-image">
                <img
                  v-if="product.image"
                  :src="product.image"
                  :alt="product.name"
                  class="recommended-photo"
                  loading="lazy"
                />
                <div v-else class="image-placeholder">
                  <div class="shoe-icon"></div>
                </div>
              </div>
              <div class="recommended-info">
                <h4>{{ product.name }}</h4>
                <p>{{ formatPrice(product.price) }}</p>
              </div>
            </div>
          </div>
          <p v-else class="state-message">目前沒有推薦商品。</p>
        </section>

        <!-- Membership Banner -->
        <div class="membership-banner">
          <div class="banner-content">
            <div class="banner-text">
              <h3>加入會員取得9折優惠</h3>
            </div>
            <button class="btn btn-secondary" @click="goToLogin">
              立即加入
            </button>
          </div>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script>
import Layout from "../components/Layout.vue";
import { fetchProductById, fetchProducts } from "../services/api";

export default {
  name: "ProductDetail",
  components: {
    Layout,
  },
  data() {
    return {
      selectedSize: 38,
      sizes: [
        { value: 36, cm: "22.5" },
        { value: 37, cm: "23.0" },
        { value: 38, cm: "23.5" },
        { value: 39, cm: "24.0" },
        { value: 40, cm: "24.5" },
        { value: 41, cm: "25.0" },
        { value: 42, cm: "25.5" },
      ],
      product: null,
      recommendedProducts: [],
      isLoading: false,
      error: null,
    };
  },
  computed: {
    formattedPrice() {
      return this.product ? `NT$${this.product.price.toLocaleString()}` : "";
    },
    productDescription() {
      return (
        this.product?.description ||
        "這是一款結合時尚與舒適的運動鞋，採用高品質材料製作。"
      );
    },
    galleryImages() {
      if (!this.product) {
        return new Array(8).fill(null);
      }

      const placeholders = new Array(7).fill(null);
      return [this.product.image, ...placeholders];
    },
    primaryRecommendation() {
      return this.recommendedProducts.length
        ? this.recommendedProducts[0]
        : null;
    },
    secondaryRecommendations() {
      return this.recommendedProducts.slice(0, 4);
    },
  },
  created() {
    this.loadProduct();
  },
  watch: {
    "$route.params.id": "loadProduct",
  },
  methods: {
    async loadProduct() {
      const productId = this.$route.params.id;

      if (!productId) {
        this.error = "找不到對應的商品。";
        this.product = null;
        return;
      }

      this.isLoading = true;
      this.error = null;
      this.recommendedProducts = [];

      try {
        const product = await fetchProductById(productId);
        this.product = product;

        try {
          const recommendations = await fetchProducts({ limit: 8, sort: "desc" });
          this.recommendedProducts = recommendations
            .filter((item) => item.id !== product.id)
            .slice(0, 4);
        } catch (recommendationError) {
          console.error(recommendationError);
          this.recommendedProducts = [];
        }
      } catch (error) {
        this.error = error.message || "載入商品資訊時發生錯誤。";
        this.product = null;
      } finally {
        this.isLoading = false;
      }
    },
    selectSize(size) {
      this.selectedSize = size;
    },
    goToLogin() {
      this.$router.push("/login");
    },
    formatPrice(value) {
      if (typeof value !== "number") {
        return "--";
      }

      return `NT$${value.toLocaleString()}`;
    },
  },
};
</script>

<style scoped>
.product-detail-page {
  padding: 2rem 0;
}

.page-layout {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 3rem;
}

.main-content {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: var(--shadow);
}

.product-info {
  margin-bottom: 2rem;
}

.product-title {
  font-size: 2rem;
  font-weight: bold;
  color: var(--text-dark);
  margin-bottom: 0.5rem;
}

.product-price {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--primary-color);
}

.product-images {
  margin-bottom: 2rem;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}

.image-item {
  aspect-ratio: 1;
  background: var(--background-gray);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.image-item.active {
  border: 2px solid var(--primary-color);
}

.image-placeholder {
  width: 60px;
  height: 40px;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.shoe-icon {
  width: 40px;
  height: 20px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
}

.product-description {
  margin-bottom: 2rem;
  color: var(--text-light);
  line-height: 1.6;
}

.section-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 1rem;
}

.color-selection,
.size-selection {
  margin-bottom: 2rem;
}

.color-options {
  display: flex;
  gap: 1rem;
}

.color-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.3s ease;
}

.color-option.active {
  background-color: var(--background-gray);
}

.color-circle {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid var(--border-color);
}

.color-circle.navy {
  background-color: #2c3e50;
}

.color-circle.beige {
  background-color: #f4e4bc;
}

.size-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
}

.size-btn {
  padding: 0.75rem;
  border: 1px solid var(--border-color);
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.size-btn:hover {
  border-color: var(--primary-color);
}

.size-btn.active {
  background-color: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}

.action-buttons {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.wishlist-btn,
.buy-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.details-list,
.info-list {
  list-style: none;
  padding-left: 0;
}

.details-list li,
.info-list li {
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-color);
}

.details-list li:last-child,
.info-list li:last-child {
  border-bottom: none;
}

.sticky-sidebar {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.sidebar-content {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: var(--shadow);
}

.recommended-products {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-color);
}

.recommended-item {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.recommended-image {
  width: 60px;
  height: 60px;
  background: var(--background-gray);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.recommended-info h4 {
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
}

.recommended-info p {
  font-size: 0.8rem;
  color: var(--primary-color);
  font-weight: 600;
}

.product-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.gallery-photo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 1rem;
}

.recommended-photo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.state-message {
  text-align: center;
  color: var(--text-light);
  padding: 1.5rem 0;
}

.state-message.error {
  color: #d32f2f;
}

.recommended-section {
  margin: 3rem 0;
}

.recommended-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.recommended-card {
  background: white;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: var(--shadow);
  text-align: center;
}

.recommended-card .recommended-image {
  width: 100%;
  height: 120px;
  margin-bottom: 1rem;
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

  .sticky-sidebar {
    position: static;
  }

  .image-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .size-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .action-buttons {
    flex-direction: column;
  }

  .banner-content {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}
</style>
