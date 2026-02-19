<script setup>
import { useMarketStore } from '../stores/market';
import { useI18n } from 'vue-i18n';

const store = useMarketStore();
const { t } = useI18n(); // استخدام الترجمة
</script>

<template>
  <Transition
    enter-active-class="transition ease-out duration-300"
    enter-from-class="transform translate-y-full opacity-0 scale-90"
    enter-to-class="transform translate-y-0 opacity-100 scale-100"
    leave-active-class="transition ease-in duration-200"
    leave-from-class="transform translate-y-0 opacity-100 scale-100"
    leave-to-class="transform translate-y-full opacity-0 scale-90"
  >
    <div 
      v-if="store.notification.show"
      class="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-[100] bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border border-gray-200 dark:border-primary/30 text-text-main px-6 py-3 rounded-full shadow-2xl shadow-primary/10 flex items-center gap-3 min-w-[280px]"
    >
      <div class="flex items-center justify-center w-6 h-6 bg-primary text-white rounded-full">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
        </svg>
      </div>
      <span class="font-bold text-sm">{{ t(store.notification.messageKey) }}</span>
    </div>
  </Transition>
</template>