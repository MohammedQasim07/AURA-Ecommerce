import { createI18n } from 'vue-i18n';

const messages = {
  en: {
    // Navbar
    searchPlaceholder: 'Search for iPhone, Nike, Rolex...',
    
    // Home / Hero Section
    discover: 'Discover',
    luxury: 'Luxury',
    heroSubtitle: 'Everything you need, curated for you.',
    redefine: 'Redefine',
    style: 'Style',
    heroDesc: 'Discover a curated collection of premium electronics, fashion, and lifestyle essentials designed for the modern era.',
    moreCategories: 'more',
    
    // Filters & Search
    all: 'All',
    noResults: 'No results found',
    clearFilters: 'Clear Filters',
    
    // Product Card
    new: 'New',
    off: 'OFF',
    reviews: 'reviews',
    inStock: 'in stock',
    
    // Product Details
    backToCollection: 'Back to Collection',
    totalPrice: 'Total Price',
    addToCart: 'Add to Cart',
    shippingNote: 'Free shipping worldwide • 30-day return policy',
    
    // Cart Drawer
    shoppingCart: 'Shopping Cart',
    items: 'items',
    emptyCart: 'Your cart is empty',
    startShopping: 'Start Shopping',
    subtotal: 'Subtotal',
    total: 'Total',
    checkoutSecurely: 'Checkout Securely',
    
    // --- New Additions (Checkout & Notifications) ---
    
    // Notifications keys
    addedToCartMsg: 'Product added to cart successfully',
    addedToWishlistMsg: 'Product added to wishlist',
    removedFromWishlistMsg: 'Removed from wishlist',
    
    // Checkout Page - New Design
    checkoutTitle: 'Secure Checkout',
    contactInfo: 'Contact Information',
    shippingAddress: 'Shipping Address',
    paymentMethod: 'Payment Method',
    
    fullName: 'Full Name',
    phone: 'Phone Number',
    governorate: 'Governorate',
    city: 'City / Area',
    addressDetails: 'Street / Building Details',
    notes: 'Order Notes (Optional)',
    
    creditCard: 'Credit Card',
    cashOnDelivery: 'Cash on Delivery',
    cardNumber: 'Card Number',
    expiryDate: 'Expiry Date',
    cvv: 'CVV',
    
    orderSummary: 'Order Summary',
    shipping: 'Shipping',
    free: 'Free',
    placeOrder: 'Place Order',
    processing: 'Processing...',
    
    orderPlacedTitle: 'Order Confirmed!',
    orderPlacedDesc: 'Thank you for choosing AURA. Your order is on its way.',
    backHome: 'Return to Home',
    goBack: 'Go back shopping'
  },
  
  ar: {
    // Navbar
    searchPlaceholder: 'ابحث عن آيفون، نايك، رولكس...',
    
    // Home / Hero Section
    discover: 'اكتشف',
    luxury: 'الفخامة',
    heroSubtitle: 'كل ما تحتاجه، تم اختياره بعناية لأجلك.',
    redefine: 'أعد تعريف',
    style: 'أناقتك',
    heroDesc: 'اكتشف مجموعة مختارة من الإلكترونيات الفاخرة، الأزياء، ومستلزمات الحياة العصرية المصممة لهذا العصر.',
    moreCategories: 'المزيد',
    
    // Filters & Search
    all: 'الكل',
    noResults: 'لا توجد نتائج',
    clearFilters: 'مسح التصفية',
    
    // Product Card
    new: 'جديد',
    off: 'خصم',
    reviews: 'تقييمات',
    inStock: 'متوفر',
    
    // Product Details
    backToCollection: 'العودة للمجموعة',
    totalPrice: 'السعر الإجمالي',
    addToCart: 'أضف للسلة',
    shippingNote: 'شحن مجاني لكل العالم • سياسة إرجاع خلال 30 يوم',
    
    // Cart Drawer
    shoppingCart: 'سلة التسوق',
    items: 'عناصر',
    emptyCart: 'سلتك فارغة حالياً',
    startShopping: 'ابدأ التسوق',
    subtotal: 'المجموع الفرعي',
    total: 'الإجمالي',
    checkoutSecurely: 'دفع آمن',
    
    // --- الإضافات الجديدة (الدفع والإشعارات) ---
    
    // Notifications keys
    addedToCartMsg: 'تمت إضافة المنتج للسلة بنجاح',
    addedToWishlistMsg: 'تمت الإضافة للمفضلة',
    removedFromWishlistMsg: 'تم الحذف من المفضلة',
    
    // Checkout Page - New Design
    checkoutTitle: 'دفع آمن',
    contactInfo: 'معلومات الاتصال',
    shippingAddress: 'عنوان الشحن',
    paymentMethod: 'طريقة الدفع',
    
    fullName: 'الاسم الكامل',
    phone: 'رقم الهاتف',
    governorate: 'المحافظة',
    city: 'المدينة / المنطقة',
    addressDetails: 'الشارع / تفاصيل المبنى',
    notes: 'ملاحظات الطلب (اختياري)',
    
    creditCard: 'بطاقة ائتمان',
    cashOnDelivery: 'الدفع عند الاستلام',
    cardNumber: 'رقم البطاقة',
    expiryDate: 'تاريخ الانتهاء',
    cvv: 'رمز الأمان',
    
    orderSummary: 'ملخص الطلب',
    shipping: 'الشحن',
    free: 'مجاني',
    placeOrder: 'إتمام الطلب',
    processing: 'جاري المعالجة...',
    
    orderPlacedTitle: 'تم تأكيد الطلب!',
    orderPlacedDesc: 'شكراً لاختيارك AURA. طلبك قيد التجهيز.',
    backHome: 'العودة للرئيسية',
    goBack: 'العودة للتسوق'
  }
};

const i18n = createI18n({
  legacy: false,
  locale: 'ar', // اللغة الافتراضية
  fallbackLocale: 'en',
  messages
});

export default i18n;