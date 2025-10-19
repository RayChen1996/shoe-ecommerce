<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <!-- Logo -->
        <div class="logo">
          <router-link to="/" class="logo-link"> URBNSTEP </router-link>
        </div>

        <!-- Navigation -->
        <nav class="nav">
          <ul class="nav-list">
            <li class="nav-item">
              <router-link to="/" class="nav-link">首頁</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/products" class="nav-link"
                >商品列表</router-link
              >
            </li>
            <li class="nav-item">
              <router-link to="/brand-story" class="nav-link"
                >品牌故事</router-link
              >
            </li>
            <li class="nav-item">
              <router-link to="/collection" class="nav-link"
                >我的收藏</router-link
              >
            </li>
          </ul>
        </nav>

        <!-- User Actions -->
        <div class="user-actions">
          <button class="icon-btn search-btn" @click="toggleSearch">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>
          <button class="icon-btn cart-btn" @click="goToCart">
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
            <span class="cart-count" v-if="cartCount > 0">{{ cartCount }}</span>
          </button>
          <button class="icon-btn user-btn" @click="goToLogin">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "Header",
  data() {
    return {
      cartCount: 0,
    };
  },
  methods: {
    toggleSearch() {
      // 實作搜尋功能
      console.log("Toggle search");
    },
    goToCart() {
      // 前往購物車
      console.log("Go to cart");
    },
    goToLogin() {
      this.$router.push("/login");
    },
  },
};
</script>

<style scoped>
.header {
  background-color: var(--background-white);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
}

.logo-link {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--text-dark);
  text-decoration: none;
  letter-spacing: 1px;
}

.nav-list {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav-link {
  color: var(--text-dark);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--primary-color);
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.icon-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 50%;
  transition: background-color 0.3s ease;
  position: relative;
}

.icon-btn:hover {
  background-color: var(--background-gray);
}

.cart-count {
  position: absolute;
  top: -5px;
  right: -5px;
  background-color: var(--primary-color);
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .nav {
    display: none;
  }

  .header-content {
    padding: 0.75rem 0;
  }

  .logo-link {
    font-size: 1.25rem;
  }
}
</style>
