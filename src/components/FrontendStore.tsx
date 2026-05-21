import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ShoppingCart, 
  Layers, 
  ShieldCheck, 
  Download, 
  Crown, 
  Smartphone, 
  CreditCard, 
  ArrowLeft, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle, 
  Info,
  ExternalLink,
  Zap,
  Tag,
  Clock,
  ChevronRight,
  Sparkles,
  FileText,
  Lock,
  MessageSquare,
  Facebook,
  Instagram,
  User,
  LogOut,
  Sliders,
  FolderDot
} from 'lucide-react';
import { Product, Category, ProductBundle, FlashSale, CartItem, Order, VipPlan } from '../types';

interface FrontendStoreProps {
  products: Product[];
  categories: Category[];
  bundles: ProductBundle[];
  flashSales: FlashSale[];
  cart: CartItem[];
  addToCart: (item: Product | ProductBundle, isBundle: boolean) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  activeOrder: Order | null;
  createNewOrder: (orderDetails: {
    customerName: string;
    customerEmail: string;
    customerNote: string;
    discountCode: string;
    paymentMethod: 'promptpay';
  }) => Order;
  finalizePayment: (orderId: string) => void;
  currentUser: { email: string; name: string; isVip: boolean; points: number };
  setVipStatus: (isVip: boolean) => void;
  setCurrentView: (view: 'store' | 'admin' | 'user') => void;
  promptpayId: string;
  addReview: (productName: string, rating: number, comment: string) => void;
}

// Sub Component: Video loops or falls back to Image
export function ProductMediaPreview({ 
  product, 
  isLarge = false 
}: { 
  product: Product; 
  isLarge?: boolean 
}) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    // If it has video, we can try to pre-play or trigger it when hovered
    if (product.videoUrl && videoRef.current) {
      if (isHovered) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isHovered, product.videoUrl]);

  return (
    <div 
      className={`relative overflow-hidden bg-slate-900 select-none bg-video-container ${
        isLarge ? 'aspect-video rounded-xl w-full' : 'aspect-video rounded-t-xl w-full'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {product.videoUrl ? (
        <div className="w-full h-full relative">
          <video
            ref={videoRef}
            src={product.videoUrl}
            className="w-full h-full object-cover bg-video"
            muted
            loop
            playsInline
            autoPlay
          />
          <div className="absolute top-2.5 right-2.5 bg-rose-600/90 backdrop-blur-xs text-white text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wider shadow-sm z-10 flex items-center gap-1 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            Video Loop
          </div>
        </div>
      ) : (
        <img
          src={product.imageUrl || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"}
          alt={product.title}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
            isHovered ? 'scale-108' : 'scale-100'
          }`}
        />
      )}
      
      {/* VIP Free Badge */}
      {product.vipDownloadFree && (
        <div className="absolute top-2.5 left-2.5 bg-amber-500 text-[10px] text-slate-950 font-extrabold px-2.5 py-0.5 rounded-md shadow-md z-10 flex items-center gap-1 uppercase tracking-tight">
          <Crown className="w-3 h-3 fill-slate-950 stroke-slate-950" />
          VIP ฟรี
        </div>
      ) as React.ReactNode}
    </div>
  );
}

// Interactive custom Add To Cart button with a subtle hover pulse and distinct physical bounce feedback
export function AnimatedAddToCartButton({
  onClick,
  variant = 'primary',
  label = 'หยิบใส่ตะกร้า',
  addedLabel = 'เพิ่มลงตะกร้าแล้ว! ✓',
  icon: IconComponent = ShoppingCart,
  disabled = false
}: {
  onClick: () => void;
  variant?: 'flash' | 'primary' | 'secondary' | 'bundle' | 'large';
  label?: string;
  addedLabel?: string;
  icon?: React.ComponentType<{ className?: string }>;
  disabled?: boolean;
}) {
  const [isBouncing, setIsBouncing] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled || isAdded) return;
    
    // Execute real card action addition
    onClick();
    
    // Trigger local state animations
    setIsBouncing(true);
    setIsAdded(true);
    
    // Reset bouncing state after keyframe finishes
    setTimeout(() => {
      setIsBouncing(false);
    }, 650);

    // Reset added text indicator back to standby after delay
    setTimeout(() => {
      setIsAdded(false);
    }, 1600);
  };

  // Physically distinct Green/Emerald Pop style standing out completely from theme colors
  const getButtonStyles = () => {
    if (isAdded) {
      return "bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/30 scale-102 border-transparent";
    }

    switch (variant) {
      case 'flash':
        return "bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-750 hover:to-orange-550 text-white shadow-lg shadow-red-950/40";
      case 'primary':
        return "bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/10";
      case 'secondary':
        return "bg-slate-800 hover:bg-slate-900 border border-slate-700 text-white shadow-xs";
      case 'bundle':
        return "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/15";
      case 'large':
        return "bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-750 hover:to-pink-650 text-white shadow-lg shadow-rose-600/20";
      default:
        return "bg-rose-600 hover:bg-rose-700 text-white";
    }
  };

  const getPaddingClass = () => {
    switch (variant) {
      case 'large':
        return "py-4 px-6 rounded-2xl text-sm font-extrabold";
      case 'bundle':
        return "py-3 px-5 rounded-xl";
      case 'primary':
      case 'secondary':
      case 'flash':
      default:
        return "py-2.5 px-4 rounded-xl";
    }
  };

  return (
    <button
      onClick={handleAction}
      disabled={disabled}
      className={`w-full group font-bold font-sans text-xs transition-all duration-300 select-none flex items-center justify-center gap-1.5 cursor-pointer transform active:scale-95 animate-hover-pulse ${getButtonStyles()} ${getPaddingClass()} ${isBouncing ? 'animate-success-bounce' : ''}`}
    >
      {isAdded ? (
        <CheckCircle2 className="w-4 h-4 text-white animate-bounce" />
      ) : (
        IconComponent && <IconComponent className="w-3.5 h-3.5 shrink-0" />
      )}
      <span>{isAdded ? addedLabel : label}</span>
    </button>
  );
}

