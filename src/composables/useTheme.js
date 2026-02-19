import { ref, watchEffect } from 'vue';

// استرجاع الثيم المحفوظ أو استخدام ثيم النظام
const getInitialTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) return savedTheme;
  
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const theme = ref(getInitialTheme());

const applyTheme = () => {
  const root = document.documentElement;
  const appIcon = document.getElementById('app-icon');
  const metaThemeColor = document.getElementById('theme-color');
  
  // 1. تطبيق الكلاس على HTML
  if (theme.value === 'dark') {
    root.classList.add('dark');
    
    // 2. تغيير الأيقونة للذهبي
    if (appIcon) appIcon.href = '/icon-dark.svg';
    
    // 3. تغيير لون شريط المتصفح للأسود (للموبايل)
    if (metaThemeColor) metaThemeColor.content = '#000000';
    
  } else {
    root.classList.remove('dark');
    
    // 2. تغيير الأيقونة للأخضر
    if (appIcon) appIcon.href = '/icon-light.svg';
    
    // 3. تغيير لون شريط المتصفح للأبيض
    if (metaThemeColor) metaThemeColor.content = '#f8fafc';
  }

  // 4. الحفظ في الذاكرة (لتنفيذ السيناريو رقم 3)
  localStorage.setItem('theme', theme.value);
};

// مراقبة التغييرات وتنفيذها فوراً
watchEffect(applyTheme);

// الاستماع لتغييرات النظام (إذا لم يحدد المستخدم ثيماً يدوياً)
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    theme.value = e.matches ? 'dark' : 'light';
  }
});

export const useTheme = () => {
  return { theme, applyTheme };
};