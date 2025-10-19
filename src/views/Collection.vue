<template>
  <Layout>
    <div class="collection-page">
      <div class="container">
        <!-- Page Header -->
        <div class="page-header">
          <div class="header-content">
            <div class="collection-info">
              <div class="check-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <polyline points="20,6 9,17 4,12"></polyline>
                </svg>
              </div>
              <h1 class="page-title">我的收藏</h1>
            </div>

            <div class="store-hours-banner">
              <div class="truck-icon">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16,8 20,8 23,11 23,16 16,16"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
              </div>
              <span class="store-hours-text"
                >門市營業時間: 週一至週五 10:00 - 22:00</span
              >
            </div>
          </div>
        </div>

        <!-- Collection Items -->
        <div class="collection-items">
          <div
            v-for="item in collectionItems"
            :key="item.id"
            class="collection-item"
          >
            <div class="item-image">
              <div class="image-placeholder">
                <div class="shoe-icon"></div>
              </div>
            </div>
            <div class="item-info">
              <h3 class="item-name">{{ item.name }}</h3>
              <div class="item-details">
                <span class="item-size">尺寸 {{ item.size }}</span>
                <span class="item-color">顏色 {{ item.color }}</span>
              </div>
              <p class="item-price">NT${{ item.price.toLocaleString() }}</p>
            </div>
          </div>
        </div>

        <!-- Action Button -->
        <div class="action-section">
          <button class="btn btn-secondary booking-btn" @click="bookFitting">
            立即預約門市試穿
          </button>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script>
import Layout from "../components/Layout.vue";

export default {
  name: "Collection",
  components: {
    Layout,
  },
  data() {
    return {
      collectionItems: [
        {
          id: 1,
          name: "PLATFORM 404",
          size: 38,
          color: "Navy",
          price: 2600,
          image: "/images/platform-404.jpg",
        },
        {
          id: 2,
          name: "BOOMLOK",
          size: 38,
          color: "White",
          price: 3200,
          image: "/images/boombrok.jpg",
        },
        {
          id: 3,
          name: "MELTY KISS",
          size: 38,
          color: "Violet",
          price: 4000,
          image: "/images/molly-kiss.jpg",
        },
      ],
    };
  },
  methods: {
    bookFitting() {
      // 實作預約試穿功能
      console.log("Book fitting");
    },
  },
};
</script>

<style scoped>
.collection-page {
  padding: 2rem 0;
}

.page-header {
  margin-bottom: 3rem;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.collection-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.check-icon {
  width: 40px;
  height: 40px;
  background-color: var(--primary-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.page-title {
  font-size: 2rem;
  font-weight: bold;
  color: var(--text-dark);
}

.store-hours-banner {
  background-color: var(--accent-color);
  padding: 1rem 1.5rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.truck-icon {
  color: white;
}

.store-hours-text {
  color: white;
  font-weight: 500;
}

.collection-items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.collection-item {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: var(--shadow);
  display: flex;
  gap: 1.5rem;
  align-items: center;
  transition: transform 0.3s ease;
}

.collection-item:hover {
  transform: translateY(-2px);
}

.item-image {
  width: 120px;
  height: 120px;
  background: var(--background-gray);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.image-placeholder {
  width: 80px;
  height: 50px;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.shoe-icon {
  width: 50px;
  height: 25px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
}

.item-info {
  flex: 1;
}

.item-name {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 0.5rem;
}

.item-details {
  display: flex;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.item-size,
.item-color {
  color: var(--text-light);
  font-size: 0.9rem;
}

.item-price {
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--primary-color);
}

.action-section {
  text-align: center;
}

.booking-btn {
  font-size: 1.1rem;
  padding: 1rem 2rem;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    align-items: flex-start;
  }

  .collection-item {
    flex-direction: column;
    text-align: center;
  }

  .item-image {
    width: 100px;
    height: 100px;
  }

  .item-details {
    justify-content: center;
  }
}
</style>
