<script setup>
import { useMarketStore } from '../stores/market';
import { useI18n } from 'vue-i18n';
import { useTheme } from '../composables/useTheme';
import { computed } from 'vue';
import AppLogo from './AppLogo.vue';

const store = useMarketStore();
const { locale } = useI18n();
const { theme } = useTheme();

// دالة التبديل المباشر للغة
const toggleLang = () => {
  locale.value = locale.value === 'ar' ? 'en' : 'ar';
};

// دالة التبديل المباشر للعملة
const toggleCurrency = () => {
  store.currency = store.currency === 'USD' ? 'IQD' : 'USD';
};

const cartCount = computed(() => store.cart.length);
</script>

<template>
  <nav class="sticky top-0 z-30 bg-bg-main/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
    <div class="container mx-auto px-4 py-4">
      <div class="flex items-center justify-between gap-4">
        
        <router-link to="/">
          <AppLogo />
        </router-link>

        <div class="flex items-center gap-3 md:gap-5">
          
          <button 
            @click="theme = theme === 'dark' ? 'light' : 'dark'"
            class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-main transition active:scale-95"
            title="Toggle Theme"
          >
            <svg v-if="theme === 'light'" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>

          <button 
            @click="toggleLang"
            class="flex items-center justify-center w-10 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition border border-transparent hover:border-gray-200 dark:hover:border-gray-700 active:scale-95"
            :title="locale === 'en' ? 'Switch to Arabic' : 'Switch to English'"
          >
            <img v-if="locale === 'en'" src="https://flagcdn.com/w40/us.png" class="w-6 h-4 object-cover rounded shadow-sm" alt="English">
            <img v-else src="https://flagcdn.com/w40/iq.png" class="w-6 h-4 object-cover rounded shadow-sm" alt="Arabic">
          </button>

          <button 
            @click="toggleCurrency"
            class="flex items-center justify-center w-12 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition border border-transparent hover:border-gray-200 dark:hover:border-gray-700 active:scale-95"
            :title="store.currency === 'USD' ? 'Switch to IQD' : 'Switch to USD'"
          >
            <span class="text-sm font-black text-text-main font-mono tracking-wide">
              {{ store.currency === 'USD' ? '$' : 'IQD' }}
            </span>
          </button>
          
          <button @click="store.toggleCart" class="relative group p-1 active:scale-95 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-text-main group-hover:text-primary transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span v-if="cartCount" class="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm border-2 border-bg-main">
              {{ cartCount }}
            </span>
          </button>
        </div>

      </div>
    </div>
  </nav>
</template>