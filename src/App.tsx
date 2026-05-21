import React, { useState } from 'react';
import { 
  INITIAL_CATEGORIES, 
  INITIAL_PRODUCTS, 
  INITIAL_BUNDLES, 
  INITIAL_VIP_PLANS, 
  INITIAL_ORDERS, 
  INITIAL_FLASH_SALES, 
  INITIAL_REVIEWS 
} from './data';
import { Product, Category, ProductBundle, FlashSale, CartItem, Order, ProductReview } from './types';
import FrontendStore from './components/FrontendStore';
import UserDashboard from './components/UserDashboard';
import AdminPanel from './components/AdminPanel';
import { Sparkles, Sliders, ShoppingCart, User as UserIcon } from 'lucide-react';

export default function App() {
  // Brand color selection state representing Neon Pastel light themes
  const [themeColor, setThemeColor] = useState<'iceblue' | 'mint' | 'lavender' | 'sakura' | 'peach' | 'lime'>('iceblue');

  // Theme palettes mappings translating any tailwind classes dynamically in CSS variables
  const getThemeVariables = (color: string) => {
    const palettes: Record<string, Record<string, string>> = {
      iceblue: {
        '--color-rose-50': '#f0f9ff',   // Soft Glacier Ice Blue Light Aura
        '--color-rose-100': '#e0f2fe',  // Pastel light sky ice blue
        '--color-rose-200': '#bae6fd',  // Highlighted neon cloud blue
        '--color-rose-500': '#38bdf8',  // Cyber neon pastel sky blue
        '--color-rose-600': '#0284c7',  // Interactive brand blue
        '--color-rose-700': '#0369a1',  // Safe contrast readable neon-cyan text
        '--color-rose-900': '#0c4a6e',  // Dark accent matching ice theme
        '--color-rose-950': '#082f49',  // Deep contrast midnight cyan elements
      },
      mint: {
        '--color-rose-50': '#f0fdfa',   // Soft Pastel mint water background
        '--color-rose-100': '#ccfbf1',  // Milky pastel teal highlight
        '--color-rose-200': '#99f6e4',  // Light neon mint glow border
        '--color-rose-500': '#2dd4bf',  // Luminous pastel mint-cyan
        '--color-rose-600': '#0d9488',  // Rich pastel teal main
        '--color-rose-700': '#0f766e',  // Safe mint teal text
        '--color-rose-900': '#115e59',  // Forest teal highlight
        '--color-rose-950': '#134e4a',  // Dark jade base
      },
      lavender: {
        '--color-rose-50': '#faf5ff',   // Dreamy light orchid lavender base
        '--color-rose-100': '#f3e8ff',  // Soft silk blossom light purple
        '--color-rose-200': '#e9d5ff',  // Neon-pastel lavender highlight
        '--color-rose-500': '#c084fc',  // Luminous pastel violet
        '--color-rose-600': '#9333ea',  // Dreamy deep neon lavender purple
        '--color-rose-700': '#7e22ce',  // High contrast readable orchid text
        '--color-rose-900': '#581c87',  // Velvet dark purple accent
        '--color-rose-950': '#3b0764',  // Deep night lavender amethyst
      },
      sakura: {
        '--color-rose-50': '#fff1f2',   // Soft sweet light Sakura pink base
        '--color-rose-100': '#ffe4e6',  // Warm blossom neon-pastel pink
        '--color-rose-200': '#fecdd3',  // Highlighted baby blossom velvet
        '--color-rose-500': '#f472b6',  // Luminous pastel cotton candy
        '--color-rose-600': '#db2777',  // Vivid neon pastel petal pink
        '--color-rose-700': '#be185d',  // High contrast blossom pink text
        '--color-rose-900': '#831843',  // Dark burgundy velvet
        '--color-rose-950': '#500724',  // Deep coral blossom
      },
      peach: {
        '--color-rose-50': '#fff7ed',   // Soft sweet light neon sunset peach
        '--color-rose-100': '#ffedd5',  // Milky pastel warm orange
        '--color-rose-200': '#fed7aa',  // Creamy neon sunset aura
        '--color-rose-500': '#fb923c',  // Sunset neon pastel orange
        '--color-rose-600': '#ea580c',  // Deep sunset orange link
        '--color-rose-700': '#c2410c',  // High readability ginger orange
        '--color-rose-900': '#7c2d12',  // Earth peach warm brown
        '--color-rose-950': '#451a03',  // Midnight peach charcoal
      },
      lime: {
        '--color-rose-50': '#fcfdf2',   // Acid sweet citrus aura air base
        '--color-rose-100': '#f7fee7',  // Fresh bright lime water highlight
        '--color-rose-200': '#ecfccb',  // Soft pastel neon key-lime glow
        '--color-rose-500': '#a3e635',  // Luminous pastel neon citrus green
        '--color-rose-600': '#65a30d',  // Lime-lime high highlight green
        '--color-rose-700': '#4d7c0f',  // High readability forest lemon text
        '--color-rose-900': '#365314',  // Deep herbal highlight
        '--color-rose-950': '#1a2e05',  // Dark moss grass background
      }
    };
    return palettes[color] || palettes['iceblue'];
  };

  const dynamicStyles = getThemeVariables(themeColor) as React.CSSProperties;

  // Global reactive states
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [bundles, setBundles] = useState<ProductBundle[]>(INITIAL_BUNDLES);
  const [flashSales, setFlashSales] = useState<FlashSale[]>(INITIAL_FLASH_SALES);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [reviews, setReviews] = useState<ProductReview[]>(INITIAL_REVIEWS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [promptpayId, setPromptpayId] = useState('0812345678'); // Configured by Admin

  // Session user simulation state
  const [currentUser, setCurrentUser] = useState({
    name: 'ผู้ดูแลระบบ',
    email: 'admin@example.com',
    isVip: true,
    points: 1200
  });

  // active invoice to pay
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  // Layout selection viewport: 'store' or 'admin' or 'user'
  const [currentView, setCurrentView] = useState<'store' | 'admin' | 'user'>('store');

  // Logic: Add item to cart
  const addToCart = (element: Product | ProductBundle, isBundle: boolean) => {
    setCart(prev => {
      // Find item
      const index = prev.findIndex(item => {
        if (isBundle) {
          return item.isBundle && item.bundle?.id === element.id;
        } else {
          return !item.isBundle && item.product?.id === element.id;
        }
      });

      if (index > -1) {
        const copy = [...prev];
        copy[index].quantity += 1;
        return copy;
      }

      return [...prev, {
        product: isBundle ? undefined : (element as Product),
        bundle: isBundle ? (element as ProductBundle) : undefined,
        quantity: 1,
        isBundle
      }];
    });
    const itemName = isBundle ? (element as ProductBundle).name : (element as Product).title;
    alert(`เพิ่ม "${itemName}" ลงในตะกร้าเรียบร้อยแล้วค่ะ!`);
  };

  // Logic: Remove item from cart
  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, idx) => idx !== index));
  };

  const clearCart = () => setCart([]);

  // Logic: subscription VIP toggle
  const setVipStatus = (isVip: boolean) => {
    setCurrentUser(prev => ({ ...prev, isVip }));
  };

  // Logic: Create order checkout invoice
  const createNewOrder = (orderDetails: {
    customerName: string;
    customerEmail: string;
    customerNote: string;
    discountCode: string;
    paymentMethod: 'promptpay';
  }) => {
    const subtotal = cart.reduce((acc, curr) => {
      const price = curr.isBundle ? curr.bundle?.price || 0 : curr.product?.price || 0;
      return acc + (price * curr.quantity);
    }, 0);

    const isDiscount = orderDetails.discountCode.toUpperCase() === 'VIP50' || orderDetails.discountCode.toUpperCase() === 'NEWYEAR';
    const total = isDiscount ? Math.max(0, subtotal - 100) : subtotal;

    const newOrder: Order = {
      id: 'ORD-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + String(orders.length + 1).padStart(4, '0'),
      invoiceId: 'INV-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + String(orders.length + 1).padStart(4, '0'),
      date: new Date().toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' + new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }),
      items: cart.map(item => ({
        name: item.isBundle ? item.bundle?.name || '' : item.product?.title || '',
        price: item.isBundle ? item.bundle?.price || 0 : item.product?.price || 0,
        category: item.isBundle ? 'Bundles' : item.product?.category || '',
        isBundle: item.isBundle
      })),
      subtotal,
      total,
      status: 'pending',
      customerName: orderDetails.customerName,
      customerEmail: orderDetails.customerEmail,
      customerNote: orderDetails.customerNote,
      paymentMethod: orderDetails.paymentMethod,
      qrCodeSetup: !!promptpayId,
      promptpayId: promptpayId
    };

    setOrders(prev => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    return newOrder;
  };

  // Logic: Pay mock order
  const finalizePayment = (orderId: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { ...o, status: 'paid', paidAt: new Date().toLocaleDateString() };
      }
      return o;
    }));
    setActiveOrder(prev => {
      if (prev?.id === orderId) {
        return { ...prev, status: 'paid', paidAt: new Date().toLocaleDateString() };
      }
      return prev;
    });

    // Award bonus points on purchase
    setCurrentUser(prev => ({
      ...prev,
      points: prev.points + 200
    }));
  };

  // Logic: Add review
  const addReview = (productName: string, rating: number, comment: string) => {
    const newRev: ProductReview = {
      id: 'rev-' + Date.now(),
      productName,
      customerName: currentUser.name,
      rating,
      comment,
      status: 'pending', // awaits approval
      date: new Date().toISOString().slice(0, 10)
    };
    setReviews(prev => [newRev, ...prev]);
  };

  return (
    <div className="relative min-h-screen text-slate-800 transition-colors duration-500 ease-in-out" style={dynamicStyles}>
      
      {/* Dynamic Floating Brand Customizer & Permission Switcher */}
      <div className="fixed bottom-6 right-6 z-50 bg-slate-900/95 backdrop-blur-md text-white px-5 py-4 rounded-2xl shadow-2xl border border-slate-800 flex flex-col gap-3 font-sans max-w-sm">
        
        {/* Brand Color Picker Section */}
        <div className="border-b border-slate-800 pb-3 flex flex-col gap-1.5 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-rose-500 font-black uppercase tracking-wider">เลือกสีธีมที่ชอบ (Customize Brand Color):</span>
            <span className="text-[9px] text-slate-400 capitalize bg-slate-800 px-1.5 py-0.5 rounded font-mono font-bold">{themeColor}</span>
          </div>
          <div className="flex gap-2.5 mt-1.5 justify-between">
            <button
              onClick={() => setThemeColor('iceblue')}
              title="Neon Ice Blue (ฟ้าไอซ์บลูนีออน)"
              className={`w-6 h-6 rounded-full border-2 transition-all ${themeColor === 'iceblue' ? 'bg-sky-400 border-white scale-120 shadow-md' : 'bg-sky-400 border-transparent hover:scale-110'}`}
            />
            <button
              onClick={() => setThemeColor('mint')}
              title="Neon Pastel Mint (มิ้นต์เขียวนีออน)"
              className={`w-6 h-6 rounded-full border-2 transition-all ${themeColor === 'mint' ? 'bg-teal-400 border-white scale-120 shadow-md' : 'bg-teal-400 border-transparent hover:scale-110'}`}
            />
            <button
              onClick={() => setThemeColor('lavender')}
              title="Neon Dreamy Lavender (ม่วงเลเวนเดอร์พาสเทล)"
              className={`w-6 h-6 rounded-full border-2 transition-all ${themeColor === 'lavender' ? 'bg-purple-300 border-white scale-120 shadow-md' : 'bg-purple-300 border-transparent hover:scale-110'}`}
            />
            <button
              onClick={() => setThemeColor('sakura')}
              title="Neon Sakura Pink (ชมพูซากุระพาสเทล)"
              className={`w-6 h-6 rounded-full border-2 transition-all ${themeColor === 'sakura' ? 'bg-pink-300 border-white scale-120 shadow-md' : 'bg-pink-300 border-transparent hover:scale-110'}`}
            />
            <button
              onClick={() => setThemeColor('peach')}
              title="Neon Peach Sunset (พีชส้มพาสเทล)"
              className={`w-6 h-6 rounded-full border-2 transition-all ${themeColor === 'peach' ? 'bg-orange-350 bg-amber-400 border-white scale-120 shadow-md' : 'bg-amber-400 border-transparent hover:scale-110'}`}
            />
            <button
              onClick={() => setThemeColor('lime')}
              title="Neon Pastel Lime (มะนาวเลมอนพาสเทล)"
              className={`w-6 h-6 rounded-full border-2 transition-all ${themeColor === 'lime' ? 'bg-lime-400 border-white scale-120 shadow-md' : 'bg-lime-400 border-transparent hover:scale-110'}`}
            />
          </div>
        </div>

        {/* Perspective Swapper */}
        <div className="flex flex-col gap-1.5 text-xs">
          <span className="text-[10px] text-rose-500 font-black uppercase tracking-wider animate-pulse">สลับสิทธิ์การทดสอบ (Test Role Perspective):</span>
          <div className="flex gap-1">
            <button
              onClick={() => setCurrentView('store')}
              className={`px-2.5 py-1.5 rounded-xl transition text-[11px] flex items-center gap-1 font-bold ${currentView === 'store' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:text-white'}`}
            >
              <ShoppingCart className="w-3 h-3" />
              ผู้ซื้อ (Store)
            </button>
            
            <button
              onClick={() => setCurrentView('user')}
              className={`px-2.5 py-1.5 rounded-xl transition text-[11px] flex items-center gap-1 font-bold ${currentView === 'user' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:text-white'}`}
            >
              <UserIcon className="w-3 h-3" />
              หน้าสมาชิก (Portal)
            </button>

            <button
              onClick={() => setCurrentView('admin')}
              className={`px-2.5 py-1.5 rounded-xl transition text-[11px] flex items-center gap-1 font-bold ${currentView === 'admin' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:text-white'}`}
            >
              <Sliders className="w-3 h-3" />
              หลังบ้าน (Admin)
            </button>
          </div>
        </div>
      </div>

      {/* Main Switch Element */}
      {currentView === 'store' && (
        <FrontendStore
          products={products}
          categories={categories}
          bundles={bundles}
          flashSales={flashSales}
          cart={cart}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
          clearCart={clearCart}
          activeOrder={activeOrder}
          createNewOrder={createNewOrder}
          finalizePayment={finalizePayment}
          currentUser={currentUser}
          setVipStatus={setVipStatus}
          setCurrentView={setCurrentView}
          promptpayId={promptpayId}
          addReview={addReview}
        />
      )}

      {currentView === 'user' && (
        <UserDashboard
          currentUser={currentUser}
          orders={orders}
          products={products}
          setVipStatus={setVipStatus}
          setCurrentView={setCurrentView}
        />
      )}

      {currentView === 'admin' && (
        <AdminPanel
          products={products}
          categories={categories}
          bundles={bundles}
          flashSales={flashSales}
          orders={orders}
          reviews={reviews}
          onAddProduct={(p) => setProducts(prev => [p, ...prev])}
          onUpdateProduct={(p) => setProducts(prev => prev.map(item => item.id === p.id ? p : item))}
          onDeleteProduct={(id) => setProducts(prev => prev.filter(item => item.id !== id))}
          onAddCategory={(cat) => setCategories(prev => [...prev, cat])}
          onDeleteCategory={(id) => setCategories(prev => prev.filter(c => c.id !== id))}
          onUpdateOrder={(ord) => {
            setOrders(prev => prev.map(item => item.id === ord.id ? ord : item));
            if (activeOrder && activeOrder.id === ord.id) {
              setActiveOrder(ord);
            }
          }}
          onUpdateFlashSale={(fs) => setFlashSales(prev => prev.map(item => item.id === fs.id ? fs : item))}
          onAddFlashSale={(fs) => setFlashSales(prev => [fs, ...prev])}
          onUpdateReviewStatus={(revId, status) => {
            setReviews(prev => prev.map(r => r.id === revId ? { ...r, status } : r));
            if (status === 'approved') {
              const matchedRev = reviews.find(r => r.id === revId);
              if (matchedRev) {
                alert(`อนุมัติเผยแพร่ความเห็นของผลิตภัณฑ์ "${matchedRev.productName}" เรียบร้อยแล้วค่ะ!`);
              }
            }
          }}
          promptpayId={promptpayId}
          onChangePromptpayId={setPromptpayId}
          setCurrentView={setCurrentView}
        />
      )}
    </div>
  );
}

