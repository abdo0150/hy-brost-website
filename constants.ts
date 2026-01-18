
import { MenuItem, Category, Translation } from './types';

export const CATEGORIES: Category[] = [
  'Seafood',
  'Broasted / Chicken',
  'Burger',
  'Pizza',
  'Grilled / BBQ',
  'Drinks',
  'Add-ons'
];

export const INITIAL_MENU: MenuItem[] = [
  {
    id: '1',
    category: 'Broasted / Chicken',
    name: { en: 'Family Broasted Meal', ar: 'وجبة بروستد عائلية' },
    description: { en: '8 pieces of crispy broasted chicken with fries and garlic dip', ar: '٨ قطع دجاج بروستد مقرمش مع بطاطس وثومية' },
    price: 320,
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=800&auto=format&fit=crop',
    ingredients: { en: ['Chicken', 'Secret Spices', 'Potato', 'Garlic'], ar: ['دجاج', 'خلطة سرية', 'بطاطس', 'ثومية'] }
  },
  {
    id: '2',
    category: 'Burger',
    name: { en: 'HY Special Burger', ar: 'برجر اتش واي المتميز' },
    description: { en: 'Premium beef patty with melted cheese and signature sauce', ar: 'لحم بقري فاخر مع جبنة ذائبة وصلصة خاصة' },
    price: 145,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
    ingredients: { en: ['Beef', 'Cheddar', 'Signature Sauce', 'Onions'], ar: ['لحم بقري', 'شيدر', 'صلصة خاصة', 'بصل'] }
  },
  {
    id: '3',
    category: 'Grilled / BBQ',
    name: { en: 'Shish Tawook Platter', ar: 'طبق شيش طاووق' },
    description: { en: 'Marinated chicken skewers grilled over charcoal', ar: 'أسياخ دجاج متبلة مشوية على الفحم' },
    price: 190,
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=800&auto=format&fit=crop',
    ingredients: { en: ['Chicken Breast', 'Yogurt Marinade', 'Grilled Vegetables'], ar: ['صدور دجاج', 'تتبيلة زبادي', 'خضروات مشوية'] }
  },
  {
    id: '4',
    category: 'Pizza',
    name: { en: 'Chicken Ranch Pizza', ar: 'بيتزا دجاج رانش' },
    description: { en: 'Grilled chicken, ranch sauce, and mozzarella', ar: 'دجاج مشوي، صوص رانش، وموتزاريلا' },
    price: 165,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
    ingredients: { en: ['Dough', 'Ranch Sauce', 'Chicken', 'Peppers'], ar: ['عجينة', 'صوص رانش', 'دجاج', 'فلفل'] }
  },
  {
    id: '5',
    category: 'Seafood',
    name: { en: 'Grilled Sea Bass', ar: 'قاروص مشوي' },
    description: { en: 'Fresh sea bass grilled with lemon and herbs', ar: 'سمك قاروص طازج مشوي بالليمون والأعشاب' },
    price: 350,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop',
    ingredients: { en: ['Sea bass', 'Lemon', 'Herbs'], ar: ['سمك قاروص', 'ليمون', 'أعشاب'] }
  }
];

export const TRANSLATIONS: Record<'en' | 'ar', Translation> = {
  en: {
    menu: 'Delicious Sections',
    cart: 'Your Order Basket',
    checkout: 'Checkout',
    address: 'Giza – Sahel Hamza',
    phone: '01503995488',
    whatsapp: 'Order via WhatsApp',
    addToCart: 'Add to Basket',
    total: 'Grand Total',
    orderNow: 'Submit Order Now',
    emptyCart: 'Your basket is currently empty',
    adminTitle: 'Kitchen Management',
    edit: 'Edit Details',
    delete: 'Remove',
    add: 'New Item',
    save: 'Confirm Changes',
    cancel: 'Discard',
    longPressHint: 'Hold for quick view'
  },
  ar: {
    menu: 'أقسام المنيو',
    cart: 'سلة طلباتك',
    checkout: 'إتمام الطلب',
    address: 'الجيزة - سهل حمزة',
    phone: '01503995488',
    whatsapp: 'اطلب عبر الواتساب',
    addToCart: 'أضف للسلة',
    total: 'الإجمالي الكلي',
    orderNow: 'إرسال الطلب الآن',
    emptyCart: 'سلة الطلبات فارغة حالياً',
    adminTitle: 'بوابة الإدارة',
    edit: 'تعديل',
    delete: 'حذف',
    add: 'إضافة صنف',
    save: 'حفظ التعديلات',
    cancel: 'إلغاء',
    longPressHint: 'اضغط مطولاً للمعاينة'
  }
};
