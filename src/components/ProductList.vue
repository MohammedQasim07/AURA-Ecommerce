<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import { useMarketStore } from '../stores/market';
import { useI18n } from 'vue-i18n';

const products = ref([]);
const isLoading = ref(true);
const searchQuery = ref('');
const selectedCategory = ref('all');
const showAllCategories = ref(false);
const store = useMarketStore();
const { t } = useI18n();

// قائمة الأولويات (نرتب هذه في البداية)
const priorityCategories = [
  'smartphones', 
  'laptops', 
  'tablets', 
  'mobile-accessories', 
  'mens-watches', 
  'mens-shoes'
];

onMounted(async () => {
  try {
    isLoading.value = true;
    const response = await axios.get('https://dummyjson.com/products?limit=100');
    products.value = response.data.products;
  } catch (error) {
    console.error('Error:', error);
  } finally {
    isLoading.value = false;
  }
});

const categories = computed(() => {
  const allCats = [...new Set(products.value.map(p => p.category))];
  
  // 1. استخراج تصنيفات الأولوية الموجودة فعلاً في البيانات
  const priorities = allCats.filter(c => priorityCategories.includes(c));
  
  // 2. استخراج الباقي وترتيبهم أبجدياً
  const others = allCats.filter(c => !priorityCategories.includes(c)).sort();
  
  // 3. الدمج: الكل + الأولويات + الباقي
  return ['all', ...priorities, ...others];
});

const visibleCategories = computed(() => {
  // إذا ضغط "المزيد"، اعرض الكل
  if (showAllCategories.value) {
    return categories.value;
  }
  // وإلا اعرض أول 6 فقط (للحفاظ على نظافة الواجهة)
  return categories.value.slice(0, 6);
});

const filteredProducts = computed(() => {
  return products.value.filter(product => {
    const q = searchQuery.value.toLowerCase();
    const matchesSearch = product.title.toLowerCase().includes(q) || 
                          product.category.toLowerCase().includes(q);
    const matchesCategory = selectedCategory.value === 'all' || product.category === selectedCategory.value;
    return matchesSearch && matchesCategory;
  });
});
</script>

