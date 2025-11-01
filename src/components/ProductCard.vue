<template>
  <div class="product-card" @click="$emit('click')">
    <div class="product-image" :class="{ 'has-photo': !!product.image }">
      <img
        v-if="product.image"
        :src="product.image"
        :alt="product.name"
        class="product-photo"
        loading="lazy"
      />
      <div v-else class="image-placeholder">
        <div class="shoe-icon"></div>
      </div>
      <div class="product-badges" v-if="product.isNew">
        <span class="badge new-badge">NEW</span>
      </div>
    </div>
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-price">NT${{ product.price.toLocaleString() }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductCard",
  props: {
    product: {
      type: Object,
      required: true,
    },
  },
  emits: ["click"],
};
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.product-image {
  position: relative;
  height: 250px;
  background: var(--background-gray);
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-image.has-photo {
  background: white;
}

.product-photo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 1.5rem;
}

.image-placeholder {
  width: 120px;
  height: 80px;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.shoe-icon {
  width: 80px;
  height: 40px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 20px;
  position: relative;
}

.shoe-icon::before {
  content: "";
  position: absolute;
  top: -10px;
  left: 10px;
  width: 60px;
  height: 30px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 15px;
}

.product-badges {
  position: absolute;
  top: 10px;
  left: 10px;
}

.badge {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.new-badge {
  background-color: var(--primary-color);
  color: white;
}

.product-info {
  padding: 1.5rem;
  text-align: center;
}

.product-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 0.5rem;
}

.product-price {
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--primary-color);
}

@media (max-width: 768px) {
  .product-image {
    height: 200px;
  }

  .image-placeholder {
    width: 100px;
    height: 70px;
  }

  .shoe-icon {
    width: 70px;
    height: 35px;
  }

  .shoe-icon::before {
    width: 50px;
    height: 25px;
    top: -8px;
    left: 8px;
  }

  .product-info {
    padding: 1rem;
  }

  .product-name {
    font-size: 1rem;
  }

  .product-price {
    font-size: 1.1rem;
  }
}
</style>
