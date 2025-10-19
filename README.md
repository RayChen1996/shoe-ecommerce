# URBNSTEP 鞋子電商網站

這是一個基於 Vue 3 的鞋子電商網站前台，使用官方 Vue CLI 建立，並根據設計圖進行完整的組件化切版。

## 專案特色

- 🎨 **完整響應式設計** - 支援桌面版和行動版
- 🧩 **組件化架構** - 可重用的組件設計
- 🎯 **現代化 UI** - 簡潔美觀的使用者介面
- 📱 **行動優先** - 針對行動裝置優化
- 🚀 **Vue 3** - 使用最新的 Vue 3 技術棧

## 技術棧

- **前端框架**: Vue 3
- **路由**: Vue Router 4
- **建構工具**: Vite
- **樣式**: CSS3 + CSS Variables
- **圖標**: SVG Icons

## 專案結構

```
shoe-ecommerce/
├── src/
│   ├── components/          # 共用組件
│   │   ├── Header.vue      # 頁首組件
│   │   ├── Footer.vue      # 頁尾組件
│   │   ├── Layout.vue      # 主要布局組件
│   │   ├── ProductCard.vue # 商品卡片組件
│   │   ├── Banner.vue      # 橫幅組件
│   │   └── Pagination.vue  # 分頁組件
│   ├── views/              # 頁面組件
│   │   ├── Home.vue        # 首頁
│   │   ├── ProductList.vue # 商品列表頁
│   │   ├── ProductDetail.vue # 商品詳情頁
│   │   ├── Collection.vue  # 收藏頁
│   │   ├── Login.vue       # 登入頁
│   │   └── BrandStory.vue  # 品牌故事頁
│   ├── router/             # 路由配置
│   │   └── index.js
│   ├── assets/             # 靜態資源
│   │   ├── css/
│   │   │   └── main.css    # 主要樣式
│   │   └── images/         # 圖片資源
│   ├── App.vue             # 根組件
│   └── main.js             # 入口檔案
├── index.html              # HTML 模板
├── package.json            # 專案配置
└── vite.config.js         # Vite 配置
```

## 頁面功能

### 🏠 首頁 (Home)

- Hero section 展示品牌形象
- 新商品推薦區塊
- 推薦商品展示
- 聯名系列橫幅
- 更多商品區塊
- 會員優惠橫幅

### 📦 商品列表頁 (ProductList)

- 側邊欄分類篩選
- 商品網格展示
- 分頁功能
- 響應式布局

### 👟 商品詳情頁 (ProductDetail)

- 商品圖片展示
- 顏色選擇
- 尺寸選擇
- 商品詳細資訊
- 運送資訊
- 退換貨政策
- 相關商品推薦

### ❤️ 收藏頁 (Collection)

- 收藏商品列表
- 商品詳細資訊
- 門市營業時間
- 預約試穿功能

### 🔐 登入頁 (Login)

- 社交登入選項 (Facebook, Apple, Google)
- 登入/註冊切換
- 品牌形象展示

### 📖 品牌故事頁 (BrandStory)

- 品牌介紹
- 品牌里程碑
- 品牌理念
- 品牌小故事
- 側邊欄資訊

## 組件說明

### Layout 組件

- `Header.vue` - 包含品牌 logo、導航選單、搜尋、購物車、用戶圖標
- `Footer.vue` - 包含品牌資訊、連結、社交媒體、版權資訊
- `Layout.vue` - 主要布局容器，整合 Header 和 Footer

### 共用組件

- `ProductCard.vue` - 商品卡片，包含圖片、名稱、價格、NEW 標籤
- `Banner.vue` - 橫幅組件，支援標題、副標題、按鈕
- `Pagination.vue` - 分頁組件，支援頁面切換

## 樣式設計

### 色彩系統

- **主色**: `#4CAF50` (綠色)
- **次色**: `#2E7D32` (深綠色)
- **強調色**: `#81C784` (淺綠色)
- **文字色**: `#2c3e50` (深灰)
- **背景色**: `#ffffff` (白色)

### 響應式斷點

- **桌面版**: 768px 以上
- **行動版**: 768px 以下

## 安裝與執行

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

### 建構生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

## 路由配置

- `/` - 首頁
- `/products` - 商品列表
- `/product/:id` - 商品詳情
- `/collection` - 收藏頁
- `/login` - 登入頁
- `/brand-story` - 品牌故事

## 開發注意事項

1. **組件命名**: 使用 PascalCase 命名
2. **樣式作用域**: 使用 `scoped` 避免樣式衝突
3. **響應式設計**: 所有組件都支援響應式布局
4. **無障礙設計**: 使用語義化 HTML 和適當的 ARIA 標籤
5. **效能優化**: 使用 Vue 3 的 Composition API 和響應式系統

## 未來擴展

- [ ] 加入狀態管理 (Pinia)
- [ ] 實作購物車功能
- [ ] 加入用戶認證系統
- [ ] 實作商品搜尋功能
- [ ] 加入商品篩選功能
- [ ] 實作商品評價系統
- [ ] 加入多語言支援
- [ ] 實作 PWA 功能

## 授權

Copyright © 2023 URBNSTEP All Rights Reserved.
