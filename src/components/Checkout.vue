<script setup>
import { ref } from 'vue';
import { useMarketStore } from '../stores/market';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';

const store = useMarketStore();
const router = useRouter();
const { t } = useI18n();

const form = ref({ fullName: '', phone: '', governorate: '', address: '', notes: '', payment: 'cod' });
const isProcessing = ref(false);
const showSuccessModal = ref(false);

const governorates = ['Baghdad', 'Basra', 'Nineveh', 'Erbil', 'Najaf', 'Karbala', 'Kirkuk', 'Anbar', 'Diyala', 'Babylon', 'Wasit', 'Maysan', 'Dhi Qar', 'Muthanna', 'Qadisiyah', 'Saladin', 'Duhok', 'Sulaymaniyah'];

const placeOrder = () => {
  if (store.cart.length === 0) return;
  isProcessing.value = true;
  setTimeout(() => {
    isProcessing.value = false;
    showSuccessModal.value = true;
    setTimeout(() => {
      store.cart = [];
      localStorage.removeItem('cart');
      router.push('/');
    }, 4000);
  }, 2500);
};
</script>

<template>
  <div class="relative min-h-screen pb-20 overflow-hidden">
    
    <div class="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div class="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] opacity-30"></div>
      <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-screen filter blur-[100px] opacity-30"></div>
    </div>

    <div class="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
      
      <h1 class="text-3xl md:text-4xl font-black mb-8 text-text-main flex items-center gap-3">
        <span class="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-green-600 flex items-center justify-center text-white shadow-lg shadow-primary/30 text-xl">
          💳
        </span>
        {{ t('checkoutTitle') }}
      </h1>

      <div v-if="store.cart.length === 0 && !showSuccessModal" class="flex flex-col items-center justify-center py-20 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-100 dark:border-gray-800">
        <div class="text-6xl mb-4 grayscale opacity-50">🛍️</div>
        <p class="text-text-muted mb-6 text-lg">{{ t('emptyCart') }}</p>
        <router-link to="/" class="px-8 py-3 bg-text-main text-bg-main rounded-xl font-bold hover:bg-primary transition shadow-lg">{{ t('startShopping') }}</router-link>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div class="lg:col-span-8 space-y-6">
          
          <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-6 md:p-8 rounded-[2rem] shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800">
             <h2 class="text-xl font-bold mb-6 flex items-center gap-2 text-text-main">
               <span class="text-primary">01.</span> {{ t('shippingAddress') }}
             </h2>
             
             <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div class="group">
                 <label class="block text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">{{ t('fullName') }}</label>
                 <input required v-model="form.fullName" type="text" class="w-full bg-bg-main border border-transparent focus:border-primary rounded-xl px-4 py-3 outline-none transition-all text-text-main placeholder-gray-400 focus:bg-white dark:focus:bg-black focus:shadow-lg focus:shadow-primary/10">
               </div>
               <div class="group">
                 <label class="block text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">{{ t('phone') }}</label>
                 <input required v-model="form.phone" type="tel" class="w-full bg-bg-main border border-transparent focus:border-primary rounded-xl px-4 py-3 outline-none transition-all text-text-main placeholder-gray-400 focus:bg-white dark:focus:bg-black focus:shadow-lg focus:shadow-primary/10">
               </div>
               <div class="group">
                 <label class="block text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">{{ t('governorate') }}</label>
                 <div class="relative">
                    <select required v-model="form.governorate" class="w-full bg-bg-main border border-transparent focus:border-primary rounded-xl px-4 py-3 outline-none transition-all text-text-main appearance-none cursor-pointer">
                      <option value="" disabled selected>Select...</option>
                      <option v-for="gov in governorates" :key="gov" :value="gov">{{ gov }}</option>
                    </select>
                    <div class="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-text-muted">▼</div>
                 </div>
               </div>
               <div class="group">
                 <label class="block text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">{{ t('city') }}</label>
                 <input required v-model="form.address" type="text" class="w-full bg-bg-main border border-transparent focus:border-primary rounded-xl px-4 py-3 outline-none transition-all text-text-main placeholder-gray-400 focus:bg-white dark:focus:bg-black focus:shadow-lg focus:shadow-primary/10">
               </div>
               <div class="md:col-span-2 group">
                 <label class="block text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">{{ t('notes') }}</label>
                 <textarea v-model="form.notes" rows="2" class="w-full bg-bg-main border border-transparent focus:border-primary rounded-xl px-4 py-3 outline-none transition-all text-text-main placeholder-gray-400 focus:bg-white dark:focus:bg-black focus:shadow-lg focus:shadow-primary/10"></textarea>
               </div>
             </div>
          </div>

          <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-6 md:p-8 rounded-[2rem] shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800">
            <h2 class="text-xl font-bold mb-6 flex items-center gap-2 text-text-main">
               <span class="text-primary">02.</span> {{ t('paymentMethod') }}
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label 
                class="cursor-pointer relative p-4 rounded-2xl border-2 transition-all flex items-center gap-4"
                :class="form.payment === 'cod' ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'"
              >
                <input type="radio" v-model="form.payment" value="cod" class="hidden">
                <div class="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xl">💵</div>
                <div>
                  <h3 class="font-bold text-text-main">{{ t('cashOnDelivery') }}</h3>
                  <p class="text-xs text-text-muted">Pay when you receive</p>
                </div>
                <div v-if="form.payment === 'cod'" class="absolute top-4 right-4 w-4 h-4 bg-primary rounded-full shadow-lg shadow-primary/40"></div>
              </label>

              <label 
                class="cursor-pointer relative p-4 rounded-2xl border-2 transition-all flex items-center gap-4 opacity-60 hover:opacity-100"
                :class="form.payment === 'card' ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'"
              >
                <input type="radio" v-model="form.payment" value="card" class="hidden">
                <div class="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl">💳</div>
                <div>
                  <h3 class="font-bold text-text-main">{{ t('creditCard') }}</h3>
                  <p class="text-xs text-text-muted">Visa / Mastercard</p>
                </div>
                <div v-if="form.payment === 'card'" class="absolute top-4 right-4 w-4 h-4 bg-primary rounded-full shadow-lg shadow-primary/40"></div>
              </label>
            </div>
          </div>
        </div>

        <div class="lg:col-span-4">
          <div class="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl p-6 rounded-[2rem] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 sticky top-24">
            <h2 class="text-xl font-bold mb-6 text-text-main">{{ t('orderSummary') }}</h2>
            
            <div class="space-y-4 max-h-[300px] overflow-y-auto pr-2 mb-6 custom-scrollbar">
              <div v-for="(item, index) in store.cart" :key="index" class="flex gap-3 items-center group">
                <div class="w-14 h-14 bg-white rounded-xl p-1 flex items-center justify-center border border-gray-100 dark:border-gray-800">
                   <img :src="item.thumbnail" class="w-full h-full object-contain mix-blend-multiply">
                </div>
                <div class="flex-1">
                  <h4 class="text-sm font-bold text-text-main line-clamp-1 group-hover:text-primary transition">{{ item.title }}</h4>
                  <p class="text-xs text-text-muted font-mono">{{ store.formatPrice(item.price) }}</p>
                </div>
              </div>
            </div>

            <div class="space-y-3 border-t border-gray-100 dark:border-gray-800 pt-6">
               <div class="flex justify-between text-sm text-text-muted">
                 <span>{{ t('subtotal') }}</span>
                 <span class="text-text-main font-bold">{{ store.cartTotal }}</span>
               </div>
               <div class="flex justify-between text-sm text-text-muted">
                 <span>{{ t('shipping') }}</span>
                 <span class="text-primary font-bold">{{ t('free') }}</span>
               </div>
               <div class="flex justify-between text-xl font-black text-text-main pt-2">
                 <span>{{ t('total') }}</span>
                 <span class="text-primary font-mono tracking-tight">{{ store.cartTotal }}</span>
               </div>
            </div>

            <button 
              @click="placeOrder" 
              :disabled="isProcessing" 
              class="w-full mt-8 bg-text-main text-bg-main py-4 rounded-xl font-bold text-lg hover:bg-primary hover:text-white transition-all duration-300 shadow-xl shadow-gray-300/50 dark:shadow-none transform active:scale-95 flex items-center justify-center gap-2"
            >
              <svg v-if="!isProcessing" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd" />
              </svg>
              <span v-if="isProcessing">{{ t('processing') }}</span>
              <span v-else>{{ t('placeOrder') }}</span>
            </button>
            
            <p class="text-[10px] text-center text-text-muted mt-4 opacity-70">
              🔒 Secure SSL Encrypted Transaction
            </p>
          </div>
        </div>
      </div>
    </div>
    
    <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 scale-90" enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-200 ease-in" leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-90">
      <div v-if="showSuccessModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/60 backdrop-blur-md"></div>
        <div class="relative bg-white dark:bg-gray-900 rounded-[2.5rem] p-10 max-w-md w-full text-center shadow-2xl border border-gray-100 dark:border-gray-800">
          <div class="w-24 h-24 bg-gradient-to-tr from-primary to-green-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/30 animate-bounce">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 class="text-3xl font-black mb-3 text-text-main">{{ t('orderPlacedTitle') }}</h2>
          <p class="text-text-muted mb-8 leading-relaxed">{{ t('orderPlacedDesc') }}</p>
          <div class="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div class="h-full bg-primary w-full animate-[width_3s_ease-in-out]"></div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
/* إصلاح الخطأ: استبدال @apply بأكواد CSS قياسية */
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #d1d5db; /* gray-300 */
  border-radius: 9999px;
}
/* لدعم الدارك مود يدوياً */
:global(.dark) .custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #374151; /* gray-700 */
}
</style>