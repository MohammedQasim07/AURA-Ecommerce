import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';

export const useMarketStore = defineStore('market', () => {
  const exchangeRate = ref(1500);
  const currency = ref('USD');
  const isCartOpen = ref(false);
  
  const cart = ref(JSON.parse(localStorage.getItem('cart')) || []);
  const wishlist = ref(JSON.parse(localStorage.getItem('wishlist')) || []);
  
  // نظام الإشعارات
  const notification = ref({ show: false, messageKey: '' }); // غيرنا الاسم لـ messageKey

  const showNotification = (key) => {
    notification.value = { show: true, messageKey: key }; // نرسل المفتاح
    setTimeout(() => notification.value.show = false, 3000);
  };

  const addToCart = (product) => {
    cart.value.push(product);
    showNotification('addedToCartMsg'); // نرسل المفتاح وليس النص
    isCartOpen.value = true;
  };

  const toggleWishlist = (product) => {
    const index = wishlist.value.findIndex(p => p.id === product.id);
    if (index === -1) {
      wishlist.value.push(product);
      showNotification('addedToWishlistMsg');
    } else {
      wishlist.value.splice(index, 1);
      showNotification('removedFromWishlistMsg');
    }
  };

  // ... (بقية دوال السلة، الحذف، التحويل، المجموع كما هي سابقاً)
  const removeFromCart = (index) => cart.value.splice(index, 1);
  const toggleCart = () => isCartOpen.value = !isCartOpen.value;
  const isInWishlist = (p) => wishlist.value.some(item => item.id === p.id);
  
  const formatPrice = (priceInUSD) => {
     const locale = 'en-US'; 
     if (currency.value === 'IQD') {
       return new Intl.NumberFormat(locale, { style: 'currency', currency: 'IQD', maximumFractionDigits: 0 }).format(priceInUSD * exchangeRate.value);
     }
     return new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD' }).format(priceInUSD);
  };

  const cartTotal = computed(() => formatPrice(cart.value.reduce((sum, item) => sum + item.price, 0)));

  watch(cart, (v) => localStorage.setItem('cart', JSON.stringify(v)), { deep: true });
  watch(wishlist, (v) => localStorage.setItem('wishlist', JSON.stringify(v)), { deep: true });

  return { 
    exchangeRate, currency, cart, wishlist, isCartOpen, notification,
    addToCart, removeFromCart, toggleCart, formatPrice, cartTotal, toggleWishlist, isInWishlist 
  };
});