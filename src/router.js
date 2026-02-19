import { createRouter, createWebHistory } from 'vue-router';
import ProductList from './components/ProductList.vue';
import ProductDetails from './components/ProductDetails.vue';
import Checkout from './components/Checkout.vue'; // استيراد

const routes = [
  { path: '/', component: ProductList },
  { path: '/product/:id', name: 'ProductDetails', component: ProductDetails },
  { path: '/checkout', name: 'Checkout', component: Checkout }, // المسار الجديد
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return { top: 0 }; // الصعود لأعلى الصفحة عند الانتقال
  }
});

export default router;