import React, { useState } from 'react';
import { 
  User, 
  ShoppingBag, 
  DownloadCloud, 
  Coins, 
  Crown, 
  Megaphone, 
  Star, 
  Undo2, 
  Lock, 
  LogOut, 
  FolderHeart,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  FileDown
} from 'lucide-react';
import { Order, Product } from '../types';

interface UserDashboardProps {
  currentUser: { email: string; name: string; isVip: boolean; points: number };
  orders: Order[];
  products: Product[];
  setVipStatus: (isVip: boolean) => void;
  setCurrentView: (view: 'store' | 'admin' | 'user') => void;
}

export default function UserDashboard({
  currentUser,
  orders,
  products,
  setVipStatus,
  setCurrentView
}: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'downloads' | 'points' | 'affiliate'>('profile');

  // Filter orders matching customer
  const userOrders = orders; // Assume for prototype all orders are displayed

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 antialiased font-sans">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back and breadcrumb path */}
        <div className="flex justify-between items-center mb-6">
          <button 
            onClick={() => setCurrentView('store')}
            className="text-xs font-bold text-slate-600 hover:text-rose-600 flex items-center gap-1 bg-white border border-slate-200 px-3.5 py-1.5 rounded-xl transition shadow-xs"
          >
            ← กลับหน้าหลักร้านค้า
          </button>
          
          <span className="text-xs text-slate-400">
            หน้าร้านค้า / บัญชีสมาชิก / <strong className="text-slate-700 font-bold uppercase">{activeTab}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Vertical Navigation Menu Panel (Pages 9-10) */}
          <div className="lg:col-span-3 bg-white border border-slate-200 rounded-3xl p-5 space-y-6 shadow-xs text-center lg:text-left">
            {/* Avatar block with status */}
            <div className="space-y-3">
              <div className="w-16 h-16 bg-rose-600 font-black text-white rounded-full mx-auto lg:mx-0 flex items-center justify-center text-xl shadow-md uppercase">
                {currentUser.name.slice(0, 1)}
              </div>
              <div className="leading-tight">
                <h4 className="font-extrabold text-slate-900 text-sm flex items-center justify-center lg:justify-start gap-1">
                  {currentUser.name} 👏
                </h4>
                <p className="text-[11px] text-slate-400 font-medium">{currentUser.email}</p>
                <p className="text-[10px] text-rose-500 font-mono font-bold">@member_account</p>
              </div>

              <div className="pt-2 flex justify-center lg:justify-start">
                {currentUser.isVip ? (
                  <span className="text-[10px] bg-amber-500/20 text-amber-600 font-black px-3 py-1 rounded-full uppercase tracking-wide flex items-center gap-1.5 border border-amber-500/30">
                    <Crown className="w-3.5 h-3.5 fill-amber-500" />
                    STATUS: VIP MEMBER
                  </span>
                ) : (
                  <button 
                    onClick={() => {
                      setVipStatus(true);
                      alert('สมัครสมาชิก VIP สำเร็จ!');
                    }}
                    className="text-[10px] bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 font-black px-3 py-1 rounded-full uppercase tracking-wide flex items-center gap-1 border border-slate-200"
                  >
                    <Crown className="w-3.5 h-3.5 text-slate-400" />
                    สมัคร VIP เพื่อรับลิงก์ฟรี
                  </button>
                )}
              </div>
            </div>

            {/* Sidebar menu entries matching screenshots */}
            <div className="space-y-1 text-left pt-4 border-t border-slate-150">
              <button 
                onClick={() => setActiveTab('profile')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${activeTab === 'profile' ? 'bg-rose-50 text-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <User className="w-4 h-4" />
                หน้าสมาชิกหลัก
              </button>

              <button 
                onClick={() => setActiveTab('orders')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${activeTab === 'orders' ? 'bg-rose-50 text-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <ShoppingBag className="w-4 h-4" />
                คำสั่งซื้อของฉัน
              </button>

              <button 
                onClick={() => setActiveTab('downloads')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${activeTab === 'downloads' ? 'bg-rose-50 text-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <DownloadCloud className="w-4 h-4" />
                สินค้าที่ดาวน์โหลดได้
              </button>

              <button 
                onClick={() => setActiveTab('points')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${activeTab === 'points' ? 'bg-rose-50 text-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <Coins className="w-4 h-4" />
                แต้มสะสม ({currentUser.points})
              </button>

              <button 
                onClick={() => setActiveTab('affiliate')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 ${activeTab === 'affiliate' ? 'bg-rose-50 text-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <Megaphone className="w-4 h-4" />
                ระบบแนะนำ Affiliate
              </button>

              <button 
                onClick={() => setCurrentView('store')}
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 pt-6"
              >
                <LogOut className="w-4 h-4" />
                กลับไปเลือกสินค้า
              </button>
            </div>
          </div>

          {/* Right Area dashboard main viewport details */}
          <div className="lg:col-span-9 space-y-6">
            {/* Tab 1: Profile Main (Overview stats from Page 9) */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                {/* Greeting display */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative overflow-hidden">
                  <div className="space-y-1">
                    <h2 className="text-xl font-black text-slate-900">ยินดีต้อนรับกลับเข้ามาค่ะ 🎉</h2>
                    <p className="text-xs text-slate-400">ควบคุมงานระบบ ค้นพบสคริปต์ไอเดีย และอัปเกรดชีวิตการเซ็ตระบบของคุณ</p>
                  </div>
                  
                  <div className="flex items-center gap-3 bg-amber-50 px-4 py-2 rounded-xl border border-amber-200 text-xs font-extrabold text-amber-700">
                    <Coins className="w-4 h-4 fill-amber-500 text-amber-500 animate-spin" />
                    <span>คะแนนสะสมของคุณ: 1,200 แต้ม</span>
                  </div>
                </div>

                {/* VIP Promotion card in panel */}
                {!currentUser.isVip && (
                  <div className="bg-gradient-to-tr from-slate-950 to-slate-800 text-white rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-850 shadow-xs">
                    <div className="space-y-1.5 flex-1">
                      <div className="inline-flex items-center gap-1 text-[10px] bg-amber-500 text-slate-950 font-black px-2 py-0.5 rounded-md">
                        <Crown className="w-3 h-3 fill-slate-950" /> PREMIUM OFFER
                      </div>
                      <h3 className="font-extrabold text-base">สมัครสมาชิก NSr’Digital VIP รายปีเพื่อรับสิทธิ์โหลดฟรี!</h3>
                      <p className="text-xs text-slate-400 leading-normal max-w-lg">เพิ่มความเหนือชั้นให้งานโค้ดของคุณ สมัครสมาชิกระดับพรีเมียม ปลดล็อกดาวน์โหลดไฟล์ zip สตรีมฟรีทุกระบบทันทีโดยไม่มีขั้นตอนใดขัดขวาง</p>
                    </div>

                    <button 
                      onClick={() => {
                        setVipStatus(true);
                        alert('อัปเดตสมาชิก VIP สำเร็จ!');
                      }}
                      className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs rounded-xl tracking-wide transition shadow-sm"
                    >
                      สมัคร VIP เพียง ฿1,900/ปี
                    </button>
                  </div>
                )}

                {/* Quick stats buttons matching Page 9 */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div onClick={() => setCurrentView('store')} className="bg-white border border-slate-200 p-5 rounded-2xl text-center space-y-2 hover:border-rose-400 cursor-pointer shadow-2xs transition">
                    <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl mx-auto flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-slate-800 text-xs block">เลือกซื้อสินค้า</span>
                  </div>

                  <div onClick={() => setActiveTab('downloads')} className="bg-white border border-slate-200 p-5 rounded-2xl text-center space-y-2 hover:border-rose-400 cursor-pointer shadow-2xs transition">
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl mx-auto flex items-center justify-center">
                      <DownloadCloud className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-slate-800 text-xs block">ดาวน์โหลดสคริปต์</span>
                  </div>

                  <div onClick={() => setActiveTab('affiliate')} className="bg-white border border-slate-200 p-5 rounded-2xl text-center space-y-2 hover:border-rose-400 cursor-pointer shadow-2xs transition">
                    <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl mx-auto flex items-center justify-center">
                      <Megaphone className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-slate-800 text-xs block">Affiliate</span>
                  </div>

                  <div onClick={() => alert('เปิดใช้การยืนยันตน 2FA บนมือถือเรียบร้อยแล้ว')} className="bg-white border border-slate-200 p-5 rounded-2xl text-center space-y-2 hover:border-rose-400 cursor-pointer shadow-2xs transition">
                    <div className="w-10 h-10 bg-sky-50 text-sky-600 rounded-xl mx-auto flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-slate-800 text-xs block">เปิด 2FA เพื่อความปลอดภัย</span>
                  </div>
                </div>

                {/* Latest orders recap table */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h3 className="font-extrabold text-slate-900 text-sm">ประวัติคําสั่งซื้อล่าสุด</h3>
                    <button onClick={() => setActiveTab('orders')} className="text-xs font-bold text-rose-600 hover:text-rose-700">ดูทั้งหมด →</button>
                  </div>

                  {userOrders.length === 0 ? (
                    <div className="text-center py-6 text-slate-400 text-xs">คุณยังไม่มีประวัติการส่งซื้อสินค้ากับเราเลยในปัจจุบัน</div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="text-slate-400 font-bold border-b border-slate-100 pb-2">
                            <th className="py-2.5">เลขที่คำสั่งซื้อ</th>
                            <th className="py-2.5">วันที่ส่งมอบ</th>
                            <th className="py-2.5">ยอดจ่าย</th>
                            <th className="py-2.5">สถานะ</th>
                            <th className="py-2.5 text-right">การรับไฟล์</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {userOrders.slice(0, 3).map((ord) => (
                            <tr key={ord.id} className="text-slate-700 font-semibold">
                              <td className="py-3.5 font-mono font-bold text-slate-800">{ord.id}</td>
                              <td className="py-3.5">{ord.date}</td>
                              <td className="py-3.5 text-rose-500 font-bold">฿{ord.total.toLocaleString()}</td>
                              <td className="py-3.5">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${ord.status === 'paid' ? 'bg-green-150 text-green-700' : 'bg-amber-150 text-amber-700'}`}>
                                  {ord.status === 'paid' ? 'ชำระแล้ว' : 'รอชำระเงิน'}
                                </span>
                              </td>
                              <td className="py-3.5 text-right">
                                {ord.status === 'paid' ? (
                                  <button onClick={() => setActiveTab('downloads')} className="text-[11px] font-bold text-rose-600 hover:underline flex items-center gap-1 justify-end">
                                    <DownloadCloud className="w-3.5 h-3.5" /> รับไฟล์สคริปต์
                                  </button>
                                ) : (
                                  <span className="text-slate-400 text-[10px] select-all">รอชำระ</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tab 2: Orders View detail */}
            {activeTab === 'orders' && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="font-extrabold text-slate-900 text-base">คำสั่งซื้อทั้งหมดของคุณ ({userOrders.length})</h3>
                  <p className="text-xs text-slate-400 mt-1">ประวัติการชำระเงิน ตรวจวัดยอดเงิน และเอกสารใบเสร็จคลาวด์ทั้งหมดสำเร็จ</p>
                </div>

                <div className="space-y-4">
                  {userOrders.map((ord) => (
                    <div key={ord.id} className="border border-slate-200 p-5 rounded-2xl space-y-3">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 border-b border-slate-100 pb-3 text-xs">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 block uppercase">เลขอ้างอิงสลิปกระเป๋าเงิน</span>
                          <strong className="font-mono font-black text-slate-800 text-sm">{ord.id}</strong>
                        </div>
                        <div className="sm:text-right">
                          <span className="text-[10px] font-bold text-slate-400 block uppercase">วันที่สั่งซื้อสตรีม</span>
                          <span className="font-medium text-slate-600">{ord.date}</span>
                        </div>
                      </div>

                      <div className="space-y-1.5 pt-1">
                        {ord.items.map((it, i) => (
                          <div key={i} className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-800">{it.name}</span>
                            <span className="font-bold text-rose-500">฿{it.price.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-baseline pt-2 border-t border-slate-100 text-xs font-bold text-slate-700">
                        <div className="flex items-center gap-2">
                          <span>รวมทั้งสิ้น: <strong className="text-rose-600 text-sm">฿{ord.total.toLocaleString()}</strong></span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] uppercase ${ord.status === 'paid' ? 'bg-green-150 text-green-700' : 'bg-amber-150 text-amber-700'}`}>
                            {ord.status === 'paid' ? 'ชำระแล้ว' : 'รอตรวจสอบ'}
                          </span>
                        </div>

                        {ord.status === 'paid' && (
                          <button
                            onClick={() => {
                              alert(`กำลังจำลองเปิดดูใบเสร็จสรุปงานความปลอดภัย PDF สำหรับรายการ: ${ord.invoiceId}`);
                            }}
                            className="text-[10px] text-indigo-600 hover:underline flex items-center gap-1"
                          >
                            <FileDown className="w-3.5 h-3.5" /> ใบเสร็จ {ord.invoiceId}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Downloads list */}
            {activeTab === 'downloads' && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-6">
                <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">ระบบดาวน์โหลดตัวผลิตภัณฑ์</h3>
                    <p className="text-xs text-slate-400 mt-1">สิทธิ์ในการเลือกดึงไฟล์สคริปต์ zip และซอฟต์แวร์ที่ซื้อสำเร็จ</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Provide physical loops for products with authorized status */}
                  {products.map((p) => {
                    const hasAccess = currentUser.isVip || userOrders.some(ord => ord.status === 'paid' && ord.items.some(i => i.name === p.title));
                    
                    return (
                      <div key={p.id} className="border border-slate-200 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <img src={p.imageUrl} alt={p.title} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                          <div>
                            <span className="text-[9px] bg-slate-100 text-slate-500 px-2.5 py-0.5 rounded-full uppercase font-bold">{p.category}</span>
                            <h4 className="font-extrabold text-slate-900 text-xs mt-1 block">{p.title}</h4>
                            <p className="text-[10px] text-slate-400 mt-1 leading-normal max-w-sm">
                              {hasAccess ? 'ตรวจสอบความสมบูรณ์และดาวน์โหลดไฟล์ zip ล่าสุดได้ทันทีครับ' : 'ต้องการประดับฐานสมาชิก VIP หรือชำระเงินสำหรับสินค้าตัวนี้เพื่อเปิดสิทธิ์การเข้าถึง'}
                            </p>
                          </div>
                        </div>

                        <div>
                          {hasAccess ? (
                            <div className="space-y-1.5">
                              {p.files.map((file, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => alert(`ดำเนินการบีบอัดและส่งยอดดาวน์โหลดสำเร็จ: ${file.name}`)}
                                  className="w-full px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 justify-center"
                                >
                                  <DownloadCloud className="w-4 h-4 animate-bounce" />
                                  <span>ดาวน์โหลด {file.name}</span>
                                </button>
                              ))}
                            </div>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-400 rounded-xl text-xs font-bold pointer-events-none">
                              <Lock className="w-3.5 h-3.5" /> ล็อกสิทธิ์เข้าถึง
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab 4: Points */}
            {activeTab === 'points' && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-6">
                <div className="text-center space-y-2 max-w-sm mx-auto">
                  <div className="w-16 h-16 bg-amber-50 rounded-full mx-auto flex items-center justify-center border border-amber-200">
                    <Coins className="w-8 h-8 text-amber-500 fill-amber-500" />
                  </div>
                  <h3 className="font-black text-slate-900 text-base">ระบบสะสมสมารท์พอยท์</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    ทุกการชำระเงินซื้อระบบสำเร็จหรือสคริปต์ จะได้รับแต้มเพื่อนำไปแลกถอดสูตรเป็นโค้ดส่วนลดและของประดับของขวัญพิเศษ
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex justify-between items-center max-w-lg mx-auto">
                  <div>
                    <span className="text-xs text-slate-400 font-bold block">พอยท์ที่รองรับปัจจุบัน</span>
                    <strong className="text-3xl font-black text-amber-500">1,200 <span className="text-xs text-slate-500 font-normal">แต้ม</span></strong>
                  </div>
                  <button onClick={() => alert('ยังไม่มีรายการของรางวัลแจกสิทธิ์พิเศษเสริมในสัปดาห์นี้ค่ะ')} className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800">
                    รับคูปองแลกแต้ม
                  </button>
                </div>
              </div>
            )}

            {/* Tab 5: Affiliate System */}
            {activeTab === 'affiliate' && (
              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="font-extrabold text-slate-900 text-base">ระบบหน้าบ้านแนะนำสิทธิ์ (Affiliate)</h3>
                  <p className="text-xs text-slate-400 mt-1">รับส่วนแบ่งคอมมิชชันค่าคอมมิชชัน 10% จากการชำระเงินของเจ้าของระบบที่คุณแนะนำให้</p>
                </div>

                <div className="space-y-4">
                  <div className="bg-rose-50 border border-rose-100 rounded-2xl p-5 space-y-2">
                    <span className="text-xs font-bold text-rose-500 block">ลิงก์แนะนำของคุณ:</span>
                    <input
                      type="text"
                      readOnly
                      value="https://nsrdigitalstore.mock/affiliate?ref=admin"
                      className="w-full p-2.5 bg-white border border-rose-200 rounded-xl text-xs font-mono font-bold text-slate-600 focus:outline-hidden"
                    />
                    <button onClick={() => alert('คัดลอกลิงก์พันธมิตรสำเร็จ!')} className="text-xs font-bold text-rose-600 hover:underline">คัดลอกลิงก์แนะนำ</button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                      <span className="text-[10px] text-slate-400 font-bold block uppercase">จำนวนที่คลิก</span>
                      <strong className="text-lg font-black text-slate-800 block mt-1">0 ครั้ง</strong>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                      <span className="text-[10px] text-slate-400 font-bold block uppercase">ผู้ซื้อผ่านลิงก์</span>
                      <strong className="text-lg font-black text-slate-800 block mt-1">0 ราย</strong>
                    </div>
                    <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                      <span className="text-[10px] text-slate-400 font-bold block uppercase">ส่วนแบ่งที่ได้รับ</span>
                      <strong className="text-lg font-black text-rose-600 block mt-1">฿0.00</strong>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
