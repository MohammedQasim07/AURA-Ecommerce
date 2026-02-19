<script setup>
import { useTheme } from './composables/useTheme'; // استيراد السكربت
import Navbar from './components/Navbar.vue';
import CartDrawer from './components/CartDrawer.vue';
import ToastNotification from './components/ToastNotification.vue';

// هذا السطر ضروري لتشغيل مراقبة الثيم عند تحميل الصفحة
const { theme } = useTheme(); 
</script>

<template>
  <div class="min-h-screen bg-bg-main text-text-main font-tajawal transition-colors duration-500">
    <Navbar />
    <CartDrawer />
    <ToastNotification />
    
    <main>
      <router-view></router-view> 
    </main>
  </div>
</template>