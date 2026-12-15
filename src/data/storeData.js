export const CATEGORY_TREE = {
  id: "cat-root",
  name: "الرئيسية",
  icon: "🏠",
  children: [
    {
      id: "cat-electronics",
      name: "إلكترونيات",
      icon: "⚡",
      children: [
        {
          id: "cat-smartphones",
          name: "هواتف ذكية",
          icon: "📱",
          children: [
            {
              id: "cat-android",
              name: "أندرويد",
              icon: "🤖",
              children: [
                { id: "cat-samsung", name: "سامسونج", icon: "📲", children: [] },
                { id: "cat-xiaomi", name: "شاومي", icon: "📲", children: [] },
              ],
            },
            { id: "cat-iphone", name: "آيفون", icon: "🍎", children: [] },
          ],
        },
        {
          id: "cat-computers",
          name: "حواسيب",
          icon: "💻",
          children: [
            { id: "cat-laptops", name: "محمولة", icon: "💻", children: [] },
            { id: "cat-desktops", name: "مكتبية", icon: "🖥️", children: [] },
          ],
        },
      ],
    },
    {
      id: "cat-clothing",
      name: "ملابس",
      icon: "👕",
      children: [
        {
          id: "cat-men",
          name: "رجالية",
          icon: "👔",
          children: [
            { id: "cat-shirts", name: "قمصان", icon: "👕", children: [] },
            { id: "cat-sneakers", name: "أحذية رياضية", icon: "👟", children: [] },
          ],
        },
        {
          id: "cat-women",
          name: "نسائية",
          icon: "👗",
          children: [
            { id: "cat-dresses", name: "فساتين", icon: "👗", children: [] },
            { id: "cat-bags", name: "حقائب", icon: "👜", children: [] },
          ],
        },
      ],
    },
    {
      id: "cat-appliances",
      name: "أجهزة منزلية",
      icon: "🏡",
      children: [
        {
          id: "cat-kitchen",
          name: "أجهزة مطبخ",
          icon: "🍳",
          children: [
            { id: "cat-fridges", name: "ثلاجات", icon: "❄️", children: [] },
            { id: "cat-coffee", name: "ماكينات قهوة", icon: "☕", children: [] },
          ],
        },
        {
          id: "cat-homecare",
          name: "عناية بالمنزل",
          icon: "🧹",
          children: [
            { id: "cat-vacuums", name: "مكانس ذكية", icon: "🤖", children: [] },
          ],
        },
      ],
    },
  ],
};

export const PRODUCTS = [
  { id: "p-1", title: "هاتف سامسونج Galaxy S25 Ultra", categoryId: "cat-samsung", price: 1199, rating: 4.9, badge: "الأكثر مبيعاً", emoji: "📱", desc: "شاشة AMOLED بدقة عالية وكاميرا 200 ميجابكسل" },
  { id: "p-2", title: "هاتف سامسونج Galaxy A55 5G", categoryId: "cat-samsung", price: 429, rating: 4.7, badge: "قيمة ممتازة", emoji: "📲", desc: "بطارية تدوم طويلاً ومقاومة للماء IP67" },
  { id: "p-3", title: "هاتف شاومي 14T Pro", categoryId: "cat-xiaomi", price: 649, rating: 4.8, badge: "شحن فائق", emoji: "📲", desc: "معالج رائد وشحن سريع بقوة 120 واط" },
  { id: "p-4", title: "هاتف آيفون 16 Pro", categoryId: "cat-iphone", price: 1099, rating: 4.9, badge: "جديد", emoji: "🍎", desc: "تصميم من التيتانيوم وشريحة A18 Pro" },
  { id: "p-5", title: "حاسوب محمول MacBook Air M3", categoryId: "cat-laptops", price: 1249, rating: 4.9, badge: "خفيف الوزن", emoji: "💻", desc: "أداء صامت وبطارية حتى 18 ساعة" },
  { id: "p-6", title: "حاسوب محمول Dell XPS 15", categoryId: "cat-laptops", price: 1499, rating: 4.8, badge: "للمحترفين", emoji: "💻", desc: "شاشة OLED لمسية ومعالج Core Ultra" },
  { id: "p-7", title: "حاسوب مكتبي Pro Studio Workstation", categoryId: "cat-desktops", price: 1699, rating: 4.8, badge: "أداء فائق", emoji: "🖥️", desc: "مخصص للمونتاج والبرمجة والذكاء الاصطناعي" },
  { id: "p-8", title: "قميص قطني كلاسيكي أزرق", categoryId: "cat-shirts", price: 45, rating: 4.6, badge: "قطن 100%", emoji: "👔", desc: "قصة مريحة مناسبة للعمل والمناسبات" },
  { id: "p-9", title: "قميص كتان صيفي أبيض", categoryId: "cat-shirts", price: 52, rating: 4.7, badge: "مريح", emoji: "👕", desc: "تهوية ممتازة وأناقة يومية" },
  { id: "p-10", title: "حذاء رياضي للجري Air Runner", categoryId: "cat-sneakers", price: 115, rating: 4.8, badge: "الأكثر طلباً", emoji: "👟", desc: "نعل ممتص للصدمات ووزن خفيف جداً" },
  { id: "p-11", title: "حذاء رياضي كاجوال Urban Walk", categoryId: "cat-sneakers", price: 89, rating: 4.6, badge: "عملي", emoji: "👟", desc: "تصميم عصري يناسب المشي اليومي" },
  { id: "p-12", title: "فستان صيفي أنيق بنقوش ناعمة", categoryId: "cat-dresses", price: 78, rating: 4.8, badge: "وصل حديثاً", emoji: "👗", desc: "قماش ناعم وانسيابي عالي الجودة" },
  { id: "p-13", title: "حقيبة يد جلدية كلاسيكية", categoryId: "cat-bags", price: 95, rating: 4.7, badge: "جلد طبيعي", emoji: "👜", desc: "جيوب متعددة ومناسبة للاستخدام اليومي" },
  { id: "p-14", title: "ثلاجة ذكية بابين No-Frost 520 لتر", categoryId: "cat-fridges", price: 890, rating: 4.8, badge: "توفير طاقة", emoji: "❄️", desc: "توزيع هواء متساوٍ وشاشة تحكم رقمية" },
  { id: "p-15", title: "ماكينة إسبرسو أوتوماتيكية مع مطحنة", categoryId: "cat-coffee", price: 340, rating: 4.9, badge: "تقييم 5 نجوم", emoji: "☕", desc: "ضغط 15 بار لتحضير قهوة غنية الرغوة" },
  { id: "p-16", title: "مكنسة روبوت ذكية بالليزر والمسح", categoryId: "cat-vacuums", price: 410, rating: 4.8, badge: "تحكم بالتطبيق", emoji: "🧹", desc: "رسم خرائط الغرف وتفريغ ذاتي للغبار" },
];
