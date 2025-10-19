<template>
  <section class="banner" @click="$emit('click')">
    <div class="banner-content">
      <div class="banner-text">
        <h2 class="banner-title">{{ title }}</h2>
        <p class="banner-subtitle" v-if="subtitle">{{ subtitle }}</p>
      </div>
      <button class="btn btn-primary banner-btn">
        {{ buttonText }}
      </button>
    </div>
    <div class="banner-decoration">
      <div class="lightning-bolt"></div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Banner",
  props: {
    title: {
      type: String,
      required: true,
    },
    subtitle: {
      type: String,
      default: "",
    },
    buttonText: {
      type: String,
      default: "了解更多",
    },
  },
  emits: ["click"],
};
</script>

<style scoped>
.banner {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: white;
  padding: 3rem 0;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.banner:hover {
  transform: scale(1.02);
}

.banner-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
}

.banner-title {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  letter-spacing: 1px;
}

.banner-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
}

.banner-btn {
  font-size: 1.1rem;
  padding: 1rem 2rem;
  background-color: var(--primary-color);
  border: none;
}

.banner-btn:hover {
  background-color: var(--secondary-color);
}

.banner-decoration {
  position: absolute;
  top: 50%;
  right: 10%;
  transform: translateY(-50%);
  z-index: 1;
}

.lightning-bolt {
  width: 60px;
  height: 100px;
  background: var(--primary-color);
  clip-path: polygon(
    30% 0%,
    70% 0%,
    50% 30%,
    80% 30%,
    20% 100%,
    50% 70%,
    20% 70%
  );
  opacity: 0.3;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.1);
  }
}

@media (max-width: 768px) {
  .banner {
    padding: 2rem 0;
  }

  .banner-content {
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }

  .banner-title {
    font-size: 2rem;
  }

  .banner-decoration {
    right: 5%;
  }

  .lightning-bolt {
    width: 40px;
    height: 70px;
  }
}
</style>
