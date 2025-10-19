import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import ProductList from "../views/ProductList.vue";
import ProductDetail from "../views/ProductDetail.vue";
import Collection from "../views/Collection.vue";
import Login from "../views/Login.vue";
import BrandStory from "../views/BrandStory.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/products",
    name: "ProductList",
    component: ProductList,
  },
  {
    path: "/product/:id",
    name: "ProductDetail",
    component: ProductDetail,
  },
  {
    path: "/collection",
    name: "Collection",
    component: Collection,
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/brand-story",
    name: "BrandStory",
    component: BrandStory,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
