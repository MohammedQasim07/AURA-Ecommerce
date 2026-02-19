<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import { useMarketStore } from '../stores/market';
import { useI18n } from 'vue-i18n';

const route = useRoute();
const store = useMarketStore();
const { t } = useI18n();
const product = ref(null);
const loading = ref(true);

onMounted(async () => {
  loading.value = true;
  try {
    const res = await axios.get(`https://dummyjson.com/products/${route.params.id}`);
    product.value = res.data;
  } catch (e) {
    console.error(e);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="min-h-screen py-10 px-4 md:px-8">
    <div class="max-w-7xl mx-auto">
      
      <router-link 
        to="/" 
        class="inline-flex items-center gap-2 text-text-muted hover:text-primary font-bold mb-8 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        {{ t('backToCollection') }}
      </router-link>

      <div v-if="loading" class="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
        <div class="h-[500px] bg-bg-card rounded-3xl"></div>
        <div class="space-y-6 py-10">
          <div class="h-8 w-3/4 bg-bg-card rounded-lg"></div>
          <div class="h-4 w-full bg-bg-card rounded-lg"></div>
          <div class="h-4 w-2/3 bg-bg-card rounded-lg"></div>
        </div>
      </div>

      <div v-else-if="product" class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        <div class="space-y-4">
          <div class="bg-bg-card rounded-[2.5rem] p-10 shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden group">
            <img 
              :src="product.thumbnail" 
              :alt="product.title" 
              class="w-full h-[500px] object-contain mix-blend-multiply dark:mix-blend-normal transition-transform duration-700 group-hover:scale-110"
            >
            <div v-if="product.discountPercentage" class="absolute top-6 left-6 bg-red-500 text-white font-bold px-3 py-1 rounded-full shadow-lg">
              -{{ Math.round(product.discountPercentage) }}% {{ t('off') }}
            </div>
          </div>
          
          <div class="flex gap-4 overflow-x-auto py-2 no-scrollbar">
            <div v-for="img in product.images" :key="img" class="w-24 h-24 bg-bg-card rounded-2xl p-2 border border-gray-100 dark:border-gray-800 cursor-pointer hover:border-primary transition-all flex-shrink-0">
              <img :src="img" class="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal">
            </div>
          </div>
        </div>

        <div class="flex flex-col justify-center lg:py-8">
          <div class="flex items-center gap-3 mb-4">
            <span class="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-primary/20">
              {{ product.category }}
            </span>
            <div class="flex items-center gap-1 text-yellow-500 text-sm font-bold">
              ★ {{ product.rating }} <span class="text-text-muted font-normal">(120 {{ t('reviews') }})</span>
            </div>
          </div>
          
          <h1 class="text-4xl md:text-5xl font-black text-text-main mb-6 leading-tight">
            {{ product.title }}
          </h1>
          
          <p class="text-text-muted text-lg leading-relaxed mb-8 border-l-4 border-gray-200 dark:border-gray-800 pl-6">
            {{ product.description }}
          </p>

          <div class="border-t border-gray-100 dark:border-gray-800 pt-8 mt-auto space-y-8">
            <div class="flex flex-col">
              <span class="text-sm text-text-muted mb-1">{{ t('totalPrice') }}</span>
              <div class="flex items-end gap-4">
                <span class="text-5xl font-black text-primary font-mono tracking-tighter">
                  {{ store.formatPrice(product.price) }}
                </span>
                <span v-if="product.discountPercentage" class="text-xl text-gray-400 line-through mb-2">
                   {{ store.formatPrice(product.price * 1.2) }}
                </span>
              </div>
            </div>

            <div class="flex gap-4">
              <button 
                @click="store.addToCart(product)"
                class="flex-1 bg-text-main text-bg-main hover:bg-primary hover:text-white py-5 rounded-2xl font-bold text-xl shadow-xl hover:shadow-primary/30 transition-all transform active:scale-95 flex items-center justify-center gap-3"
              >
                <span>{{ t('addToCart') }}</span>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </button>
            </div>
            
            <p class="text-center text-xs text-text-muted mt-4">{{ t('shippingNote') }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>