export default function FrontendStore({
  products,
  categories,
  bundles,
  flashSales,
  cart,
  addToCart,
  removeFromCart,
  clearCart,
  activeOrder,
  createNewOrder,
  finalizePayment,
  currentUser,
  setVipStatus,
  setCurrentView,
  promptpayId,
  addReview
}: FrontendStoreProps) {
  // Navigation internal view inside storefront
  const [storeTab, setStoreTab] = useState<'home' | 'all' | 'bundles' | 'vip' | 'product-detail' | 'cart' | 'checkout' | 'payment-qr' | 'success'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedBundle, setSelectedBundle] = useState<ProductBundle | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  
  // Checkout form fields
  const [customerName, setCustomerName] = useState(currentUser.name || 'ผู้ดูแลระบบ');
  const [customerEmail, setCustomerEmail] = useState(currentUser.email || 'admin@example.com');
  const [customerNote, setCustomerNote] = useState('');
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountAlert, setDiscountAlert] = useState('');

  // Review fields for detail page
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revSuccess, setRevSuccess] = useState(false);

  // Countdown timer for Flash sale
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 44, seconds: 5 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const totalCartPrice = cart.reduce((acc, curr) => {
    const price = curr.isBundle ? curr.bundle?.price || 0 : curr.product?.price || 0;
    return acc + (price * curr.quantity);
  }, 0);

  const applyDiscount = () => {
    if (discountCode.toUpperCase() === 'VIP50' || discountCode.toUpperCase() === 'NEWYEAR') {
      setDiscountApplied(true);
      setDiscountAlert('ได้รับส่วนลดพิเศษ 100 บาท เรียบร้อยแล้ว!');
    } else {
      setDiscountAlert('ไม่พบรหัสคูปองนี้ หรือคูปองหมดอายุแล้ว');
    }
  };

  const finalCheckoutAmount = discountApplied ? Math.max(0, totalCartPrice - 100) : totalCartPrice;

  // Handle checkout submission
  const handleProceedOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    const orderCreated = createNewOrder({
      customerName,
      customerEmail,
      customerNote,
      discountCode: discountApplied ? discountCode : '',
      paymentMethod: 'promptpay'
    });
    setStoreTab('payment-qr');
  };

  // Filter products based on category and search
  const filteredProducts = products.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = selectedCategoryFilter === 'all' || p.category === selectedCategoryFilter;
    return matchSearch && matchCat && p.status === 'published';
  });

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800 flex flex-col antialiased">
      {/* Top Banner Alert Notice */}
      <div className="bg-rose-600 text-white py-2 px-4 text-center text-xs font-medium tracking-wide shadow-sm flex items-center justify-center gap-2">
        <span className="inline-flex w-2 h-2 rounded-full bg-white animate-ping"></span>
        <span>สมัครสมาชิก VIP เพียง 1,900 บาท/ปี ดาวน์โหลดสินค้าดิจิทัลและโปรแกรมในเว็ปที่มีสัญลักษณ์ VIP ฟรีรายละเอียด</span>
        <button 
          onClick={() => setStoreTab('vip')} 
          className="underline hover:text-white font-bold ml-1 transition"
        >
          ดูรายละเอียด
        </button>
      </div>

      {/* Header Info Bar */}
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span>อีเมล: <strong className="text-slate-700">admin@example.com</strong></span>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
            <span>เวลาทำการ: จันทร์-ศุกร์ 09:00 - 18:00</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-rose-600 transition cursor-pointer">Facebook</span>
            <span className="hover:text-rose-600 transition cursor-pointer">Instagram</span>
            <span className="hover:text-rose-600 transition cursor-pointer">Line</span>
          </div>
        </div>

        {/* Brand Bar */}
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-slate-100">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => { setStoreTab('home'); setSelectedProduct(null); setSelectedBundle(null); }}
          >
            <div className="bg-rose-600 text-white p-2.5 rounded-xl">
              <FolderDot className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-black text-slate-900 leading-none block">NSr’<span className="text-rose-600">Digital</span> Systems Store</span>
              <span className="text-[10px] text-slate-400 font-mono tracking-widest block font-bold">SYSTEMS MARKETPLACE</span>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="ค้นหาระบบ, สคริปต์, Excel..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (storeTab !== 'all') setStoreTab('all');
              }}
              className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-rose-500 focus:border-rose-500 bg-slate-50 transition"
            />
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
          </div>

          {/* Navigation Items */}
          <div className="flex items-center gap-1">
            <button 
              onClick={() => { setStoreTab('home'); setSelectedProduct(null); }}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition ${storeTab === 'home' ? 'text-rose-600 bg-rose-50' : 'text-slate-600 hover:text-rose-600'}`}
            >
              หน้าหลัก
            </button>
            <button 
              onClick={() => { setStoreTab('all'); setSelectedProduct(null); }}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition ${storeTab === 'all' ? 'text-rose-600 bg-rose-50' : 'text-slate-600 hover:text-rose-600'}`}
            >
              สินค้าทั้งหมด
            </button>
            <button 
              onClick={() => { setStoreTab('bundles'); setSelectedProduct(null); }}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition ${storeTab === 'bundles' ? 'text-rose-600 bg-rose-50' : 'text-slate-600 hover:text-rose-600'}`}
            >
              Bundles
            </button>
            <button 
              onClick={() => { setStoreTab('vip'); setSelectedProduct(null); }}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition ${storeTab === 'vip' ? 'text-rose-600 bg-rose-50' : 'text-slate-600 hover:text-rose-600'}`}
            >
              สมัคร VIP ⭐
            </button>

            {/* Cart Button */}
            <button 
              onClick={() => setStoreTab('cart')}
              className="relative p-2.5 ml-2 mr-3 text-slate-600 hover:text-rose-600 bg-slate-100 rounded-lg hover:bg-rose-50 transition"
              title="ตะกร้าของคุณ"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-600 text-white font-mono text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold animate-pulse shadow-xs">
                  {cart.reduce((s, item) => s + item.quantity, 0)}
                </span>
              )}
            </button>

            {/* Profile Menu/Role switch */}
            <div className="flex items-center gap-1 border-l border-slate-200 pl-3">
              <button
                onClick={() => setCurrentView('user')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg text-xs font-bold transition"
              >
                <User className="w-3.5 h-3.5" />
                <span>บัญชีฉัน</span>
              </button>

              <button
                onClick={() => setCurrentView('admin')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white hover:bg-slate-800 rounded-lg text-xs font-bold transition"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>แผงควบคุมแอดมิน</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1">
        {/* HOMEPAGE VIEW */}
        {storeTab === 'home' && (
          <div>
            {/* Red Gradient Styled Hero Section with high density and premium vibe */}
            <div className="bg-radial from-rose-50/50 via-white to-white py-14 border-b border-slate-100">
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-600 text-xs font-black tracking-wide uppercase px-3 py-1 rounded-full border border-rose-100">
                    <Sparkles className="w-3.5 h-3.5" />
                    NEW ARRIVAL
                  </div>
                  <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                    สินค้าดิจิทัลคุณภาพ <br />
                    <span className="text-rose-600">พร้อมใช้งานทันที</span>
                  </h1>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-xl">
                    แหล่งรวมระบบสำเร็จรูปคุณภาพสูง อาทิ PHP Scripts, Google Apps Script, Excel Macros และเทมเพลตอีกมากมาย ดาวน์โหลดและประยุกต์ใช้ได้ทันทีหลังจากการชำระเงิน – พิเศษ! สมัครสมาชิกระดับ VIP วันนี้ในราคาปีละเพียง 1,900 บาท ดาวน์โหลดฟรีตลอดปีทุกสัญลักษณ์ VIP
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button 
                      onClick={() => setStoreTab('all')}
                      className="bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold px-6 py-3 rounded-xl transition shadow-md shadow-rose-600/10 flex items-center gap-2"
                    >
                      <Layers className="w-4 h-4" />
                      เลือกซื้อสินค้า
                    </button>
                    <button 
                      onClick={() => setStoreTab('bundles')}
                      className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-sm font-bold px-6 py-3 rounded-xl transition flex items-center gap-2"
                    >
                      <Tag className="w-4 h-4 text-slate-400" />
                      ดู Bundles
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative w-80 h-80 bg-rose-50 rounded-3xl flex items-center justify-center p-8 border border-rose-100 shadow-xl overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-rose-100/45 to-transparent blur-md"></div>
                    <div className="relative leading-none text-center">
                      <div className="w-24 h-24 bg-rose-600 text-white rounded-2xl mx-auto flex items-center justify-center shadow-lg transform -rotate-6 group-hover:rotate-0 transition-transform duration-500">
                        <Crown className="w-12 h-12 fill-white stroke-white" />
                      </div>
                      <h4 className="mt-6 text-xl font-bold text-slate-800">NSr’Digital VIP</h4>
                      <p className="text-xs text-rose-600 font-extrabold tracking-wider mt-1 uppercase">Unlimited Downloads</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Grid Section */}
            <div className="max-w-7xl mx-auto px-4 py-16">
              <div className="text-center space-y-2 mb-10">
                <h2 className="text-2xl font-black text-slate-900">หมวดหมู่สินค้า</h2>
                <p className="text-xs text-slate-500 font-medium">เลือกหมวดหมู่ที่เหมาะสมตามวัตถุประสงค์งานระบบของคุณ</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((cat) => {
                  const isGoogle = cat.iconType === 'google';
                  const isPhp = cat.iconType === 'php';
                  const isExcel = cat.iconType === 'excel';
                  const actualCount = products.filter(p => p.category === cat.name && p.status === 'published').length;

                  return (
                    <div
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategoryFilter(cat.name);
                        setStoreTab('all');
                      }}
                      className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-rose-300 hover:shadow-lg transition duration-300 cursor-pointer flex flex-col items-center text-center space-y-4 shadow-xs"
                    >
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                        isGoogle ? 'bg-amber-50 text-amber-600' :
                        isPhp ? 'bg-indigo-50 text-indigo-600' :
                        isExcel ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                      }`}>
                        {isGoogle && <Smartphone className="w-7 h-7" />}
                        {isPhp && <FileText className="w-7 h-7" />}
                        {isExcel && <CheckCircle2 className="w-7 h-7" />}
                        {cat.iconType === 'template' && <Layers className="w-7 h-7" />}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-base">{cat.name}</h4>
                        <p className="text-xs text-slate-400 font-medium mt-1">{actualCount} รายการสินค้า</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Flash Sale Section */}
            {flashSales.some(fs => fs.status === 'active') && (
              <div className="bg-slate-900 border-2 border-red-500/60 rounded-3xl p-8 md:p-10 mb-12 shadow-2xl shadow-red-500/20 relative overflow-hidden select-none">
                {/* Embedded Neon Glowing Sparks */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-orange-500/10 to-transparent blur-3xl pointer-events-none"></div>
                <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-gradient-to-tr from-red-500/10 to-transparent blur-3xl pointer-events-none"></div>

                <div className="relative max-w-7xl mx-auto">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b border-slate-800 pb-6">
                    <div className="flex items-center gap-4">
                      {/* Vibrant Warning Red Pop-up Icon Box */}
                      <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-3.5 rounded-2xl animate-bounce shadow-lg shadow-red-500/30 shrink-0">
                        <Zap className="w-7 h-7 fill-white stroke-red-100" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="bg-red-600 text-white text-[9px] font-black tracking-widest px-2.5 py-0.5 rounded-md uppercase animate-pulse shadow-md">
                            🔥 POPULAR INTENSITY 
                          </span>
                          <span className="bg-amber-400 text-slate-950 text-[9px] font-black tracking-widest px-2.5 py-0.5 rounded-md uppercase shadow-xs">
                            LIMIT DEALS
                          </span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-white mt-1.5 flex items-center gap-2 tracking-tight">
                          Flash Sale ด่วนพิเศษ
                        </h2>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed font-semibold">
                          ลดราคาช่วงอึดใจเดียวจำกัดจำนวนคิวพิเศษสตรีมเมอร์และนักพัฒนา!
                        </p>
                      </div>
                    </div>

                    {/* Highly distinctive glowing neon pop-up countdown timer */}
                    <div className="flex items-center gap-2 bg-slate-950 border-2 border-orange-500/70 px-4 py-2.5 rounded-2xl text-xs font-bold text-white shadow-lg shadow-orange-500/10 shrink-0">
                      <Clock className="w-4 h-4 text-orange-400 animate-spin" />
                      <span className="text-slate-300 font-medium font-sans">สิ้นสุดใน</span>
                      <span className="font-mono bg-orange-500 text-slate-950 px-2.5 py-1 rounded-lg text-sm font-black shadow-sm">
                        {String(timeLeft.hours).padStart(2, '0')}
                      </span>
                      <span className="text-orange-500 font-black animate-pulse">:</span>
                      <span className="font-mono bg-orange-500 text-slate-950 px-2.5 py-1 rounded-lg text-sm font-black shadow-sm">
                        {String(timeLeft.minutes).padStart(2, '0')}
                      </span>
                      <span className="text-orange-500 font-black animate-pulse">:</span>
                      <span className="font-mono bg-orange-500 text-slate-950 px-2.5 py-1 rounded-lg text-sm font-black shadow-sm">
                        {String(timeLeft.seconds).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {flashSales.filter(fs => fs.status === 'active').map((fs) => {
                      const prod = products.find(p => p.id === fs.productId);
                      if (!prod) return null;

                      return (
                        <div key={fs.id} className="bg-slate-950/90 rounded-2xl border border-slate-800 overflow-hidden shadow-xl hover:border-orange-500/50 hover:shadow-orange-500/5 transition duration-300 flex flex-col h-full group relative">
                          {/* Media Box with loop and hover zoom */}
                          <div className="relative">
                            <ProductMediaPreview product={prod} />
                            
                            {/* Fiery hardcoded Red tag standing high in contrast with Neon pastel green/blues */}
                            <div className="absolute top-2.5 right-2.5 bg-gradient-to-r from-red-600 to-orange-500 text-white text-[10px] font-black px-2.5 py-1 rounded-md flex items-center gap-1 shadow-md z-12 animate-pulse">
                              <Zap className="w-3 h-3 fill-white" />
                              ลด {fs.discountPercentage}%
                            </div>
                          </div>

                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div>
                              <span className="text-[10px] font-bold text-orange-400 uppercase tracking-wider">{prod.category}</span>
                              <h3 className="font-bold text-white hover:text-orange-400 text-sm mt-1 cursor-pointer line-clamp-1 transition-colors" onClick={() => { setSelectedProduct(prod); setStoreTab('product-detail'); }}>
                                {prod.title}
                              </h3>
                            </div>

                            <div className="space-y-4">
                              <div className="flex items-baseline gap-2">
                                <span className="text-xl font-extrabold text-orange-400">฿{fs.flashPrice.toLocaleString()}</span>
                                <span className="text-xs text-slate-500 line-through">฿{fs.originalPrice.toLocaleString()}</span>
                              </div>

                              <div className="space-y-1.5">
                                <div className="flex justify-between text-[10px] font-bold text-slate-400">
                                  <span>โควตาด่วนพิเศษ</span>
                                  <span className="text-red-400">{fs.claimedSlots}/{fs.totalSlots} สิทธิ์</span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                  {/* Dynamic Claim Meter in Fire Red/Orange */}
                                  <div className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full" style={{ width: `${(fs.claimedSlots / fs.totalSlots) * 100}%` }}></div>
                                </div>
                              </div>

                              <AnimatedAddToCartButton
                                onClick={() => addToCart(prod, false)}
                                variant="flash"
                                label="หยิบใส่ตะกร้า (Flash Price)"
                                addedLabel="เพิ่มเข้าตะกร้าสำเร็จ! ✓"
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Recommended Products Grid Section */}
            <div className="max-w-7xl mx-auto px-4 py-8">
              <div className="flex justify-between items-end mb-8 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                    ขายดี 🔥
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">สินค้าแนะนำที่มีการดาวน์โหลดและยอมรับสูงสุด</p>
                </div>
                <button 
                  onClick={() => { setSelectedCategoryFilter('all'); setStoreTab('all'); }} 
                  className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-0.5"
                >
                  ดูทั้งหมด <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Products list display matching the exact screens */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.filter(p => p.status === 'published').slice(0, 4).map((product) => {
                  return (
                    <div 
                      key={product.id}
                      className="bg-white border border-slate-200 rounded-2xl hover:border-slate-300 hover:shadow-md transition flex flex-col h-full"
                    >
                      {/* Integrated loop video container with Auto-Detect */}
                      <ProductMediaPreview product={product} />

                      {/* Info Panel */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{product.category}</span>
                          <h3 
                            className="font-bold text-slate-900 hover:text-rose-600 text-sm cursor-pointer line-clamp-1"
                            onClick={() => { setSelectedProduct(product); setStoreTab('product-detail'); }}
                          >
                            {product.title}
                          </h3>
                          <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{product.description}</p>
                        </div>

                        <div className="space-y-3 pt-2">
                          <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                            <span className="text-base font-black text-slate-900">฿{product.price.toLocaleString()}</span>
                            <span className="text-[10px] font-bold text-slate-400 font-mono">ดาวน์โหลด {product.downloads} ครั้ง</span>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => { setSelectedProduct(product); setStoreTab('product-detail'); }}
                              className="py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold rounded-lg transition"
                            >
                              รายละเอียด
                            </button>
                            <AnimatedAddToCartButton
                              onClick={() => addToCart(product, false)}
                              variant="primary"
                              label="ซื้อเลย"
                              addedLabel="เพิ่มแล้ว! ✓"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Static Features bottom presentation banner */}
            <div className="bg-slate-150 border-t border-slate-200 py-10 mt-16">
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200">
                  <div className="bg-rose-50 text-rose-600 p-3 rounded-xl">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">ความปลอดภัยมั่นใจ</h4>
                    <p className="text-xs text-slate-400 mt-0.5">ระบบยืนยันตัวตน 2 ชั้น และส่งมอบไฟล์ปลอดภัย</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200">
                  <div className="bg-rose-50 text-rose-600 p-3 rounded-xl">
                    <Download className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">ดาวน์โหลดทันที</h4>
                    <p className="text-xs text-slate-400 mt-0.5">ไฟล์พร้อมขอดาวน์โหลดได้ทันทีหลังเสร็จสิ้นชำระเงิน</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200">
                  <div className="bg-rose-50 text-rose-600 p-3 rounded-xl">
                    <Crown className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">ระบบสมาชิก VIP คือที่สุด</h4>
                    <p className="text-xs text-slate-400 mt-0.5">สิทธิสมัคร VIP ดาวน์โหลดฟรีตลอดระยะเวลาอายุการรับชม</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ALL PRODUCTS VIEW */}
        {storeTab === 'all' && (
          <div className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="text-2xl font-black text-slate-900 mb-6">สินค้าทั้งหมด</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Category selector sidebar */}
              <div className="lg:col-span-3 space-y-6">
                <div className="bg-white border border-slate-200 p-5 rounded-2xl space-y-4">
                  <h3 className="font-black text-slate-900 border-b border-slate-100 pb-2 text-sm">เลือกตามหมวดหมู่</h3>
                  <div className="space-y-1.5">
                    <button
                      onClick={() => setSelectedCategoryFilter('all')}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold transition flex justify-between items-center ${
                        selectedCategoryFilter === 'all' ? 'bg-rose-600 text-white' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span>ทั้งหมด</span>
                      <span className="font-mono">{products.filter(p => p.status === 'published').length}</span>
                    </button>
                    {categories.map((cat) => {
                      const count = products.filter(p => p.category === cat.name && p.status === 'published').length;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategoryFilter(cat.name)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold transition flex justify-between items-center ${
                            selectedCategoryFilter === cat.name ? 'bg-rose-600 text-white' : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span>{cat.name}</span>
                          <span className="font-mono">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* VIP Promo Banner Sidebar */}
                <div className="bg-gradient-to-br from-slate-950 to-slate-800 text-white p-5 rounded-2xl relative overflow-hidden shadow-md">
                  <Crown className="absolute right-3 bottom-3 w-20 h-20 text-white/5 transform rotate-12" />
                  <h4 className="font-extrabold text-base">VIP Unlimitedดาวน์โหลด</h4>
                  <p className="text-[11px] text-slate-400 mt-1 mb-4 leading-normal">ปลดล็อกระบบพาสเวิร์ดทั้งหมด ดาวน์โหลดฟรี 1 ปีเต็มเพียง 1,900 บาทเท่านั้น</p>
                  <button onClick={() => setStoreTab('vip')} className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs py-2 rounded-lg transition uppercase">
                    สมัครสมาชิกด่วน
                  </button>
                </div>
              </div>

              {/* Products list panel */}
              <div className="lg:col-span-9">
                {filteredProducts.length === 0 ? (
                  <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
                    <AlertTriangle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="font-bold text-slate-700">ไม่พบรายการสินค้าที่ค้นหา</h3>
                    <p className="text-xs text-slate-400 mt-1">กรุณาลองระบุคำค้นหาอื่น หรือเปลี่ยนตัวเลือกหมวดหมู่</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map((p) => (
                      <div 
                        key={p.id}
                        className="bg-white border border-slate-200 rounded-2xl hover:border-slate-300 hover:shadow-xs transition flex flex-col h-full"
                      >
                        {/* Auto detect component plays loop and zooms */}
                        <ProductMediaPreview product={p} />

                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{p.category}</span>
                            <h3 
                              className="font-bold text-slate-900 group-hover:text-rose-600 text-sm line-clamp-1 cursor-pointer"
                              onClick={() => { setSelectedProduct(p); setStoreTab('product-detail'); }}
                            >
                              {p.title}
                            </h3>
                            <p className="text-[11px] text-slate-500 line-clamp-2">{p.description}</p>
                          </div>

                          <div className="space-y-3 pt-1">
                            <div className="flex justify-between items-baseline border-t border-slate-100 pt-3">
                              <span className="text-sm font-bold text-slate-500">ราคา</span>
                              <span className="text-lg font-black text-slate-900">฿{p.price.toLocaleString()}</span>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <button
                                onClick={() => { setSelectedProduct(p); setStoreTab('product-detail'); }}
                                className="py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold rounded-lg transition"
                              >
                                ดูรายละเอียด
                              </button>
                              <AnimatedAddToCartButton
                                onClick={() => addToCart(p, false)}
                                variant="primary"
                                label="เพิ่มลงตะกร้า"
                                addedLabel="เพิ่มแล้ว! ✓"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* BUNDLES LIST VIEW */}
        {storeTab === 'bundles' && (
          <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center space-y-2 mb-10">
              <div className="inline-flex p-3 bg-indigo-50 text-indigo-600 rounded-full">
                <Layers className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-black text-slate-900">ชุดรวมสุดคุ้ม Bundles</h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">รวมหลายระบบเป็นหนึ่งแพ็คเกจในราคาประหยัด ซื้อครบคุ้มที่สุดสำหรับการดำเนินธุรกิจ</p>
            </div>

            <div className="space-y-6">
              {bundles.filter(b => b.status === 'active').map((bundle) => {
                return (
                  <div key={bundle.id} className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-center justify-between shadow-xs">
                    <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full uppercase">Bundle Best Choice</span>
                        {bundle.vipDownloadFree && (
                          <span className="text-xs font-extrabold bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-full uppercase flex items-center gap-1">
                            <Crown className="w-3 h-3 fill-slate-950" /> VIP ฟรี
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-2xl font-black text-slate-900">{bundle.name}</h3>
                      <p className="text-xs text-slate-500 font-medium">ชุดรวมสินค้าประกอบด้วยระบบระดับพรีเมียม จำนวน {bundle.itemsCount} รายการ ดังต่อไปนี้:</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {bundle.products.map((p) => (
                          <div key={p.id} className="flex items-center gap-2 bg-slate-50 p-2.5 border border-slate-100 rounded-xl relative">
                            <img src={p.imageUrl} alt={p.title} className="w-10 h-10 rounded-lg object-cover" />
                            <div>
                              <span className="text-xs font-bold text-slate-800 block line-clamp-1">{p.title}</span>
                              <span className="text-[10px] text-rose-500 font-bold block">มูลค่าปกติ ฿{p.price.toLocaleString()}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t md:border-t-0 md:border-l border-slate-100 pt-5 md:pt-0 md:pl-8 text-center md:text-right flex flex-col justify-center space-y-4 w-full md:w-56">
                      <div>
                        <span className="text-xs text-slate-400 line-through block">ราคาปกติ ฿{bundle.originalPrice.toLocaleString()}</span>
                        <span className="text-3xl font-black text-rose-600 block">฿{bundle.price.toLocaleString()}</span>
                        <span className="text-[10px] text-green-600 font-extrabold block mt-1">ประหยัดทันที 50%!</span>
                      </div>

                      <AnimatedAddToCartButton
                        onClick={() => addToCart(bundle, true)}
                        variant="bundle"
                        label="เพิ่ม Bundle ลงตะกร้า"
                        addedLabel="เพิ่ม Bundle แล้ว! ✓"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIP SUBSCRIPTION SCHEME PLAN DETAIL VIEW */}
        {storeTab === 'vip' && (
          <div className="max-w-3xl mx-auto px-4 py-14">
            <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl border border-rose-900/40 text-center">
              <Crown className="w-16 h-16 text-amber-500 mx-auto fill-amber-500 filter drop-shadow-md animate-pulse" />
              
              <h1 className="text-3xl font-black text-white mt-4 tracking-tight">NSr’Digital VIP Membership</h1>
              <p className="text-slate-400 text-xs mt-2 max-w-sm mx-auto leading-relaxed">
                เหมาจ่ายครั้งเดียว ปลดล็อกขีดจำกัดสูงสุด ดาวน์โหลดงานระบบและเว็ปแอปสคริปต์ VIP ได้แบบไม่อั้น ฟรีตลอดทั้งปีเต็ม 365 วัน!
              </p>

              <div className="my-10 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 max-w-md mx-auto space-y-4 text-left">
                <div className="text-center">
                  <span className="text-[10px] font-extrabold bg-amber-500 text-slate-900 px-3 py-1 rounded-full uppercase tracking-widest leading-none">VIP รายปีสุดฮิต</span>
                  <div className="text-4xl font-black text-white mt-3">฿1,900.00 <span className="text-sm text-slate-400 font-normal">/ 1 ปี</span></div>
                </div>

                <div className="space-y-2 text-xs text-slate-300 pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>ดาวน์โหลดงานระบบ VIP ทั้งสคริปต์ได้ฟรี 100%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>รับคะแนนโบนัสทันที 500 แต้มเพื่อสิทธิพิเศษ</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>เข้าถึงการอัปเดต Changelog บั๊กเวอร์ชันใหม่ล่าสุดก่อนใคร</span>
                  </div>
                </div>
              </div>

              {currentUser.isVip ? (
                <div className="bg-green-950/40 border border-green-600/30 text-green-300 px-4 py-3 rounded-xl max-w-md mx-auto text-xs font-bold">
                  คุณคือสมาชิก VIP แล้ว! สามารถกดดาวน์โหลดไฟล์สำหรับสินค้าที่มีแถบ VIP ฟรีได้ทันทีครับ
                </div>
              ) : (
                <button
                  onClick={() => {
                    setVipStatus(true);
                    alert('จำลองการสมัครสมาชิก VIP เรียบร้อยแล้ว (สิทธิประโยชน์มีผลทันที)');
                  }}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-8 py-4 rounded-xl text-sm tracking-wide shadow-lg shadow-amber-500/25 transition"
                >
                  สมัครสมาชิก VIP ทันที ฿1,900
                </button>
              )}
            </div>
          </div>
        )}

        {/* DETAILED SPECIFIC PRODUCT PANEL */}
        {storeTab === 'product-detail' && selectedProduct && (
          <div className="max-w-7xl mx-auto px-4 py-10">
            {/* Breadcrumb path */}
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
              <span className="cursor-pointer hover:text-rose-600" onClick={() => setStoreTab('home')}>หน้าหลัก</span>
              <span>/</span>
              <span className="cursor-pointer hover:text-rose-600" onClick={() => setStoreTab('all')}>สินค้าทั้งหมด</span>
              <span>/</span>
              <span>{selectedProduct.category}</span>
              <span>/</span>
              <span className="text-slate-600 font-medium">{selectedProduct.title}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white border border-slate-200 rounded-3xl p-6 md:p-8">
              {/* Left Media Box */}
              <div className="lg:col-span-7 space-y-4">
                {/* Product Media Display with our Auto-Detect and Fallbacks */}
                <div className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-950">
                  <ProductMediaPreview product={selectedProduct} isLarge={true} />
                </div>
                
                <p className="text-xs text-slate-400 text-center">ชี้เมาส์ที่ระบบเพื่อเพิ่มเอฟเฟกต์ Auto-Zoom {selectedProduct.videoUrl && 'และเริ่มต้นการเล่นตัวอย่างวิดีโอแบบวนลูป'}</p>
                
                {/* Tabs Details */}
                <div className="border-t border-slate-100 pt-6 space-y-4">
                  <h3 className="font-bold text-slate-900 text-base">คำอธิบายภาพรวมระบบ</h3>
                  <p className="text-slate-600 text-xs leading-relaxed whitespace-pre-line">{selectedProduct.description}</p>
                </div>

                {/* Reviews List */}
                <div className="border-t border-slate-100 pt-6 space-y-4">
                  <h3 className="font-bold text-slate-900 text-base">รีวิวความคิดเห็นของลูกค้า</h3>
                  
                  {/* Review inputs */}
                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3">
                    <p className="text-xs font-bold text-slate-700">เขียนความคิดเห็นรีวิวสินค้า</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">ให้คะแนน:</span>
                      <select 
                        value={revRating}
                        onChange={(e) => setRevRating(Number(e.target.value))}
                        className="text-xs border border-slate-200 bg-white p-1 rounded font-bold"
                      >
                        <option value="5">5 ดาว - ดีที่สุด</option>
                        <option value="4">4 ดาว - ดีมาก</option>
                        <option value="3">3 ดาว - พอใช้</option>
                        <option value="1">1 ดาว - แย่มาก</option>
                      </select>
                    </div>
                    <textarea
                      placeholder="ความประทับใจ การนำไปประยุกต์ใช้ในการเขียนโค้ด..."
                      value={revComment}
                      onChange={(e) => setRevComment(e.target.value)}
                      className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-lg h-16 focus:outline-hidden focus:ring-1 focus:ring-rose-500"
                    ></textarea>
                    
                    {revSuccess && (
                      <div className="text-[11px] text-green-600 font-bold">ส่งความคิดเห็นสำเร็จ (รอการอนุมัติความเห็นจากแอดมิน)</div>
                    )}

                    <button
                      onClick={() => {
                        if (!revComment) return;
                        addReview(selectedProduct.title, revRating, revComment);
                        setRevSuccess(true);
                        setRevComment('');
                        setTimeout(() => setRevSuccess(false), 3000);
                      }}
                      className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold rounded-lg transition"
                    >
                      ส่งความเห็น
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Summary controls panel */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-rose-600 uppercase tracking-widest">{selectedProduct.category}</span>
                  <h1 className="text-2xl font-black text-slate-900">{selectedProduct.title}</h1>
                  <p className="text-[11px] text-slate-400">ยอดขาย/ดาวน์โหลดสะสม:  {selectedProduct.downloads} ครั้ง</p>
                </div>

                {/* Price Display */}
                <div className="bg-rose-50 border border-rose-100/50 rounded-2xl p-5 text-center">
                  <p className="text-xs text-rose-500 font-bold">ราคาจำหน่ายเดี่ยว</p>
                  <p className="text-4xl font-extrabold text-rose-600 mt-1">฿{selectedProduct.price.toLocaleString()}</p>
                </div>

                {/* VIP download offer */}
                {selectedProduct.vipDownloadFree && (
                  <div className="border border-amber-200 bg-amber-50/50 rounded-2xl p-4 flex items-start gap-3">
                    <Crown className="w-5 h-5 text-amber-500 shrink-0 fill-amber-500 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-slate-800 text-xs">สมาชิก VIP ดาวน์โหลดฟรี!</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">หากเข้าร่วมสถานะสมาชิก NSr’Digital VIP สามารถเข้าสู่หน้าสรุปประวัติเพื่อดาวน์โหลดได้ทันที โดยไม่ต้องเสียค่าบริการเพิ่ม</p>
                    </div>
                  </div>
                )}

                {/* Add standard cart action */}
                 <AnimatedAddToCartButton
                   onClick={() => {
                     addToCart(selectedProduct, false);
                     // Allow the satisfying bounce & checkmark animation to display, then transition to Cart
                     setTimeout(() => {
                       setStoreTab('cart');
                     }, 850);
                   }}
                   variant="large"
                   label="เพิ่มลงตะกร้าสินค้า"
                   addedLabel="เพิ่มลงตะกร้าเรียบร้อยแล้ว! ✓"
                 />

                {/* Files to receive matching Page 4 */}
                <div className="border-t border-slate-100 pt-6 space-y-3">
                  <span className="text-xs font-bold text-slate-700 block">ไฟล์ที่จะได้รับในระบบ ({selectedProduct.files.length})</span>
                  
                  <div className="space-y-2">
                    {selectedProduct.files.map((file, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <FileText className="w-4 h-4 text-slate-400" />
                          <div>
                            <span className="text-xs font-bold text-slate-800 block">{file.name}</span>
                            <span className="text-[10px] text-slate-400 block">เวอร์ชัน {file.version} • {file.uploadedAt}</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-slate-400">{file.size}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SHOPPING CART PAGE VIEW */}
        {storeTab === 'cart' && (
          <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Banner Add Success */}
            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-xl text-xs font-bold flex items-center justify-between mb-8">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                อัปเดตระบบ: รายการสินค้าในตะกร้าได้รับการบันทึกเรียบร้อย
              </span>
              <button onClick={() => setStoreTab('all')} className="underline text-green-700">เลือกซื้อเพิ่ม</button>
            </div>

            <h1 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-rose-600" /> ตะกร้าสินค้าของคุณ
            </h1>

            {cart.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-4">
                <AlertTriangle className="w-12 h-12 text-slate-300 mx-auto" />
                <h2 className="font-bold text-slate-700">ไม่มีสินค้าในตะกร้าของคุณ</h2>
                <p className="text-xs text-slate-400">มาเลือกงานระบบที่ยอดเยี่ยมไปประยุกต์ใช้เพื่อธุรกิจกันครับ</p>
                <button
                  onClick={() => setStoreTab('all')}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition"
                >
                  ไปหน้าเลือกสินค้า
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* List portion */}
                <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                  {cart.map((item, idx) => {
                    const title = item.isBundle ? item.bundle?.name : item.product?.title;
                    const catName = item.isBundle ? 'ชุดรวม Bundles' : item.product?.category;
                    const price = item.isBundle ? item.bundle?.price || 0 : item.product?.price || 0;
                    const imgUrl = item.isBundle ? item.bundle?.products[0]?.imageUrl : item.product?.imageUrl;

                    return (
                      <div key={idx} className="flex gap-4 p-3 border-b border-rose-50/50 last:border-0 items-center justify-between">
                        <div className="flex gap-3 items-center">
                          <img src={imgUrl} alt={title} className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <span className="text-[9px] font-bold text-rose-500 uppercase">{catName}</span>
                            <h4 className="font-bold text-slate-800 text-xs lines-clamp-1">{title}</h4>
                            <span className="text-xs font-bold text-rose-600 block mt-0.5">฿{price.toLocaleString()}</span>
                          </div>
                        </div>

                        <button 
                          onClick={() => removeFromCart(idx)}
                          className="text-slate-400 hover:text-rose-600 p-2 hover:bg-rose-50 rounded-lg transition"
                          title="ลบรายการ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}

                  <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                    <button onClick={() => setStoreTab('all')} className="font-semibold text-slate-500 hover:text-rose-600">
                      ← เลือกซื้อสินค้าต่อ
                    </button>
                    <button onClick={clearCart} className="font-bold text-slate-400 hover:text-red-500">
                      ล้างตะกร้าทั้งหมด
                    </button>
                  </div>
                </div>

                {/* Right Checkout Panel */}
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                  <h3 className="font-black text-slate-900 border-b border-slate-100 pb-2 text-sm">สรุปคำสั่งซื้อ</h3>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-slate-500">
                      <span>ยอดรวม ({cart.length} รายการ)</span>
                      <span>฿{totalCartPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>ค่าธรรมเนียมจัดส่ง</span>
                      <span className="text-green-600 font-bold">ฟรี (แบบดิจิทัล)</span>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-3 flex justify-between items-baseline">
                    <span className="text-sm font-bold text-slate-800">ยอดรวมทั้งสิ้น</span>
                    <span className="text-xl font-black text-rose-600">฿{totalCartPrice.toLocaleString()}</span>
                  </div>

                  <button
                    onClick={() => setStoreTab('checkout')}
                    className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs rounded-xl transition uppercase tracking-wider shadow-sm"
                  >
                    ดำเนินการชำระเงิน
                  </button>
                  <p className="text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-green-600" /> ปลอดภัย เข้ารหัส 256-bit SSL
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* BILLING CHECKOUT DETAILS FORM VIEW */}
        {storeTab === 'checkout' && (
          <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-rose-600" /> ชำระเงินระบบจัดส่งทันที
            </h1>

            <form onSubmit={handleProceedOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Form entries */}
              <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">กรอกข้อมูลผู้ซื้อสินค้า</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 block">ชื่อ-นามสกุลผู้รับสินค้า *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-rose-500 bg-slate-50 font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 block">อีเมลสำหรับจัดส่งลิงก์ดาวน์โหลด *</label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-rose-500 bg-slate-50 font-bold"
                    />
                  </div>
                </div>

                {/* Discount Code */}
                <div className="space-y-1 pt-2">
                  <label className="text-xs font-bold text-slate-500 block">โค้ดส่วนลดแนะนำ</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="เช่น: VIP50"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      className="text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-rose-500 bg-slate-50 font-semibold flex-1 UPPERCASE"
                    />
                    <button
                      type="button"
                      onClick={applyDiscount}
                      className="px-4 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800"
                    >
                      ใช้โค้ด
                    </button>
                  </div>
                  {discountAlert && (
                    <p className={`text-[10px] font-bold ${discountApplied ? 'text-green-600' : 'text-red-500'}`}>{discountAlert}</p>
                  )}
                </div>

                {/* Customer Notes */}
                <div className="space-y-1 pt-2">
                  <label className="text-xs font-bold text-slate-500 block">หมายเหตุเพิ่มเติม (ถ้ามี)</label>
                  <textarea
                    placeholder="เช่น ความต้องการระบบเสริม หรือความเห็นเพิ่มเติมแก่นักพัฒนา..."
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg h-20 focus:outline-hidden"
                  ></textarea>
                </div>

                {/* Payment notice checklist */}
                <div className="bg-slate-50 p-4 border border-rose-100 rounded-xl space-y-2">
                  <p className="text-[11px] font-bold text-rose-600">เงื่อนไขการส่งมอบงานระบบ:</p>
                  <ul className="text-[10px] text-slate-400 space-y-1 list-disc list-inside">
                    <li>จัดส่งไฟล์สำเร็จรูปผ่านประวัติการเข้าชมของหน้าจอบัญชีทันทีหลังจากสถานะการอนุมัติการชำระเงิน</li>
                    <li>รองรับการช่วยเหลือเบื้องต้นจาก Admin ฟรี 7 วันนับตั้งแต่วันที่ยื่นคำสั่งซื้อเสร็จสมบูรณ์</li>
                  </ul>
                </div>
              </div>

              {/* Order total checkout recap */}
              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <h3 className="font-extrabold text-slate-900 border-b border-slate-100 pb-2 text-sm">รายการคิดเงิน</h3>
                
                <div className="space-y-2 max-h-36 overflow-y-auto">
                  {cart.map((item, id) => (
                    <div key={id} className="text-xs flex justify-between font-bold text-slate-700">
                      <span className="line-clamp-1 flex-1">{item.isBundle ? item.bundle?.name : item.product?.title}</span>
                      <span className="ml-2 font-mono">฿{(item.isBundle ? item.bundle?.price || 0 : item.product?.price || 0).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 pt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>ยอดรวม</span>
                    <span>฿{totalCartPrice.toLocaleString()}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-green-600 font-bold">
                      <span>ลดโค้ดส่วนลด</span>
                      <span>- ฿100.00</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-800 font-bold border-t border-slate-100 pt-2 text-sm">
                    <span>ยอดจ่ายทั้งสิ้น</span>
                    <span className="text-rose-600">฿{finalCheckoutAmount.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs rounded-xl transition uppercase tracking-wider shadow-sm flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  ยินยันคำสั่งซื้อ (฿{finalCheckoutAmount.toLocaleString()})
                </button>
              </div>
            </form>
          </div>
        )}

        {/* PAYMENT DYNAMIC QR PROMPTPAY WITH SYSTEM SIMULATION */}
        {storeTab === 'payment-qr' && activeOrder && (
          <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Created Success Alert banner */}
            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-xl text-xs font-bold mb-8 flex justify-between items-center">
              <span>สร้างคำสั่งซื้อสหัส {activeOrder.id} เรียบร้อยแล้ว - สุ่มจำลองขั้นตอนการจ่ายเงิน</span>
              <button onClick={() => setStoreTab('home')} className="underline">กลับหน้าแรก</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column paying QR code panel */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 space-y-6">
                <div className="text-center space-y-2">
                  <span className="inline-flex w-10 h-10 bg-rose-50 text-rose-600 rounded-full items-center justify-center font-bold">QR</span>
                  <h2 className="text-lg font-black text-slate-900">สแกน QR เพื่อชำระเงิน</h2>
                  <p className="text-xs text-slate-400">เปิดแอปพลิเคชันธนาคารของคุณ → เลือกเมนู "สแกน QR" และทำธุรกรรม</p>
                </div>

                {/* PromptPay yellow warning notice block */}
                {!promptpayId && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                    <div>
                      <h4 className="font-extrabold text-slate-800 text-xs">ยังไม่ได้ตั้งค่า PromptPay</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                        เจ้าหน้าหน้าแอดมิน: โปรดเข้าไปที่ <strong className="text-danger select-all">แผงควบคุมแอดมิน → การจัดการ → ตั้งค่าระบบชำระเงิน</strong> เพื่อกรอก PromptPay ID สคริปต์จึงจะแสดงผลได้อย่างถูกต้องสมบูรณ์
                      </p>
                    </div>
                  </div>
                )}

                {/* PromptPay Graphic representation block */}
                <div className="border border-slate-100 rounded-2xl p-6 bg-slate-50/50 flex flex-col items-center space-y-4">
                  <div className="bg-indigo-900 text-white px-6 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest font-mono">
                    Prompt Pay
                  </div>
                  
                  {/* Generated Dynamic QR Canvas placeholder containing payment stats */}
                  <div className="border bg-white p-4 rounded-xl shadow-xs relative flex flex-col items-center">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=promptpay://${promptpayId || '0812345678'}/${activeOrder.total}`} 
                      alt="PromptPay QR Code"
                      className="w-48 h-48"
                    />
                    <div className="text-[9px] font-mono text-slate-400 mt-2 text-center uppercase tracking-wider">
                      Reference: {activeOrder.id} <br />
                      Amount: ฿{activeOrder.total}
                    </div>
                  </div>

                  <div className="text-xs flex gap-4 font-bold text-slate-700">
                    <span>ยอดเงิน: <strong className="text-rose-600">฿{activeOrder.total}</strong></span>
                    <span>ผู้รับ: <strong>NSr’Digital Systems (PromptPay ID: {promptpayId || '0812345678'})</strong></span>
                  </div>
                </div>

                {/* DEV MODE SIMULATION PORTAL PANEL (Blue bar) */}
                <div className="bg-sky-50 border border-sky-100 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 bg-sky-500 rounded-full animate-ping"></div>
                    <span className="text-[11px] font-extrabold text-sky-800">Dev mode: ปุ่มจำลองขอดำเนินการสั่งจ่ายเงินหลังบ้าน (ปรากฏชั่วคราวในการตรวจงาน)</span>
                  </div>

                  <button
                    onClick={() => {
                      finalizePayment(activeOrder.id);
                      setStoreTab('success');
                      clearCart();
                    }}
                    type="button"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl tracking-wider transition shadow-sm uppercase shadow-emerald-600/15"
                  >
                    🚀 [DEV] จำลองการชำระเงินสำเร็จ (จ่ายสำเร็จทันที)
                  </button>
                </div>

                {/* System transfer text advice instruction */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-700">คำสั่งชำระเงิน:</h4>
                  <ol className="text-[11px] text-slate-400 space-y-1 list-decimal list-inside leading-relaxed pb-2">
                    <li>เปิดแอปพลิเคชันจากอุปกรณ์ทางการเงินใดก็ได้ (เช่น SCB, K-Bank, KMA)</li>
                    <li>เลือกสแกน QR Code และวางตำแหน่งให้ครอบคลุมส่วนเบื้องต้น</li>
                    <li>ตรวจสอบว่ายอดเงินปลายทางการรับชำระมีมูลค่า <strong>฿{activeOrder.total}</strong></li>
                    <li>กดยืนยันการชำระเงินในแอปบนมือถือของท่าน</li>
                    <li>ระบบจะตรวจจับพอยท์และอนุมัติลิงก์อัตโนมัติ ภายหลังจากการอนุมัติเสร็จสิ้น</li>
                  </ol>
                </div>
              </div>

              {/* Right Column billing description */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 mt-4 md:mt-0 space-y-5">
                <span className="text-[10px] bg-slate-100 text-slate-600 font-extrabold px-3 py-1 rounded-full uppercase">ORDER SUMMARY</span>
                
                <div className="space-y-1.5 border-b border-slate-150 pb-4">
                  <p className="text-xs text-slate-400">เลขอ้างอิงสตรีม</p>
                  <p className="font-mono font-black text-slate-800 text-base">{activeOrder.id}</p>
                  <p className="text-[11px] text-slate-400">{activeOrder.date}</p>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-700 block">รายการสินค้าในใบสั่งซื้อ:</span>
                  <div className="space-y-2">
                    {activeOrder.items.map((it, i) => (
                      <div key={i} className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <span className="text-xs font-bold text-slate-800 truncate flex-1">{it.name}</span>
                        <span className="text-xs font-mono font-black text-rose-600 ml-4">฿{it.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-150 pt-4 font-bold text-sm flex justify-between items-center text-slate-800">
                  <span>ยอดค้างชำระ:</span>
                  <span className="text-xl font-black text-rose-600">฿{activeOrder.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ORDER COMPLETED SUCCESS VIEW (Receipt page) */}
        {storeTab === 'success' && activeOrder && (
          <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-8">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full mx-auto flex items-center justify-center border border-emerald-100">
              <CheckCircle2 className="w-10 h-10 stroke-[2]" />
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-black text-slate-900">ชำระเงินสำเร็จแล้ว! 🎉</h1>
              <p className="text-slate-400 text-xs max-w-sm mx-auto">ทางเราตรวจวัดยอดโอนเงินเรียบร้อย ตรวจสอบใบเสร็จและรายการดาวน์โหลดด้านล่างนี้ได้ทันทีครับ</p>
            </div>

            {/* Receipt Summary Card block */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left space-y-5 shadow-sm">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">หมายเลขใบสั่งซื้อ</span>
                  <p className="font-mono font-black text-slate-800 text-sm mt-0.5">{activeOrder.id}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right block">หมายเลขใบเสร็จ</span>
                  <p className="font-mono font-black text-slate-800 text-sm mt-0.5 text-right">{activeOrder.invoiceId}</p>
                </div>
              </div>

              {/* Items downloads */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-slate-600 block">ลิงก์ดาวน์โหลดไฟล์เข้ารหัสสินค้า:</span>
                
                <div className="space-y-2.5">
                  {activeOrder.items.map((it, idx) => {
                    // Find product matching name to get physical files
                    const matchingProd = products.find(p => p.title === it.name);
                    const filesList = matchingProd ? matchingProd.files : [];

                    return (
                      <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-extrabold text-slate-800">{it.name}</span>
                          <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full">เปิดใช้งานแล้ว</span>
                        </div>

                        {filesList.length > 0 ? (
                          <div className="space-y-1.5 pt-1">
                            {filesList.map((file, fIdx) => (
                              <div key={fIdx} className="flex justify-between items-center text-[10px]">
                                <span className="font-mono text-slate-400">{file.name}</span>
                                <a
                                  href={`#download-file-${file.name}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    alert(`จำลองการอนุญาตสิทธิ์และกำลังส่งมอบชุดประมวลผลไฟล์ซอฟต์แวร์: ${file.name}`);
                                  }}
                                  className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1.5"
                                >
                                  <Download className="w-3.5 h-3.5" /> ดาวน์โหลด
                                </a>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-[10px] text-slate-400 leading-normal">
                            ลิงก์เอกสารคู่มือการติดตั้งแอปสคริปต์สุ่มถูกจัดส่งไปที่เมล <strong className="text-slate-700">{activeOrder.customerEmail}</strong> แล้ว
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => setStoreTab('home')}
                className="px-6 py-2.5 bg-slate-900 text-white font-bold rounded-lg text-xs hover:bg-slate-800 transition"
              >
                กลับหน้าร้านค้า
              </button>

              <button
                onClick={() => setCurrentView('user')}
                className="px-6 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs transition flex items-center justify-center gap-1.5"
              >
                <User className="w-4 h-4" /> ไปหน้าสมาชิกของฉัน
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer view */}
      <footer className="bg-white border-t border-slate-200 mt-20 text-xs text-slate-400 select-none">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <span className="text-lg font-black text-rose-600">NSr’<span className="text-slate-900">Digital</span> Systems Store</span>
            <p className="leading-relaxed">
              สวรรค์ของนักติดตั้งเว็ปแอปพลิเคชันระบบและ PHP Scripts, Google Apps Script, Excel Macros คุณภาพยอดเยี่ยม พร้อมดูแลคลาวด์ตลอดปี
            </p>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-rose-600 cursor-pointer transition">FB</span>
              <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-rose-600 cursor-pointer transition">IG</span>
              <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-rose-600 cursor-pointer transition">YT</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-extrabold text-slate-800 uppercase tracking-widest text-[11px]">หมวดสินค้าหลัก</h4>
            <ul className="space-y-1.5 font-medium leading-none">
              <li className="hover:text-rose-600 cursor-pointer" onClick={() => { setSelectedCategoryFilter('PHP Scripts'); setStoreTab('all'); }}>PHP Scripts</li>
              <li className="hover:text-rose-600 cursor-pointer" onClick={() => { setSelectedCategoryFilter('Google Apps Script'); setStoreTab('all'); }}>Google Apps Script</li>
              <li className="hover:text-rose-600 cursor-pointer" onClick={() => { setSelectedCategoryFilter('Excel Macros'); setStoreTab('all'); }}>Excel Macros</li>
              <li className="hover:text-rose-600 cursor-pointer" onClick={() => { setSelectedCategoryFilter('Templates'); setStoreTab('all'); }}>Templates</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-extrabold text-slate-800 uppercase tracking-widest text-[11px]">ข้อมูลช่วยเหลือ</h4>
            <ul className="space-y-1.5 font-medium">
              <li className="hover:text-rose-600 cursor-pointer">เกี่ยวกับเรา</li>
              <li className="hover:text-rose-600 cursor-pointer">นโยบายการคืนเงิน</li>
              <li className="hover:text-rose-600 cursor-pointer">นโยบายส่วนบุคคล</li>
              <li className="hover:text-rose-600 cursor-pointer">เงื่อนไขอื่นๆ</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-extrabold text-slate-800 uppercase tracking-widest text-[11px]">ติดต่อฝ่ายเทคนิค</h4>
            <p className="leading-relaxed font-medium">
              บริการติดตั้งรวดเร็ว 24 ชั่วโมง <br />
              Email: <strong>admin@example.com</strong> <br />
              จันทร์-ศุกร์ 09:00 - 18:00
            </p>
            
            {/* Newsletter input from Screenshot Page 3 */}
            <div className="pt-2 flex gap-1">
              <input 
                type="email" 
                placeholder="อีเมลของคุณ..." 
                className="p-2 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:outline-hidden w-full"
              />
              <button 
                type="button"
                onClick={() => alert('ขอบคุณค่ะ ระบบได้บันทึกอีเมลรับข่าวสารของท่านเรียบร้อย')}
                className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-3 rounded-lg text-xs transition"
              >
                สมัคร
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-150 py-6 text-center text-slate-400 font-mono text-[10px]">
          © 2026 Digital Store. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
