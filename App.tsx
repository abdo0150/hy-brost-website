
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  X, 
  Sun, 
  Moon, 
  Plus, 
  Minus, 
  Settings, 
  MapPin, 
  Phone, 
  MessageCircle,
  ChevronRight,
  Globe,
  Lock,
  Trash2,
  Camera,
  CheckCircle2
} from 'lucide-react';
import { MenuItem, Category, CartItem } from './types';
import { CATEGORIES, INITIAL_MENU, TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'ar'>(() => (localStorage.getItem('lang') as 'en' | 'ar') || 'ar');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [menu, setMenu] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('hy_brost_menu');
    return saved ? JSON.parse(saved) : INITIAL_MENU;
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [showAdminAuth, setShowAdminAuth] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>(CATEGORIES[0]);
  const [longPressedItem, setLongPressedItem] = useState<MenuItem | null>(null);

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    localStorage.setItem('hy_brost_menu', JSON.stringify(menu));
  }, [menu]);

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  const addToCart = useCallback((item: MenuItem, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { ...item, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === id) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  }, []);

  const totalPrice = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0), [cart]);

  const handleAdminAuth = () => {
    if (adminPass === '0150') {
      setIsAdminMode(true);
      setShowAdminAuth(false);
      setAdminPass('');
    } else {
      alert(lang === 'ar' ? 'كلمة المرور غير صحيحة' : 'Incorrect Password');
      setAdminPass('');
    }
  };

  const submitOrder = () => {
    const orderDetails = cart.map(item => `${item.name[lang]} x${item.quantity} (${item.price * item.quantity} EGP)`).join('\n');
    const text = encodeURIComponent(`${lang === 'ar' ? 'طلب جديد من HY BROST' : 'New Order from HY BROST'}:\n\n${orderDetails}\n\n${t.total}: ${totalPrice} EGP\n\n${t.address}`);
    window.open(`https://wa.me/201503995488?text=${text}`, '_blank');
  };

  return (
    <div className={`min-h-screen transition-all duration-700 overflow-x-hidden ${isRtl ? 'rtl' : 'ltr'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Immersive Responsive Background */}
      <div className="fixed inset-0 -z-10 bg-slate-50 dark:bg-zinc-950 transition-colors duration-700 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], x: [0, 50, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-orange-500/10 dark:bg-orange-500/5 blur-[100px] rounded-full" 
          />
          <motion.div 
            animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0], x: [0, -50, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-red-600/10 dark:bg-red-600/5 blur-[100px] rounded-full" 
          />
        </div>
      </div>

      {/* Persistent Header */}
      <header className="fixed top-0 left-0 right-0 h-20 glass z-[60] flex items-center justify-between px-4 sm:px-8 lg:px-12 border-b border-black/5 dark:border-white/5">
        <div className="flex items-center gap-4 lg:gap-8">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-xl sm:text-2xl font-black tracking-tighter bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent cursor-pointer select-none"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            HY BROST
          </motion.h1>
          <button 
            onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-2 p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-all text-[10px] font-black uppercase tracking-widest"
          >
            <Globe size={14} className="text-orange-500" />
            <span className="hidden sm:inline">{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 lg:gap-4">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-all text-slate-500 dark:text-slate-400">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {!isAdminMode ? (
            <button onClick={() => setShowAdminAuth(true)} className="p-2.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-all opacity-20 hover:opacity-100 text-slate-500 dark:text-slate-400">
              <Lock size={20} />
            </button>
          ) : (
            <button onClick={() => setIsAdminMode(false)} className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-red-500/20 active:scale-95 transition-all">
              {lang === 'ar' ? 'خروج' : 'Exit'}
            </button>
          )}

          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 bg-slate-900 dark:bg-white text-white dark:text-black rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all"
          >
            <ShoppingBag size={20} />
            <AnimatePresence>
              {cart.length > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white dark:border-zinc-900"
                >
                  {cart.length}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      <div className="flex pt-20 h-screen overflow-hidden">
        
        {/* Adaptive Sidebar: Fixed for Desktop/Laptop, Strip for Mobile/Tablet */}
        <aside className="hidden lg:flex flex-col w-72 xl:w-80 h-full border-r border-black/5 dark:border-white/5 glass p-8 xl:p-10 overflow-y-auto">
          <div className="mb-10">
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 px-4">
              {t.menu}
            </h2>
            <nav className="space-y-1">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    document.getElementById(cat)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full text-start px-6 py-4 rounded-2xl transition-all duration-500 flex items-center justify-between group ${
                    selectedCategory === cat 
                      ? 'bg-orange-500 text-white shadow-xl shadow-orange-500/30 translate-x-2' 
                      : 'hover:bg-black/5 dark:hover:bg-white/5 text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span className="font-bold text-sm">{cat}</span>
                  <ChevronRight size={16} className={`transition-all duration-500 ${selectedCategory === cat ? 'translate-x-1 opacity-100' : 'opacity-0 translate-x-0'}`} />
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto space-y-6 pt-10 border-t border-black/5 dark:border-white/10">
            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-orange-500/10 rounded-2xl group-hover:bg-orange-500 transition-colors">
                <Phone size={16} className="text-orange-500 group-hover:text-white" />
              </div>
              <span className="text-sm font-black whitespace-nowrap">01503995488</span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-red-500/10 rounded-2xl group-hover:bg-red-500 transition-colors">
                <MapPin size={16} className="text-red-500 group-hover:text-white" />
              </div>
              <span className="text-xs font-bold leading-tight line-clamp-2">{t.address}</span>
            </div>
            <a 
              href="https://wa.me/201503995488" 
              target="_blank" 
              className="flex items-center gap-3 p-5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-[2rem] font-black text-xs hover:bg-green-500 hover:text-white transition-all text-center justify-center uppercase tracking-widest"
            >
              <MessageCircle size={18} />
              {t.whatsapp}
            </a>
          </div>
        </aside>

        {/* Mobile/Tablet Category Strip */}
        <div className="lg:hidden fixed top-20 left-0 right-0 h-16 glass z-40 overflow-x-auto flex items-center gap-3 px-6 whitespace-nowrap scrollbar-hide border-b border-black/5 dark:border-white/5">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                document.getElementById(cat)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                selectedCategory === cat ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-black/5 dark:bg-white/5 text-slate-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Feed Area */}
        <main className="flex-1 overflow-y-auto pt-16 lg:pt-0 pb-32 lg:pb-12 px-4 sm:px-8 xl:px-20 scroll-smooth">
          <div className="max-w-7xl mx-auto py-12">
            {CATEGORIES.map((cat, catIdx) => (
              <section key={cat} id={cat} className="mb-20 scroll-mt-40 lg:scroll-mt-12">
                <div className="flex items-end justify-between mb-10 border-b border-black/5 dark:border-white/10 pb-6">
                  <div>
                    <span className="text-orange-500 font-black text-[10px] uppercase tracking-[0.4em] mb-2 block">{catIdx + 1} Selection</span>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tighter">{cat}</h3>
                  </div>
                  {isAdminMode && (
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setMenu(prev => [{
                        id: Math.random().toString(36).substr(2, 9),
                        category: cat,
                        name: { en: 'Signature Dish', ar: 'وجبة فاخرة' },
                        description: { en: 'Authentic gourmet preparation', ar: 'تحضير فاخر بمذاق أصيل' },
                        price: 95,
                        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop',
                        ingredients: { en: [], ar: [] }
                      }, ...prev])}
                      className="flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-black px-5 py-2.5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl transition-all"
                    >
                      <Plus size={14} /> {t.add}
                    </motion.button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
                  {menu.filter(item => item.category === cat).map(item => (
                    <MenuCard 
                      key={item.id}
                      item={item}
                      onLongPress={setLongPressedItem}
                      onAddToCart={addToCart}
                      isAdmin={isAdminMode}
                      onDelete={(id) => setMenu(prev => prev.filter(i => i.id !== id))}
                      onEdit={(newItem) => setMenu(prev => prev.map(i => i.id === newItem.id ? newItem : i))}
                      lang={lang}
                      t={t}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </main>
      </div>

      {/* Admin Password Modal - Masked Input */}
      <AnimatePresence>
        {showAdminAuth && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-[60px] p-4 sm:p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              className="glass max-w-sm w-full p-8 sm:p-12 rounded-[3rem] border border-white/10 text-center shadow-[0_40px_100px_rgba(0,0,0,0.4)]"
            >
              <div className="w-16 h-16 bg-orange-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-orange-500/20">
                <Lock className="text-white" size={28} />
              </div>
              <h2 className="text-2xl font-black mb-2 tracking-tight">Staff Entrance</h2>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-10">Enter Passkey</p>
              
              <div className="relative mb-8">
                <input 
                  type="password" 
                  value={adminPass}
                  onChange={e => setAdminPass(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAdminAuth()}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 ring-orange-500 outline-none font-black text-2xl text-center tracking-[0.4em] transition-all"
                  placeholder="••••"
                  autoFocus
                />
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleAdminAuth} 
                  className="w-full bg-white text-black py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-orange-500 hover:text-white transition-all active:scale-95"
                >
                  Confirm PIN
                </button>
                <button 
                  onClick={() => { setShowAdminAuth(false); setAdminPass(''); }} 
                  className="w-full text-slate-400 font-bold text-[10px] uppercase tracking-widest py-2"
                >
                  Go Back
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Long Press Small Square Detail Preview */}
      <AnimatePresence>
        {longPressedItem && (
          <LongPressPreview 
            item={longPressedItem} 
            onClose={() => setLongPressedItem(null)} 
            lang={lang} 
            t={t}
            onAddToCart={(qty) => {
              addToCart(longPressedItem, qty);
              setLongPressedItem(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer 
            cart={cart}
            onClose={() => setIsCartOpen(false)}
            onUpdate={updateQuantity}
            onRemove={removeFromCart}
            total={totalPrice}
            lang={lang}
            t={t}
            onSubmit={submitOrder}
          />
        )}
      </AnimatePresence>

      {/* Mobile Sticky Order Status */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="lg:hidden fixed bottom-6 left-4 right-4 z-[50]"
      >
        <button 
          onClick={() => setIsCartOpen(true)}
          className="w-full glass bg-slate-900/90 dark:bg-white/90 text-white dark:text-black py-5 rounded-3xl flex items-center justify-between px-8 shadow-2xl border border-white/20 active:scale-95 transition-all"
        >
          <div className="flex items-center gap-3">
             <div className="bg-orange-500 p-2 rounded-xl">
               <ShoppingBag size={18} className="text-white" />
             </div>
             <span className="font-black text-xs uppercase tracking-widest">{t.cart}</span>
          </div>
          <span className="font-black text-orange-500 text-sm">{totalPrice} EGP</span>
        </button>
      </motion.div>
    </div>
  );
};

// --- Menu Item Component ---
const MenuCard: React.FC<any> = ({ item, onLongPress, onAddToCart, isAdmin, onDelete, onEdit, lang, t }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedItem, setEditedItem] = useState(item);
  const timerRef = useRef<any>(null);

  const startPress = () => {
    timerRef.current = setTimeout(() => onLongPress(item), 450);
  };
  const endPress = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  if (isEditing) {
    return (
      <div className="glass p-8 rounded-[3rem] border-2 border-orange-500 space-y-4 animate-in fade-in zoom-in duration-300">
        <div className="relative rounded-2xl overflow-hidden cursor-pointer h-32" onClick={() => {
          const url = prompt('Enter image URL:', editedItem.image);
          if (url) setEditedItem({...editedItem, image: url});
        }}>
          <img src={editedItem.image} className="w-full h-full object-cover opacity-50" />
          <Camera className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" size={24} />
        </div>
        <input 
          value={editedItem.name[lang]} 
          onChange={e => setEditedItem({...editedItem, name: {...editedItem.name, [lang]: e.target.value}})}
          className="w-full bg-black/5 dark:bg-white/5 p-3 rounded-xl text-xs border border-black/10 dark:border-white/10 font-black uppercase tracking-widest"
          placeholder="Name"
        />
        <textarea 
          value={editedItem.description[lang]} 
          onChange={e => setEditedItem({...editedItem, description: {...editedItem.description, [lang]: e.target.value}})}
          className="w-full bg-black/5 dark:bg-white/5 p-3 rounded-xl text-xs border border-black/10 dark:border-white/10 h-20 resize-none leading-relaxed"
          placeholder="Description"
        />
        <div className="flex gap-2">
          <input 
            type="number"
            value={editedItem.price} 
            onChange={e => setEditedItem({...editedItem, price: Number(e.target.value)})}
            className="flex-1 bg-black/5 dark:bg-white/5 p-3 rounded-xl text-sm border border-black/10 dark:border-white/10 font-black text-orange-500"
            placeholder="Price"
          />
          <button onClick={() => {onEdit(editedItem); setIsEditing(false);}} className="bg-orange-500 text-white px-6 rounded-xl font-black text-[10px] uppercase tracking-widest">Save</button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseDown={startPress}
      onMouseUp={endPress}
      onTouchStart={startPress}
      onTouchEnd={endPress}
      className="group relative glass rounded-[3.5rem] overflow-hidden flex flex-col transition-all duration-700 hover:shadow-[0_40px_80px_rgba(0,0,0,0.1)] border border-transparent hover:border-orange-500/20"
    >
      <div className="relative h-64 sm:h-72 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name[lang]} 
          className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-8 pointer-events-none">
          <div className="bg-white/10 backdrop-blur-xl px-6 py-2 rounded-full border border-white/20">
            <span className="text-white text-[9px] font-black uppercase tracking-[0.3em]">{t.longPressHint}</span>
          </div>
        </div>
        <div className="absolute top-6 left-6">
          <span className="bg-orange-500 text-white px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
            {item.price} EGP
          </span>
        </div>
      </div>
      
      <div className="p-8 sm:p-10 flex-1 flex flex-col">
        <h4 className="text-xl sm:text-2xl font-black tracking-tighter mb-3">{item.name[lang]}</h4>
        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mb-10 leading-relaxed line-clamp-2">
          {item.description[lang]}
        </p>

        <div className="mt-auto flex items-center gap-3">
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.stopPropagation(); onAddToCart(item); }}
            className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-black py-4 sm:py-5 rounded-[2rem] text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:bg-orange-500 dark:hover:bg-orange-500 dark:hover:text-white shadow-xl"
          >
            {t.addToCart}
          </motion.button>
          
          {isAdmin && (
            <div className="flex gap-2">
              <button onClick={(e) => { e.stopPropagation(); setIsEditing(true); }} className="p-4 bg-blue-500/10 text-blue-500 rounded-2xl hover:bg-blue-500 hover:text-white transition-all"><Settings size={16} /></button>
              <button onClick={(e) => { e.stopPropagation(); onDelete(item.id); }} className="p-4 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all"><Trash2 size={16} /></button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// --- Specialized Small Square Detail Preview (for Long Press) ---
const LongPressPreview: React.FC<any> = ({ item, onClose, lang, t, onAddToCart }) => {
  const [qty, setQty] = useState(1);
  const isRtl = lang === 'ar';

  // "الإصدار يعود إلى طبيعته" - This is handled by onClose triggered on TouchEnd or MouseUp from parent logic
  // but we provide a square box for easier exit as well.
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-black/70 backdrop-blur-[60px]"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        className="glass w-full max-w-[420px] aspect-square flex flex-col rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/10 relative"
        onClick={e => e.stopPropagation()}
      >
        <div className="h-1/2 relative">
          <img src={item.image} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <button onClick={onClose} className="absolute top-6 right-6 p-3 bg-white/10 text-white rounded-full backdrop-blur-3xl border border-white/20">
            <X size={20} />
          </button>
          <div className="absolute bottom-6 left-6 right-6">
             <span className="text-orange-500 font-black text-[9px] uppercase tracking-[0.3em] mb-1 block">{item.category}</span>
             <h2 className="text-2xl sm:text-3xl font-black tracking-tighter text-white line-clamp-1">{item.name[lang]}</h2>
          </div>
        </div>
        
        <div className="flex-1 p-8 sm:p-10 flex flex-col justify-between text-center">
          <div>
            <p className="text-orange-500 text-2xl font-black mb-3">{item.price} EGP</p>
            <p className="text-slate-500 dark:text-slate-400 text-[10px] sm:text-xs font-medium leading-relaxed italic line-clamp-3">
              "{item.description[lang]}"
            </p>
          </div>

          <div className="flex items-center justify-center gap-6 mb-4">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 glass rounded-2xl hover:bg-orange-500 transition-all"><Minus size={18} /></button>
            <span className="text-2xl font-black w-10">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="p-3 glass rounded-2xl hover:bg-orange-500 transition-all"><Plus size={18} /></button>
          </div>

          <button 
            onClick={() => onAddToCart(qty)}
            className="w-full bg-orange-500 text-white py-4.5 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-orange-500/30 active:scale-95 transition-all"
          >
            {t.addToCart} ({item.price * qty} EGP)
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CartDrawer: React.FC<any> = ({ cart, onClose, onUpdate, onRemove, total, lang, t, onSubmit }) => {
  const isRtl = lang === 'ar';
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[180] bg-black/70 backdrop-blur-2xl flex justify-end"
      onClick={onClose}
    >
      <motion.div 
        initial={{ x: isRtl ? -600 : 600 }}
        animate={{ x: 0 }}
        exit={{ x: isRtl ? -600 : 600 }}
        transition={{ type: "spring", damping: 30, stiffness: 250 }}
        className="glass w-full max-w-lg h-full flex flex-col border-l border-white/5 shadow-[-40px_0_100px_rgba(0,0,0,0.4)]"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-8 sm:p-10 flex items-center justify-between border-b border-black/5 dark:border-white/10">
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 bg-orange-500 rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-orange-500/30">
              <ShoppingBag className="text-white" size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">{t.cart}</h2>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{cart.length} Items</p>
            </div>
          </div>
          <button onClick={onClose} className="p-4 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-all text-slate-400"><X size={32} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 sm:p-10 space-y-8">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="opacity-10 mb-8">
                <ShoppingBag size={140} strokeWidth={0.5} />
              </div>
              <h3 className="text-xl font-black text-slate-300 uppercase tracking-widest">{t.emptyCart}</h3>
            </div>
          ) : (
            cart.map((item: any) => (
              <motion.div 
                layout
                key={item.id} 
                className="flex gap-6 glass p-6 rounded-[2.5rem] border border-black/5 dark:border-white/5 relative"
              >
                <div className="w-24 h-24 rounded-[1.5rem] overflow-hidden shrink-0 shadow-2xl">
                  <img src={item.image} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-black text-base tracking-tight">{item.name[lang]}</h4>
                    <button onClick={() => onRemove(item.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <p className="text-orange-500 font-black text-sm mb-4">{item.price} EGP</p>
                  <div className="flex items-center gap-4 bg-black/5 dark:bg-white/5 w-fit px-4 py-2 rounded-xl border border-black/5 dark:border-white/5">
                    <button onClick={() => onUpdate(item.id, -1)} className="hover:text-orange-500 transition-colors"><Minus size={14} /></button>
                    <span className="text-xs font-black min-w-[1.5rem] text-center">{item.quantity}</span>
                    <button onClick={() => onUpdate(item.id, 1)} className="hover:text-orange-500 transition-colors"><Plus size={14} /></button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-10 glass border-t border-black/5 dark:border-white/10 space-y-10">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-black uppercase tracking-[0.3em] text-[10px]">{t.total}</span>
              <span className="text-4xl font-black text-orange-500 tracking-tighter">{total} <span className="text-xs font-bold opacity-30">EGP</span></span>
            </div>
            <button onClick={onSubmit} className="w-full bg-slate-900 dark:bg-white text-white dark:text-black py-7 rounded-[2rem] font-black text-lg uppercase tracking-[0.2em] flex items-center justify-center gap-4 shadow-[0_30px_60px_rgba(0,0,0,0.3)] hover:bg-orange-500 dark:hover:bg-orange-500 dark:hover:text-white transition-all active:scale-95">
              {t.orderNow}
              <MessageCircle size={24} className={isRtl ? 'rotate-180' : ''} />
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default App;
