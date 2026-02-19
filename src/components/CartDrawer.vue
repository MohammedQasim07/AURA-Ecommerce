<script setup>
import { useMarketStore } from '../stores/market';
import { useI18n } from 'vue-i18n';

const store = useMarketStore();
const { t } = useI18n();
</script>

<template>
  <div>
    <Transition enter-active-class="transition-opacity duration-300" enter-from-class="opacity-0" enter-to-class="opacity-100" leave-active-class="transition-opacity duration-300" leave-from-class="opacity-100" leave-to-class="opacity-0">
      <div v-if="store.isCartOpen" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" @click="store.toggleCart"></div>
    </Transition>

    <div 
      class="fixed top-0 bottom-0 z-50 w-full sm:w-[450px] bg-bg-card shadow-2xl transition-transform duration-500 transform flex flex-col border-l border-gray-100 dark:border-gray-800"
      :class="[store.isCartOpen ? 'translate-x-0' : ($i18n.locale === 'ar' ? '-translate-x-full' : 'translate-x-full'), $i18n.locale === 'ar' ? 'left-0' : 'right-0']"
    >
      <div class="p-6 flex justify-between items-center border-b border-gray-100 dark:border-gray-800 bg-bg-main/50">
        <div class="flex items-center gap-3">
          <h2 class="text-2xl font-bold text-text-main">{{ t('shoppingCart') }}</h2>
          <span class="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full border border-primary/20">
            {{ store.cart.length }} {{ t('items') }}
          </span>
        </div>
        <button @click="store.toggleCart" class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-muted hover:text-red-500 transition-colors">✕</button>
      </div>

      <div class="flex-1 overflow-y-auto p-6 space-y-6">
        <div v-if="store.cart.length === 0" class="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-60">
          <div class="w-24 h-24 bg-bg-main rounded-full flex items-center justify-center mb-2 text-4xl">🛒</div>
          <p class="text-text-muted text-lg">{{ t('emptyCart') }}</p>
          <button @click="store.toggleCart" class="text-primary font-bold hover:underline">{{ t('startShopping') }}</button>
        </div>

        <div v-for="(item, index) in store.cart" :key="index" class="flex gap-4 p-4 bg-bg-main rounded-2xl border border-transparent hover:border-primary/30 transition-all duration-300">
          <div class="w-24 h-24 bg-bg-card rounded-xl p-2 flex items-center justify-center shadow-sm overflow-hidden flex-shrink-0">
            <img :src="item.thumbnail" class="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal">
          </div>
          
          <div class="flex-1 flex flex-col justify-between">
            <div>
              <div class="flex justify-between items-start gap-2">
                <h4 class="font-bold text-text-main leading-tight line-clamp-2">{{ item.title }}</h4>
                <button @click="store.removeFromCart(index)" class="text-text-muted hover:text-red-500 transition-colors p-1">🗑️</button>
              </div>
              <p class="text-xs text-text-muted mt-1 uppercase tracking-wider">{{ item.category }}</p>
            </div>
            
            <div class="flex items-center justify-between mt-2">
              <span class="text-lg font-black text-primary font-mono">{{ store.formatPrice(item.price) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div v-if="store.cart.length > 0" class="p-6 bg-bg-main border-t border-gray-100 dark:border-gray-800">
        <div class="flex justify-between items-center mb-2 text-text-muted">
          <span>{{ t('subtotal') }}</span>
          <span class="font-medium text-text-main">{{ store.cartTotal }}</span>
        </div>
        <div class="flex justify-between items-center mb-6 text-xl font-bold text-text-main">
          <span>{{ t('total') }}</span>
          <span class="text-primary">{{ store.cartTotal }}</span>
        </div>
        
        <button @click="store.toggleCart(); $router.push('/checkout')" class="w-full bg-text-main text-bg-main py-4 rounded-xl font-bold text-lg hover:bg-primary hover:text-white transition-all duration-300 shadow-lg active:scale-95 flex items-center justify-center gap-2">
          {{ t('checkoutSecurely') }}
        </button>
      </div>
    </div>
  </div>
</template>