import React, { useState } from 'react';
import { 
  BarChart3, 
  ShoppingBag, 
  Tag, 
  Layers, 
  Zap, 
  CreditCard, 
  MessageSquare, 
  Crown, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  AlertTriangle, 
  Undo,
  Save,
  Clock,
  ExternalLink,
  ChevronRight,
  Database,
  Lock,
  Smartphone,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { Product, Category, ProductBundle, FlashSale, Order, ProductReview } from '../types';

interface AdminPanelProps {
  products: Product[];
  categories: Category[];
  bundles: ProductBundle[];
  flashSales: FlashSale[];
  orders: Order[];
  reviews: ProductReview[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onAddCategory: (category: Category) => void;
  onDeleteCategory: (id: string) => void;
  onUpdateOrder: (order: Order) => void;
  onUpdateFlashSale: (fs: FlashSale) => void;
  onAddFlashSale: (fs: FlashSale) => void;
  onUpdateReviewStatus: (reviewId: string, status: 'approved' | 'rejected') => void;
  promptpayId: string;
  onChangePromptpayId: (id: string) => void;
  setCurrentView: (view: 'store' | 'admin' | 'user') => void;
}

export default function AdminPanel({
  products,
  categories,
  bundles,
  flashSales,
  orders,
  reviews,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onAddCategory,
  onDeleteCategory,
  onUpdateOrder,
  onUpdateFlashSale,
  onAddFlashSale,
  onUpdateReviewStatus,
  promptpayId,
  onChangePromptpayId,
  setCurrentView
}: AdminPanelProps) {
  const [adminTab, setAdminTab] = useState<'dashboard' | 'products' | 'categories' | 'orders' | 'flash' | 'reviews' | 'settings'>('dashboard');

  // Product form states
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [prodTitle, setProdTitle] = useState('');
  const [prodCategory, setProdCategory] = useState(categories[0]?.name || 'Google Apps Script');
  const [prodPrice, setProdPrice] = useState(1200);
  const [prodImageUrl, setProdImageUrl] = useState('');
  const [prodVideoUrl, setProdVideoUrl] = useState(''); // Essential boss requirement!
  const [prodDescription, setProdDescription] = useState('');
  const [prodVipFree, setProdVipFree] = useState(true);
  const [prodStatus, setProdStatus] = useState<'published' | 'draft'>('published');
  const [prodFileName, setProdFileName] = useState('script-file.zip');
  const [prodFileSize, setProdFileSize] = useState('2.5 MB');

  // Flash Sale state
  const [selectedFlashSaleProd, setSelectedFlashSaleProd] = useState(products[0]?.id || '');
  const [flashPrice, setFlashPrice] = useState(1000);
  const [flashSlots, setFlashSlots] = useState(10);

  // Category state
  const [newCatName, setNewCatName] = useState('');
  const [newCatSlug, setNewCatSlug] = useState('');

  // Handle open add product
  const startAddProduct = () => {
    setIsAddingNew(true);
    setEditingProduct(null);
    setProdTitle('');
    setProdCategory(categories[0]?.name || 'Google Apps Script');
    setProdPrice(1200);
    setProdImageUrl('https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80');
    setProdVideoUrl(''); // Loop video url defaults empty so we test fallback
    setProdDescription('');
    setProdVipFree(true);
    setProdStatus('published');
    setProdFileName('script-source.zip');
    setProdFileSize('3.1 MB');
  };

  // Handle edit initialisation 
  const startEditProduct = (p: Product) => {
    setEditingProduct(p);
    setIsAddingNew(false);
    setProdTitle(p.title);
    setProdCategory(p.category);
    setProdPrice(p.price);
    setProdImageUrl(p.imageUrl);
    setProdVideoUrl(p.videoUrl || ''); // Loaded from saved record
    setProdDescription(p.description);
    setProdVipFree(p.vipDownloadFree);
    setProdStatus(p.status);
    setProdFileName(p.files[0]?.name || 'script-file.zip');
    setProdFileSize(p.files[0]?.size || '2.5 MB');
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodTitle || prodPrice <= 0) {
      alert('กรุณากรอกข้อมูลผลิตภัณท์ให้ครบถ้วน');
      return;
    }

    const payload: Product = {
      id: editingProduct ? editingProduct.id : 'prod-' + Date.now(),
      title: prodTitle,
      category: prodCategory,
      price: prodPrice,
      imageUrl: prodImageUrl,
      videoUrl: prodVideoUrl || undefined, // Mapped clearly
      description: prodDescription,
      vipDownloadFree: prodVipFree,
      downloads: editingProduct ? editingProduct.downloads : 0,
      status: prodStatus,
      files: [
        {
          name: prodFileName || 'file-setup.zip',
          size: prodFileSize || '1.5 MB',
          version: editingProduct ? editingProduct.files[0]?.version || 'v1.0' : 'v1.0',
          uploadedAt: new Date().toISOString().slice(0, 10),
          changelog: 'อัปเดตแกนแอดมินหลังบ้าน'
        }
      ]
    };

    if (editingProduct) {
      onUpdateProduct(payload);
    } else {
      onAddProduct(payload);
    }

    // Reset view
    setEditingProduct(null);
    setIsAddingNew(false);
    alert('บันทึกข้อมูลและอัปเกรดระบบจัดสินค้าสำเร็จแล้วค่ะ บอส!');
  };

  // Quick category handle
  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName) return;
    const catPayload: Category = {
      id: 'cat-' + Date.now(),
      name: newCatName,
      slug: newCatSlug || newCatName.toLowerCase().replace(/\s+/g, '-'),
      parent: '- หมวดหลัก -',
      itemCount: 0,
      order: categories.length + 1,
      iconType: 'google'
    };
    onAddCategory(catPayload);
    setNewCatName('');
    setNewCatSlug('');
    alert('สร้างหมวดหมู่ใหม่สำเร็จ!');
  };

  // Create flash sale
  const handleCreateFlashSale = (e: React.FormEvent) => {
    e.preventDefault();
    const flashProd = products.find(p => p.id === selectedFlashSaleProd);
    if (!flashProd) return;

    const fsPayload: FlashSale = {
      id: 'flash-' + Date.now(),
      productId: selectedFlashSaleProd,
      flashPrice: flashPrice,
      originalPrice: flashProd.price,
      discountPercentage: Math.round(((flashProd.price - flashPrice) / flashProd.price) * 100),
      endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      totalSlots: flashSlots,
      claimedSlots: 0,
      status: 'active'
    };
    onAddFlashSale(fsPayload);
    alert('สร้างและเผยแพร่ช่วงจำกัดเวลา Flash Sale เรียบร้อย!');
  };

  // Metrics computing
  const totalInvoicesPaid = orders.filter(o => o.status === 'paid').reduce((sum, current) => sum + current.total, 0);
  const totalPendingInvoices = orders.filter(o => o.status === 'pending').reduce((sum, current) => sum + current.total, 0);

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 font-sans flex flex-col antialiased select-none">
      
      {/* Top Navbar Header */}
      <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex justify-between items-center decoration-none sticky top-0 z-35">
        <div className="flex items-center gap-3">
          <div className="bg-rose-600 text-white p-2 rounded-xl">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-black text-white flex items-center gap-1.5">
              <span>แผงผู้ดูแลระบบ Dashboard</span>
              <span className="bg-rose-600/20 text-rose-500 text-[10px] px-2 py-0.5 rounded-full font-bold">PRO</span>
            </div>
            <p className="text-[10px] text-slate-500">จัดการสินค้า, คำสั่งซื้อ, คาสถิติ และระบบสแกนชำระเงิน</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setCurrentView('store')}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-4 py-2 rounded-xl transition"
          >
            ← ดูหน้าเว็ปสโตร์ตัวจริง
          </button>
        </div>
      </div>

      {/* Main Body Column grid layout */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Columns Navigation controls (Page 11 Layout) */}
        <div className="lg:col-span-3 space-y-2">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-1">
            <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-2 px-3">เมนูบริการหลังหลังบ้าน</span>

            <button
              onClick={() => setAdminTab('dashboard')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${
                adminTab === 'dashboard' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              สรุปแดชบอร์ด
            </button>

            <button
              onClick={() => setAdminTab('products')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${
                adminTab === 'products' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              รายการระบบและสคริปต์
            </button>

            <button
              onClick={() => setAdminTab('categories')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${
                adminTab === 'categories' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              หมวดหมู่สินค้า
            </button>

            <button
              onClick={() => setAdminTab('orders')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${
                adminTab === 'orders' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              ธุรกรรมใบสั่งซื้อสินค้า ({orders.length})
            </button>

            <button
              onClick={() => setAdminTab('flash')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${
                adminTab === 'flash' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <Zap className="w-4 h-4" />
              Flash Sale ด่วนพิเศษ
            </button>

            <button
              onClick={() => setAdminTab('reviews')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${
                adminTab === 'reviews' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              รีวิวและความเห็นของลูกค้า
            </button>

            <button
              onClick={() => setAdminTab('settings')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${
                adminTab === 'settings' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              ตั้งค่าระบบชำระเงิน / PromptPay
            </button>
          </div>

          <div className="bg-gradient-to-br from-rose-950/40 to-slate-950 p-4 border border-rose-900/30 rounded-2xl">
            <div className="flex gap-2 items-center text-rose-500 font-bold text-[10px] uppercase">
              <Crown className="w-3.5 h-3.5 fill-rose-500" />
              <span>PromptPay Config</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 leading-normal">
              เปิดเบอร์มือถือหรือบัตรประชาชนสำหรับรับเงิน PromptPay ในหน้าจ่ายสินค้า ตอนนี้ได้รับการตั้งค่าเป็น:
            </p>
            <p className="text-xs text-white font-mono mt-2 bg-slate-900 p-2 rounded-xl text-center font-bold">
              {promptpayId || 'ยังไม่ได้ตั้งค่า!!'}
            </p>
          </div>
        </div>

        {/* Right Content Panels */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* TAB 1: EXECUTIVE DASHBOARD */}
          {adminTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Stat Boxes grid widget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 block uppercase">สินค้าทั้งหมดปัจจุบัน</span>
                    <strong className="text-2xl font-black text-white mt-1 block">{products.length} หมวด</strong>
                  </div>
                  <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 block uppercase">สมาชิก VIP สมัครสะสม</span>
                    <strong className="text-2xl font-black text-white mt-1 block">1 ราย</strong>
                  </div>
                  <div className="w-10 h-10 bg-amber-500/10 text-amber-400 rounded-xl flex items-center justify-center">
                    <Crown className="w-5 h-5 fill-amber-500 text-amber-500" />
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 block uppercase">ค้างอนุมัติ/ค้างชำระ</span>
                    <strong className="text-2xl font-black text-rose-400 mt-1 block">฿{totalPendingInvoices.toLocaleString()}</strong>
                  </div>
                  <div className="w-10 h-10 bg-rose-500/10 text-rose-400 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 block uppercase">ยอดชำระสำเร็จรวม</span>
                    <strong className="text-2xl font-black text-emerald-400 mt-1 block">฿{totalInvoicesPaid.toLocaleString()}</strong>
                  </div>
                  <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Quick Transaction List */}
              <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="font-extrabold text-white text-sm">รายการคำสั่งซื้อล่าสุดในระบบหลังบ้าน</h3>
                  <button onClick={() => setAdminTab('orders')} className="text-xs font-bold text-rose-500 hover:text-rose-450">ดูทั้งหมด →</button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-500">
                        <th className="py-2">เลขอ้างอิงสลิป</th>
                        <th className="py-2">วันที่สั่ง</th>
                        <th className="py-2">ลูกค้า</th>
                        <th className="py-2">ยอดเงิน</th>
                        <th className="py-2">สิทธิ์ PromptPay</th>
                        <th className="py-2 text-right">การจัดการ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {orders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-slate-900/40">
                          <td className="py-3 font-mono font-bold text-slate-100">{ord.id}</td>
                          <td className="py-3 text-slate-400">{ord.date}</td>
                          <td className="py-3">
                            <span className="block">{ord.customerName}</span>
                            <span className="text-[10px] text-slate-500">{ord.customerEmail}</span>
                          </td>
                          <td className="py-3 text-rose-400 font-bold">฿{ord.total.toLocaleString()}</td>
                          <td className="py-3">
                            {ord.qrCodeSetup ? (
                              <span className="text-[10px] text-green-400 bg-green-500/10 px-2.5 py-0.5 rounded-full font-bold">สมบูรณ์ ({ord.promptpayId})</span>
                            ) : (
                              <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full font-bold">ไม่มีข้อมูลสแกน</span>
                            )}
                          </td>
                          <td className="py-3 text-right">
                            {ord.status === 'pending' ? (
                              <button
                                onClick={() => {
                                  onUpdateOrder({ ...ord, status: 'paid', paidAt: new Date().toISOString() });
                                  alert('ยืนยันอนุมัติคำสั่งซื้อเรียบร้อยแล้วค่ะ');
                                }}
                                className="px-3 py-1 bg-emerald-600 font-bold text-[10px] rounded hover:bg-emerald-700 text-white inline-flex items-center gap-1"
                              >
                                อนุมัติการชำระเงิน
                              </button>
                            ) : (
                              <span className="text-[10px] font-bold text-green-400">ชำระเรียบร้อย</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS CATALOG EDITOR WITH VIDEO UPGRADE (BOSS EXPLICIT REQUIREMENT) */}
          {adminTab === 'products' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-black text-white">การจัดการรายการสินค้าและระบบ</h3>
                  <p className="text-xs text-slate-400">เพิ่ม แก้ไข ลิงก์รูปภาพ รวมถึงช่องสตรีมวิดีโอ MP4 เพื่อแสดงผลวนลูป</p>
                </div>
                <button
                  onClick={startAddProduct}
                  className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  เพิ่มงานระบบใหม่
                </button>
              </div>

              {/* Product Add/Edit Form */}
              {(isAddingNew || editingProduct) && (
                <form onSubmit={handleSaveProduct} className="bg-slate-950 border border-slate-800 p-6 rounded-2xl space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <h4 className="font-bold text-slate-100 text-sm">
                      {editingProduct ? `แก้ไขสินค้า: ${editingProduct.title}` : 'กรอกข้อมูลสคริปต์ระบบตัวใหม่'}
                    </h4>
                    <button type="button" onClick={() => { setIsAddingNew(false); setEditingProduct(null); }} className="text-slate-400 hover:text-white">
                      ยกเลิก
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400">ชื่อผลิตภัณฑ์ระบบ *</label>
                      <input
                        type="text"
                        required
                        value={prodTitle}
                        onChange={(e) => setProdTitle(e.target.value)}
                        placeholder="เช่น ระบบ เช็คเวลาเรียน"
                        className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-hidden focus:ring-1 focus:ring-rose-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400">หมวดหมู่สินค้าหลัก *</label>
                      <select
                        value={prodCategory}
                        onChange={(e) => setProdCategory(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-hidden"
                      >
                        {categories.map(c => (
                          <option key={c.id} value={c.name}>{c.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400">ราคาจำหน่ายเดี่ยว (THB) *</label>
                      <input
                        type="number"
                        required
                        value={prodPrice}
                        onChange={(e) => setProdPrice(Number(e.target.value))}
                        className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-hidden"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400">ลิงก์ภาพหน้าปก (Static Standard Image) *</label>
                      <input
                        type="text"
                        required
                        value={prodImageUrl}
                        onChange={(e) => setProdImageUrl(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono"
                      />
                    </div>

                    {/* DYNAMIC VIDEO URL FIELD - THE BOSS UPGRADE REQUEST BRAND NEW COMPONENT! */}
                    <div className="space-y-1 md:col-span-2 bg-rose-950/20 p-4 border border-rose-900/35 rounded-xl">
                      <div className="flex items-center gap-1.5 text-xs text-rose-400 font-extrabold uppercase mb-1">
                        <Zap className="w-4 h-4 fill-rose-500 text-rose-500 animate-pulse" />
                        <span>ลิงก์วิดีโอพรีวิวระบบสำเร็จรูป (MP4 เท่านั้น)</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-normal mb-3">
                        ถ้าระบบไหนบอสใส่ "ลิงก์วิดีโอ (MP4)" หน้าเว็บสโตร์จะทำการประมวลผล เล่นวิดีโอแบบลูป ปิดเสียงอัตโนมัติ และซูมเข้าตอนเอาเมาส์ชี้ให้ทันที เพื่อดึงดูดใจผู้ซื้อผลงาน! ถือว่างดเว้นได้สำหรับผลิตภัณฑ์ที่เป็นแบบภาพพรีวิวธรรมดา
                      </p>
                      
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="เช่น https://assets.mixkit.co/videos/preview/your-screencast.mp4"
                          value={prodVideoUrl}
                          onChange={(e) => setProdVideoUrl(e.target.value)}
                          className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono focus:outline-hidden placeholder-slate-600 focus:ring-1 focus:ring-rose-500"
                        />
                        {prodVideoUrl && (
                          <button
                            type="button"
                            onClick={() => setProdVideoUrl('')}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-400 px-3 py-2 rounded-xl text-xs font-bold"
                          >
                            ล้างค่า
                          </button>
                        )}
                      </div>
                      
                      {prodVideoUrl && (
                        <div className="mt-3 text-[10px] text-green-400 font-semibold flex items-center gap-1.5 bg-green-950/20 p-2 border border-green-900/30 rounded-lg">
                          <CheckCircle2 className="w-3.5 h-3.5" /> 
                          ระบบตรวจพบที่อยู่วิดีโอ: แอนิเมชั่นจะทำงานทันทีบนหน้าร้านค้าเมื่อเซฟตัวนี้!
                        </div>
                      )}
                    </div>

                    <div className="space-y-1 md:col-span-2">
                      <label className="text-[11px] font-bold text-slate-400">คำอธิบายงานระบบโดยสรุป *</label>
                      <textarea
                        required
                        value={prodDescription}
                        onChange={(e) => setProdDescription(e.target.value)}
                        placeholder="เขียนขอบเขตการทำงาน ฟิลเจอร์ของแอนดรอยด์สคริปต์..."
                        className="w-full text-sm p-3 bg-slate-900 border border-slate-800 rounded-xl text-white h-24 focus:outline-hidden"
                      ></textarea>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400">สถานะ VIP มีสิทธิ์โคลนฟรีไหม</label>
                      <div className="flex gap-4 pt-2">
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                          <input
                            type="radio"
                            checked={prodVipFree === true}
                            onChange={() => setProdVipFree(true)}
                            className="text-rose-500 accent-rose-500"
                          />
                          <span>VIP โหลดฟรี (FREE FOR VIP)</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                          <input
                            type="radio"
                            checked={prodVipFree === false}
                            onChange={() => setProdVipFree(false)}
                            className="text-rose-500 accent-rose-500"
                          />
                          <span>ขายเดี่ยวเท่านั้น (ONLY SALE)</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400">สถานะเผยแพร่หน้าสโตร์</label>
                      <select
                        value={prodStatus}
                        onChange={(e) => setProdStatus(e.target.value as 'published' | 'draft')}
                        className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-hidden"
                      >
                        <option value="published">เผยแพร่ทันที (Published)</option>
                        <option value="draft">บันทึกแบบร่างก่อน (Draft)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400">ชื่อไฟล์ zip หรือไฟล์ทางระบบดิจิทัล</label>
                      <input
                        type="text"
                        value={prodFileName}
                        onChange={(e) => setProdFileName(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400">ขนาดความจำไฟล์ดิจิทัล</label>
                      <input
                        type="text"
                        value={prodFileSize}
                        onChange={(e) => setProdFileSize(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white animate-pulse"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3">
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5"
                    >
                      <Save className="w-4 h-4" /> บันทึกผลิตภัณฑ์
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsAddingNew(false); setEditingProduct(null); }}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs px-5 py-2.5 rounded-xl transition"
                    >
                      ยกเลิก
                    </button>
                  </div>
                </form>
              )}

              {/* Products master tables representation */}
              <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="p-4">ภาพพรีวิว/วิดีโอ</th>
                        <th className="p-4">ชื่อสินค้า</th>
                        <th className="p-4">หมวดหมู่</th>
                        <th className="p-4">ราคาเดี่ยว</th>
                        <th className="p-4">สิทธิ VIP</th>
                        <th className="p-4">สถานะ</th>
                        <th className="p-4 text-right">แก้ไข/ยกเลิก</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {products.map((p) => {
                        const hasVideo = !!p.videoUrl;

                        return (
                          <tr key={p.id} className="hover:bg-slate-900/40 transition">
                            <td className="p-4">
                              <div className="w-16 h-10 rounded-lg overflow-hidden bg-slate-900 border border-slate-800 relative">
                                {hasVideo ? (
                                  <div className="w-full h-full bg-slate-950 text-slate-50 relative">
                                    <video src={p.videoUrl} className="w-full h-full object-cover" muted />
                                    <span className="absolute bottom-0 right-0 bg-red-600 text-[6px] text-white px-0.5 rounded-xs tracking-tight">MP4</span>
                                  </div>
                                ) : (
                                  <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                                )}
                              </div>
                            </td>
                            <td className="p-4 font-bold text-white max-w-xs truncate">
                              <div>{p.title}</div>
                              {hasVideo && (
                                <span className="text-[9px] text-rose-500 font-bold block mt-0.5">⭐ Auto-Detect loop active</span>
                              )}
                            </td>
                            <td className="p-4 text-slate-400">{p.category}</td>
                            <td className="p-4 text-rose-400 font-bold">฿{p.price.toLocaleString()}</td>
                            <td className="p-4">
                              {p.vipDownloadFree ? (
                                <span className="text-[9px] bg-amber-500/10 text-amber-500 border border-amber-500/30 px-2 py-0.5 rounded font-extrabold uppercase">VIP ฟรี</span>
                              ) : (
                                <span className="text-[9px] bg-slate-800 text-slate-500 px-2 py-0.5 rounded font-semibold whitespace-nowrap">ขายปกติ</span>
                              )}
                            </td>
                            <td className="p-4">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${p.status === 'published' ? 'bg-green-500/10 text-green-400' : 'bg-slate-800 text-slate-400'}`}>
                                {p.status === 'published' ? 'เผยแพร่' : 'ร่างแบบ'}
                              </span>
                            </td>
                            <td className="p-4 text-right space-x-1 whitespace-nowrap">
                              <button
                                onClick={() => startEditProduct(p)}
                                className="p-1 px-2.5 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 font-bold transition text-[10px] inline-flex items-center gap-1"
                              >
                                <Edit className="w-3 h-3" /> แก้ไข
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm('คุณแน่ใจว่าต้องการลบสินค้าตัวนี้จากระบบใช่ไหม บอส?')) {
                                    onDeleteProduct(p.id);
                                  }
                                }}
                                className="p-1 px-2 text-rose-500 hover:text-rose-600 hover:bg-rose-500/10 rounded-lg transition"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES MANAGER */}
          {adminTab === 'categories' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Form creator */}
                <div className="md:col-span-5 bg-slate-950 border border-slate-800 p-5 rounded-2xl h-fit">
                  <h3 className="font-bold text-slate-100 text-sm border-b border-slate-800 pb-2 mb-4">เพิ่มหมวดหมู่ใหม่</h3>
                  
                  <form onSubmit={handleCreateCategory} className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400">ชื่อหมวดหมู่ผลิตภัณฑ์ *</label>
                      <input
                        type="text"
                        required
                        placeholder="เช่น PHP Scripts"
                        value={newCatName}
                        onChange={(e) => setNewCatName(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-hidden"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400">Slug สำหรับ URL (ทางเลือก)</label>
                      <input
                        type="text"
                        placeholder="เช่น php-scripts"
                        value={newCatSlug}
                        onChange={(e) => setNewCatSlug(e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-hidden"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-2 rounded-xl transition uppercase"
                    >
                      บันทึกหมวดหมู่
                    </button>
                  </form>
                </div>

                {/* Categories Table View */}
                <div className="md:col-span-7 bg-slate-950 border border-slate-800 p-5 rounded-2xl">
                  <h3 className="font-bold text-slate-100 text-sm border-b border-slate-800 pb-2 mb-4">รายการทั้งหมด ({categories.length})</h3>
                  
                  <div className="space-y-2">
                    {categories.map((c) => {
                      const relativeProductsCount = products.filter(p => p.category === c.name).length;
                      return (
                        <div key={c.id} className="bg-slate-900/50 p-3 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                          <div>
                            <span className="font-bold text-white block">{c.name}</span>
                            <span className="text-[10px] text-slate-500 font-mono italic">Slug: /{c.slug}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-bold text-slate-400">{relativeProductsCount} สินค้า</span>
                            <button
                              onClick={() => onDeleteCategory(c.id)}
                              className="text-rose-500 hover:text-rose-600 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: ORDERS TRACER LIST */}
          {adminTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="text-lg font-black text-white">ประวัติธุรกรรมซื้อขายระบบสำเร็จรูปทั้งหมด</h3>
              
              <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden p-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left text-slate-300">
                    <thead className="text-slate-500 border-b border-slate-800">
                      <tr>
                        <th className="py-2.5 px-2">อ้างอิงสลิป</th>
                        <th className="py-2.5 px-2">ข้อมูลลูกค้า</th>
                        <th className="py-2.5 px-2">ยอดสั่งสินค้า</th>
                        <th className="py-2.5 px-2">จ่ายผ่าน</th>
                        <th className="py-2.5 px-2">สถานะสัจจะ</th>
                        <th className="py-2.5 px-2 text-right">การจัดการ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {orders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-slate-900/40">
                          <td className="py-3 px-2">
                            <strong className="font-mono text-white block">{ord.id}</strong>
                            <span className="text-[10px] text-slate-500">{ord.date}</span>
                          </td>
                          <td className="py-3 px-2">
                            <span className="font-bold text-slate-300 block">{ord.customerName}</span>
                            <span className="text-[10px] text-slate-500 block">{ord.customerEmail}</span>
                          </td>
                          <td className="py-3 px-2 text-rose-400 font-bold">฿{ord.total.toLocaleString()}</td>
                          <td className="py-3 px-2 uppercase font-mono text-slate-400">{ord.paymentMethod}</td>
                          <td className="py-3 px-2">
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${ord.status === 'paid' ? 'bg-green-500/10 text-green-400' : 'bg-amber-500/10 text-amber-500'}`}>
                              {ord.status === 'paid' ? 'จ่ายครบถ้วน' : 'รอชำระ'}
                            </span>
                          </td>
                          <td className="py-3 px-2 text-right">
                            {ord.status === 'pending' ? (
                              <button
                                onClick={() => {
                                  onUpdateOrder({ ...ord, status: 'paid', paidAt: new Date().toISOString() });
                                  alert('อนุมัติการสั่งซื้อแล้ว!');
                                }}
                                className="px-2 py-1 bg-green-600 hover:bg-green-700 text-white rounded font-bold text-[9px]"
                              >
                                รับเงินเข้าบัญชี
                              </button>
                            ) : (
                              <span className="text-[10px] text-slate-500 font-bold">จัดส่งไฟล์แล้ว</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: FLASH SALE CONFIG */}
          {adminTab === 'flash' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-fade-in">
              <div className="md:col-span-4 bg-slate-950 border border-slate-800 p-5 rounded-2xl">
                <h3 className="font-bold text-slate-100 text-sm border-b border-slate-800 pb-2 mb-4">สร้างหรือตั้งเวลา Flash Sale</h3>
                
                <form onSubmit={handleCreateFlashSale} className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400">เลือกสินค้าเข้าร่วมด่วน: *</label>
                    <select
                      value={selectedFlashSaleProd}
                      onChange={(e) => {
                        setSelectedFlashSaleProd(e.target.value);
                        const match = products.find(p => p.id === e.target.value);
                        if (match) setFlashPrice(Math.round(match.price * 0.8));
                      }}
                      className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-hidden"
                    >
                      {products.map(p => (
                        <option key={p.id} value={p.id}>{p.title} (ปกติ ฿{p.price})</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400">ราคา Flash Sale (THB) *</label>
                    <input
                      type="number"
                      required
                      value={flashPrice}
                      onChange={(e) => setFlashPrice(Number(e.target.value))}
                      className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-hidden"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400">จำนวนโควตาสิทธิสูงสุด *</label>
                    <input
                      type="number"
                      required
                      value={flashSlots}
                      onChange={(e) => setFlashSlots(Number(e.target.value))}
                      className="w-full text-xs p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-hidden"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition"
                  >
                    เปิดแคมเปญ Flash Sale 🔥
                  </button>
                </form>
              </div>

              <div className="md:col-span-8 bg-slate-950 border border-slate-800 p-5 rounded-2xl">
                <h3 className="font-bold text-slate-100 text-sm border-b border-slate-800 pb-2 mb-4">รายการโปรโมชั่นที่เปิดค้างอยู่</h3>
                
                <div className="space-y-3">
                  {flashSales.map((fs) => {
                    const relativeProd = products.find(p => p.id === fs.productId);
                    if (!relativeProd) return null;

                    return (
                      <div key={fs.id} className="bg-slate-900 p-4 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                        <div className="space-y-1">
                          <strong className="font-bold text-white block">{relativeProd.title}</strong>
                          <span className="text-[10px] text-rose-400 block font-bold">ราคาพิเศษ ฿{fs.flashPrice} (ประหยัด {fs.discountPercentage}%)</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-[10px] bg-rose-500/20 text-rose-500 font-bold px-3 py-1 rounded-full uppercase">สถานะ: {fs.status}</span>
                          <button
                            onClick={() => {
                              onUpdateFlashSale({ ...fs, status: fs.status === 'active' ? 'inactive' : 'active' });
                              alert('อัปเดตสเตตัส Flash Sale ด่วนเรียบร้อย');
                            }}
                            className="text-xs font-bold text-slate-400 hover:text-white"
                          >
                            สลับสเตตัส
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: CUSTOMER REVIEWS MODERATION */}
          {adminTab === 'reviews' && (
            <div className="space-y-6">
              <h3 className="text-lg font-black text-white">การตรวจสอบและอนุมัติรีวิวจากลูกค้า</h3>
              
              <div className="space-y-3 animate-fade-in">
                {reviews.length === 0 ? (
                  <p className="text-center py-6 text-slate-500 text-xs">ปัจจุบันไม่มีประวัติตัวตนความเห็นค้างไว้</p>
                ) : (
                  reviews.map((rev) => (
                    <div key={rev.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
                      <div className="flex justify-between items-start border-b border-slate-850 pb-2.5">
                        <div>
                          <span className="text-xs text-rose-400 font-bold block">{rev.customerName}</span>
                          <span className="text-[10px] text-slate-500">ระบบที่เขียนรีวิว: <strong>{rev.productName}</strong></span>
                        </div>
                        <span className="text-xs text-amber-400 font-bold font-mono">คะแนนดาว: {'⭐'.repeat(rev.rating)}</span>
                      </div>
                      
                      <p className="text-xs text-slate-300 italic">" {rev.comment} "</p>

                      <div className="flex justify-between items-center text-[10px] pt-1 pt-2">
                        <span className="text-slate-500">{rev.date}</span>
                        <div className="flex gap-2 font-bold">
                          {rev.status === 'pending' ? (
                            <>
                              <button
                                onClick={() => onUpdateReviewStatus(rev.id, 'approved')}
                                className="px-3 py-1 bg-green-600 text-white rounded"
                              >
                                อนุมัติเผยแพร่
                              </button>
                              <button
                                onClick={() => onUpdateReviewStatus(rev.id, 'rejected')}
                                className="px-3 py-1 bg-red-600/30 text-rose-500 rounded"
                              >
                                ปฏิเสธ
                              </button>
                            </>
                          ) : (
                            <span className="text-green-400">สถานะ: {rev.status}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 7: PAYMENT SET_UP (PROMPTPAY CONFIG SCREEN) */}
          {adminTab === 'settings' && (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-5 animate-fade-in">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="font-extrabold text-white text-base">การจัดการระบบรับชำระเงินและสแกน</h3>
                <p className="text-xs text-slate-400 mt-1">ตั้งค่าเบอร์พร้อมเพย์ (เลขประชากร หรือเบอร์มือถือ) เพื่อให้ระบบหน้าบ้าน generate QR code จำลองให้ลูกค้าชำระเงินได้ทันที</p>
              </div>

              <div className="space-y-1.5 max-w-md">
                <label className="text-xs font-bold text-slate-400 block">เบอร์โทรศัพท์มือถือ หรือ เลขประจำตัวผู้เสียภาษี (PromptPay ID) *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={promptpayId}
                    onChange={(e) => onChangePromptpayId(e.target.value)}
                    placeholder="เช่น 0812345678"
                    className="flex-1 text-xs p-3 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono font-bold placeholder-slate-600 focus:outline-hidden"
                  />
                  <button
                    onClick={() => {
                      if (!promptpayId) return;
                      alert('บันทึก PromptPay ข้อมูลใหม่เรียบร้อยแล้วค่ะ! ลูกค้าสามารถชำระเงินแบบไดนามิกได้ทันที');
                    }}
                    className="px-4 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs rounded-xl transition uppercase"
                  >
                    เซฟข้อมูล
                  </button>
                </div>
                <p className="text-[10px] text-slate-500 mt-1 select-all">คีย์ค่า: ใช้ข้อมูลสิบหลักในสเกลทางการเงินจริงได้เลย</p>
              </div>

              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-slate-300">ตัวอย่างการจำลอง (Dynamic Preview):</h4>
                <p className="text-[11px] text-slate-400">เมื่อสลัก PromptPay ของท่านเข้าไปแล้ว ลูกค้าคนต่อไปจะสวมใส่ QR แบบนี้ลงสต๊อกสินค้า:</p>
                <div className="w-28 h-28 bg-white p-2 rounded-lg mx-auto md:mx-0 mt-2">
                  <img src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=promptpay://${promptpayId || '0812345678'}/100`} alt="Test promptpay qr" className="w-full h-full" />
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
