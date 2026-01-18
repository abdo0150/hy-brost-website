
export type Category = 'Seafood' | 'Broasted / Chicken' | 'Burger' | 'Pizza' | 'Grilled / BBQ' | 'Drinks' | 'Add-ons';

export interface MenuItem {
  id: string;
  category: Category;
  name: { en: string; ar: string };
  description: { en: string; ar: string };
  price: number;
  image: string;
  ingredients: { en: string[]; ar: string[] };
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Translation {
  menu: string;
  cart: string;
  checkout: string;
  address: string;
  phone: string;
  whatsapp: string;
  addToCart: string;
  total: string;
  orderNow: string;
  emptyCart: string;
  adminTitle: string;
  edit: string;
  delete: string;
  add: string;
  save: string;
  cancel: string;
  longPressHint: string;
}