<template>
  <div class="relative min-h-screen pb-20 overflow-hidden">
    
    <div class="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div class="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-blob"></div>
      <div class="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-blob animation-delay-2000"></div>
    </div>

    <div class="relative z-10 container mx-auto px-4 pt-6">

      <div class="text-center py-8 lg:py-12 space-y-6 max-w-4xl mx-auto">
        <h1 class="text-5xl md:text-7xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-text-main via-gray-500 to-text-main animate-fade-in-up">
          {{ t('redefine') }} <span class="text-primary italic">{{ t('style') }}.</span>
        </h1>
        
        <div class="relative max-w-2xl mx-auto mt-8 group">
          <div class="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur opacity-25 group-focus-within:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div class="relative flex items-center bg-white dark:bg-gray-900/90 backdrop-blur-xl rounded-2xl p-2 shadow-2xl border border-gray-100 dark:border-gray-800">
            <span class="pl-4 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </span>
            <input 
              v-model="searchQuery"
              type="text" 
              class="w-full p-3 bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-text-main placeholder-gray-400 text-lg"
              :placeholder="t('searchPlaceholder')"
            >
          </div>
        </div>

        <div class="mt-8 transition-all duration-500 ease-in-out">
          
          <div 
            v-if="!showAllCategories"
            class="flex gap-3 overflow-x-auto pb-4 snap-x justify-start md:justify-center px-1 scrollbar-hide"
          >
            <button 
              v-for="cat in visibleCategories" 
              :key="cat"
              @click="selectedCategory = cat"
              class="snap-start shrink-0 px-5 py-2.5 rounded-full text-sm font-bold border transition-all duration-300 backdrop-blur-md capitalize whitespace-nowrap"
              :class="selectedCategory === cat 
                ? 'bg-primary text-white border-primary shadow-lg shadow-primary/30 transform scale-105' 
                : 'bg-white/50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 text-text-muted hover:border-gray-400 dark:hover:border-gray-500'"
            >
              {{ cat.replace('-', ' ') }}
            </button>

            <button 
              v-if="categories.length > 6"
              @click="showAllCategories = true"
              class="snap-start shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-primary hover:bg-primary hover:text-white transition-colors border border-transparent hover:border-primary"
              title="Show All Categories"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>

          <div v-else class="bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-3xl p-6 border border-gray-100 dark:border-gray-800 animate-fade-in-up">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-sm font-bold text-text-muted uppercase tracking-wider">All Categories</h3>
              <button @click="showAllCategories = false" class="text-xs text-primary font-bold hover:underline">Close</button>
            </div>
            
            <div class="flex flex-wrap gap-3 justify-center">
              <button 
                v-for="cat in categories" 
                :key="cat"
                @click="selectedCategory = cat; showAllCategories = false" 
                class="px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200 capitalize"
                :class="selectedCategory === cat 
                  ? 'bg-primary text-white border-primary shadow-md' 
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-text-muted hover:border-primary hover:text-primary'"
              >
                {{ cat.replace('-', ' ') }}
              </button>
            </div>
          </div>

        </div>
      </div>

      <div v-if="isLoading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
         <div v-for="n in 8" :key="n" class="bg-gray-100 dark:bg-gray-900 rounded-3xl h-96 animate-pulse"></div>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
        <div v-if="filteredProducts.length === 0" class="col-span-full text-center py-20">
            <h3 class="text-2xl font-bold text-text-main">{{ t('noResults') }}</h3>
            <button @click="searchQuery = ''; selectedCategory = 'all'" class="text-primary mt-2 hover:underline">{{ t('clearFilters') }}</button>
        </div>

        <div 
          v-for="product in filteredProducts" 
          :key="product.id" 
          class="group relative bg-white dark:bg-gray-900/60 backdrop-blur-sm rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-500 overflow-hidden flex flex-col"
        >
          <router-link :to="`/product/${product.id}`" class="relative block overflow-hidden aspect-[4/4] p-6 bg-gray-50 dark:bg-transparent">
             <div class="absolute inset-0 bg-gradient-to-tr from-gray-100 to-transparent dark:from-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <img :src="product.thumbnail" loading="lazy" class="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal transform transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1">
             <span v-if="product.discountPercentage" class="absolute top-4 left-4 bg-black/80 dark:bg-white/90 backdrop-blur text-white dark:text-black text-[10px] font-bold px-2 py-1 rounded">-{{ Math.round(product.discountPercentage) }}%</span>
          </router-link>

          <div class="p-5 flex flex-col flex-1">
            <div class="flex justify-between items-start mb-2">
              <span class="text-[10px] uppercase font-bold text-primary tracking-widest border border-primary/20 px-2 py-0.5 rounded-full">{{ product.category }}</span>
              <div class="flex items-center gap-1 text-xs text-yellow-500 font-bold">★ {{ product.rating }}</div>
            </div>
            <h3 class="text-lg font-bold text-text-main leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-2">
              <router-link :to="`/product/${product.id}`">{{ product.title }}</router-link>
            </h3>
            <div class="mt-auto pt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-800">
               <div class="flex flex-col">
                  <span class="text-xs text-gray-400 line-through" v-if="product.discountPercentage">{{ store.formatPrice(product.price * 1.15) }}</span>
                  <span class="text-xl font-black text-text-main font-mono">{{ store.formatPrice(product.price) }}</span>
               </div>
               <button @click.prevent="store.addToCart(product)" class="w-10 h-10 rounded-full bg-text-main text-bg-main dark:bg-white dark:text-black flex items-center justify-center hover:scale-110 hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all shadow-lg active:scale-95">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" /></svg>
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
.animate-fade-in-up { animation: fadeInUp 0.5s ease-out forwards; opacity: 0; transform: translateY(10px); }
@keyframes fadeInUp { to { opacity: 1; transform: translateY(0); } }
</style>