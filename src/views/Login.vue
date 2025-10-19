<template>
  <Layout>
    <div class="login-page">
      <div class="container">
        <div class="page-layout">
          <!-- Promotional Section -->
          <section class="promotional-section">
            <div class="promo-content">
              <h1 class="promo-title">URBNSTEP</h1>
              <p class="promo-subtitle">Your Step, Your Statement</p>
              <div class="promo-image">
                <div class="shoe-placeholder">
                  <div class="shoe-silhouette"></div>
                </div>
              </div>
            </div>
          </section>

          <!-- Login Form Section -->
          <section class="login-section">
            <div class="login-content">
              <h2 class="welcome-title">歡迎!</h2>

              <!-- Login Tabs -->
              <div class="login-tabs">
                <button
                  class="tab-btn"
                  :class="{ active: activeTab === 'login' }"
                  @click="activeTab = 'login'"
                >
                  登入
                </button>
                <button
                  class="tab-btn"
                  :class="{ active: activeTab === 'register' }"
                  @click="activeTab = 'register'"
                >
                  註冊
                </button>
              </div>

              <!-- Social Login Options -->
              <div class="social-login">
                <button
                  class="social-btn facebook-btn"
                  @click="loginWithFacebook"
                >
                  <div class="social-icon facebook-icon">f</div>
                  <span>Facebook 登入</span>
                </button>

                <button class="social-btn apple-btn" @click="loginWithApple">
                  <div class="social-icon apple-icon">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path
                        d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
                      />
                    </svg>
                  </div>
                  <span>Apple 登入</span>
                </button>

                <button class="social-btn google-btn" @click="loginWithGoogle">
                  <div class="social-icon google-icon">G</div>
                  <span>Google 登入</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script>
import Layout from "../components/Layout.vue";

export default {
  name: "Login",
  components: {
    Layout,
  },
  data() {
    return {
      activeTab: "login",
    };
  },
  methods: {
    loginWithFacebook() {
      console.log("Login with Facebook");
    },
    loginWithApple() {
      console.log("Login with Apple");
    },
    loginWithGoogle() {
      console.log("Login with Google");
    },
  },
};
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
}

.page-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 600px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow);
}

.promotional-section {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: white;
  padding: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.promo-content {
  text-align: center;
}

.promo-title {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  letter-spacing: 2px;
}

.promo-subtitle {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.promo-image {
  display: flex;
  justify-content: center;
}

.shoe-placeholder {
  width: 200px;
  height: 120px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
}

.shoe-silhouette {
  width: 120px;
  height: 60px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 30px;
  position: relative;
}

.shoe-silhouette::before {
  content: "";
  position: absolute;
  top: -15px;
  left: 15px;
  width: 90px;
  height: 45px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 22px;
}

.login-section {
  background-color: var(--background-gray);
  padding: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-content {
  width: 100%;
  max-width: 400px;
}

.welcome-title {
  font-size: 2rem;
  font-weight: bold;
  color: var(--text-dark);
  text-align: center;
  margin-bottom: 2rem;
}

.login-tabs {
  display: flex;
  margin-bottom: 2rem;
  background: white;
  border-radius: 8px;
  padding: 4px;
}

.tab-btn {
  flex: 1;
  padding: 0.75rem 1rem;
  border: none;
  background: transparent;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
}

.tab-btn.active {
  background-color: var(--primary-color);
  color: white;
}

.social-login {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.social-btn {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--border-color);
  background: white;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
}

.social-btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.social-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
}

.facebook-icon {
  background-color: #1877f2;
  color: white;
}

.apple-icon {
  background-color: #000;
  color: white;
}

.google-icon {
  background-color: #4285f4;
  color: white;
}

@media (max-width: 768px) {
  .page-layout {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .promotional-section,
  .login-section {
    padding: 2rem;
  }

  .promo-title {
    font-size: 2rem;
  }

  .welcome-title {
    font-size: 1.5rem;
  }

  .social-btn {
    padding: 0.75rem;
  }

  .social-icon {
    width: 35px;
    height: 35px;
    font-size: 1rem;
  }
}
</style>
