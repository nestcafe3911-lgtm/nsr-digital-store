import { Category, Product, ProductBundle, VipPlan, Order, ProductReview, FlashSale } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'PHP Scripts',
    slug: 'php-scripts',
    parent: '- หมวดหลัก -',
    itemCount: 0,
    order: 1,
    iconType: 'php'
  },
  {
    id: 'cat-2',
    name: 'Google Apps Script',
    slug: 'google-apps-script',
    parent: '- หมวดหลัก -',
    itemCount: 4,
    order: 2,
    iconType: 'google'
  },
  {
    id: 'cat-3',
    name: 'Excel Macros',
    slug: 'excel-macros',
    parent: '- หมวดหลัก -',
    itemCount: 0,
    order: 3,
    iconType: 'excel'
  },
  {
    id: 'cat-4',
    name: 'Templates',
    slug: 'templates',
    parent: '- หมวดหลัก -',
    itemCount: 0,
    order: 4,
    iconType: 'template'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-4',
    title: 'ระบบ e-Office',
    category: 'Google Apps Script',
    price: 1200,
    // Provide a video for auto-detect by default to show off the loop with autostart
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dashboard-analytics-screen-with-graphs-close-up-34283-large.mp4',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    description: 'ระบบสำนักงานอิเล็กทรอนิกส์ จัดการสารบรรณ จัดส่งไฟล์เอกสาร สรุปรายงาน ส่งอีเมลแจ้งเตือน รองรับการเชื่อมต่อ Line Notify บันทึกพัสดุรับเข้าออกผ่านระบบคลาวด์',
    vipDownloadFree: true,
    downloads: 10,
    status: 'published',
    files: [
      {
        name: 'Screenshot 2026-04-15 132843.png',
        size: '273.31 KB',
        version: 'v1.0',
        uploadedAt: '2026-04-15',
        changelog: '- เพิ่มระบบแจ้งเตือนผ่านไลน์\n- ปรับปรุง UI หน้าหลัก'
      }
    ]
  },
  {
    id: 'prod-1',
    title: 'ระบบบริหารงานพัสดุ',
    category: 'Google Apps Script',
    price: 1500,
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
    // Video is undefined for fallback testing
    description: 'ระบบเบิกจ่ายและจัดการคลังพัสดุแบบเรียลไทม์ คำนวณสต็อกอัตโนมัติ สแกนบาร์โค้ด และสร้าง QR Code ใบเบิกพัสดุได้จาก Google Sheets',
    vipDownloadFree: true,
    downloads: 4,
    status: 'published',
    files: [
      {
        name: 'pasadu-script-v2.zip',
        size: '1.2 MB',
        version: 'v2.0',
        uploadedAt: '2026-05-01',
        changelog: '- อัปเกรดระบบจัดพิมพ์ใบพัสดุ\n- แก้ไขบั๊กตัวเลือกหมวดหมู่ย่อย'
      }
    ]
  },
  {
    id: 'prod-2',
    title: 'ระบบงบรายจ่ายและแผนงานของโรงเรียน',
    category: 'Google Apps Script',
    price: 1500,
    // Also has a loop video for demo
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-working-on-financial-spreadsheets-on-laptop-close-up-43024-large.mp4',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80',
    description: 'ระบบวางแผนและอนุมัติรายจ่ายสำหรับสถานศึกษา แบ่งสัดส่วนงบประมาณโครงการ ติดตามสถานะ ยื่นคำร้องผ่านเว็บแอปพลิเคชัน',
    vipDownloadFree: true,
    downloads: 8,
    status: 'published',
    files: [
      {
        name: 'school-budget-v1.zip',
        size: '4.5 MB',
        version: 'v1.0',
        uploadedAt: '2026-03-20',
        changelog: '- เปิดตัวระบบรุ่นแรก'
      }
    ]
  },
  {
    id: 'prod-3',
    title: 'ระบบ เช็คชื่อ',
    category: 'Google Apps Script',
    price: 1300,
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80',
    description: 'ระบบบันทึกเวลาเรียนและประมวลผลการมาเรียนของนักศึกษา สแกนใบหน้าและ QR Code แสดงผลออฟไลน์และรายงานผลเป็นแดชบอร์ดรายสัปดาห์',
    vipDownloadFree: true,
    downloads: 12,
    status: 'published',
    files: [
      {
        name: 'checkin-script-v3.2.zip',
        size: '3.1 MB',
        version: 'v3.2',
        uploadedAt: '2026-04-10',
        changelog: '- เพิ่มการสรุปรอยละการมาเข้าเรียน\n- แก้ไขปัญหาเวลาไม่สอดคล้องกับ Timezone ท้องถิ่น'
      }
    ]
  }
];

export const INITIAL_BUNDLES: ProductBundle[] = [
  {
    id: 'bundle-1',
    name: '2in1',
    slug: '2in1-bundle',
    price: 1499.99,
    originalPrice: 3000.00,
    products: [
      { ...INITIAL_PRODUCTS[1] }, // ระบบบริหารงานพัสดุ
      { ...INITIAL_PRODUCTS[2] }  // ระบบงบรายจ่ายและแผนงานของโรงเรียน
    ],
    itemsCount: 2,
    vipDownloadFree: true,
    status: 'active'
  }
];

export const INITIAL_VIP_PLANS: VipPlan[] = [
  {
    id: 'vip-year',
    name: 'VIP รายปี',
    description: 'ดาวน์โหลดสินค้าดิจิทัลและซอฟต์แวร์ทุกรายการที่มีสัญญลักษณ์ VIP ฟรีเป็นเวลา 1 ปี พร้อมรับ 500 แต้มเมื่อเริ่มสมัครสมาชิก',
    price: 1900.00,
    durationDays: 365,
    bonusPoints: 500,
    displayOrder: 1,
    isActive: true,
    membersCount: 0
  }
];

export const INITIAL_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    productName: 'ระบบ e-Office',
    customerName: 'สมใจ รักษ์งาน',
    rating: 5,
    comment: 'ใช้งานง่ายมากค่ะ แนะนำเลย ช่วยจัดการงานสารบรรณในหน่วยงานได้สบายๆ สะดวกและปลอดภัยจริงๆ',
    status: 'approved',
    date: '2026-05-18'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-20260515-0001',
    invoiceId: 'INV-20260515-0001',
    date: '15 May 2026 14:01',
    items: [
      {
        name: 'ระบบ e-Office',
        price: 1200.00,
        category: 'Google Apps Script',
        isBundle: false
      }
    ],
    subtotal: 1200.00,
    total: 1200.00,
    status: 'paid',
    customerName: 'ผู้ดูแลระบบ',
    customerEmail: 'admin@example.com',
    customerNote: 'ต้องการนำไปติดตั้งในหน่วยงานราชการ',
    paymentMethod: 'promptpay',
    qrCodeSetup: true,
    promptpayId: '0812345678',
    paidAt: '2026-05-15 14:03'
  }
];

export const INITIAL_FLASH_SALES: FlashSale[] = [
  {
    id: 'flash-1',
    productId: 'prod-4', //ระบบ e-Office
    flashPrice: 1100.00,
    originalPrice: 1200.00,
    discountPercentage: 8,
    endTime: (() => {
      // 2 days from now to keep it active
      const d = new Date();
      d.setDate(d.getDate() + 2);
      return d.toISOString();
    })(),
    totalSlots: 20,
    claimedSlots: 0,
    status: 'active'
  }
];
