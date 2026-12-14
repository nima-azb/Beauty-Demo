export interface HeroFormula {
  id: string
  video: string
  image: string
  titleTop: string
  titleAccent: string
  subtitle: string
  ambientBg: string
}

export interface ProductItem {
  id: string
  name: string
  subtitle: string
  price: string
  priceValue: number
  surfaceColor: string
  image: string
  swatchColor: string
}

export interface PillarItem {
  id: string
  title: string
  description: string
  icon: 'shield' | 'drop' | 'spark' | 'lab'
}

export interface JournalArticle {
  id: string
  featured?: boolean
  tag: string
  title: string
  excerpt: string
  date: string
  image: string
}

export const HERO_FORMULAS: HeroFormula[] = [
  {
    id: 'radiance',
    video: '/videos/hero-1.mp4',
    image: '/images/hero-1.jpg',
    titleTop: 'وفادار به خویشتن،',
    titleAccent: 'همگام با علم زیبایی',
    subtitle: 'سرم روشن‌کننده ویتامین C پایدار ۱۵٪ و نیاسینامید برای شفافیت و یکدستی پوست.',
    ambientBg: '#1c1712',
  },
  {
    id: 'barrier',
    video: '/videos/hero-2.mp4',
    image: '/images/hero-2.jpg',
    titleTop: 'آبرسانی عمیق،',
    titleAccent: 'درخششِ بی‌نقص و مدرن',
    subtitle: 'کمپلکس هیالورونیک اسید چندمولکولی و سرامید برای بازسازی فوری سد دفاعی پوست.',
    ambientBg: '#1c1416',
  },
  {
    id: 'peptide',
    video: '/videos/hero-3.mp4',
    image: '/images/hero-3.jpg',
    titleTop: 'فرمولاسیون دقیق،',
    titleAccent: 'نتایجِ قابل مشاهده',
    subtitle: 'اکسیر شب پپتید و رتینال میکروکپسوله برای نوسازی بافت و استحکام پوست.',
    ambientBg: '#191114',
  },
]

export const PHILOSOPHY_PILLARS: PillarItem[] = [
  {
    id: 'clean',
    title: 'فرمولاسیون پاک',
    description: 'فاقد پارابن، سولفات و عطرهای حساسیت‌زا.',
    icon: 'shield',
  },
  {
    id: 'transparent',
    title: 'شفافیت کامل',
    description: 'درصد دقیق مواد فعال روی هر محصول.',
    icon: 'drop',
  },
  {
    id: 'potent',
    title: 'اثرگذاری هدفمند',
    description: 'پپتیدها و آنتی‌اکسیدان‌ها با جذب سریع.',
    icon: 'spark',
  },
  {
    id: 'tested',
    title: 'تأیید بالینی',
    description: 'آزمایش‌شده توسط متخصصان پوست و ضدحساسیت.',
    icon: 'lab',
  },
]

export const PURE_RADIANCE_PRODUCTS: ProductItem[] = [
  {
    id: 'aha-toner',
    name: 'تونر روشن‌کننده AHA + PHA',
    subtitle: 'لایه برداری ملایم و شفاف‌کننده',
    price: '۷۸۰٬۰۰۰ تومان',
    priceValue: 780000,
    surfaceColor: '#f0cbce',
    image: '/images/products/aha-toner.jpg',
    swatchColor: '#e49aa2',
  },
  {
    id: 'ceramide-cream',
    name: 'کرم مرطوب‌کننده ۵ سرامید',
    subtitle: 'ترمیم‌کننده سد دفاعی پوست',
    price: '۱٬۳۵۰٬۰۰۰ تومان',
    priceValue: 1350000,
    surfaceColor: '#f0cbce',
    image: '/images/products/ceramide-cream.jpg',
    swatchColor: '#d9848d',
  },
  {
    id: 'peptide-lip',
    name: 'روغن لب پپتید',
    subtitle: 'آبرسان و براق‌کننده ملایم',
    price: '۶۴۰٬۰۰۰ تومان',
    priceValue: 640000,
    surfaceColor: '#f0cbce',
    image: '/images/products/peptide-lip.jpg',
    swatchColor: '#cc6b77',
  },
]

export const ACTIVE_BLENDS_PRODUCTS: ProductItem[] = [
  {
    id: 'vitc-niacinamide',
    name: 'سرم ویتامین C + نیاسینامید',
    subtitle: 'ضدلک و یکدست‌کننده رنگ پوست',
    price: '۱٬۷۹۰٬۰۰۰ تومان',
    priceValue: 1790000,
    surfaceColor: '#d8d0c4',
    image: '/images/products/vitc-niacinamide.jpg',
    swatchColor: '#c98a2c',
  },
  {
    id: 'retinal-elixir',
    name: 'سرم شب رتینال و پپتید',
    subtitle: 'کلاژن‌ساز و ضدچروک عمقی',
    price: '۱٬۶۲۰٬۰۰۰ تومان',
    priceValue: 1620000,
    surfaceColor: '#d8d0c4',
    image: '/images/botanical-flatlay.jpg',
    swatchColor: '#9c6b52',
  },
  {
    id: 'clay-detox',
    name: 'ماسک کائولین و BHA',
    subtitle: 'پاکسازی منافذ و کنترل چربی',
    price: '۹۵۰٬۰۰۰ تومان',
    priceValue: 950000,
    surfaceColor: '#d8d0c4',
    image: '/images/products/ceramide-cream.jpg',
    swatchColor: '#998f80',
  },
]

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'active-layering',
    featured: true,
    tag: 'علم پوست',
    title: 'ترکیب صحیح نیاسینامید و ویتامین C در روتین صبح',
    excerpt: 'چگونه بدون حساسیت، بیشترین شفافیت و یکنواختی را به پوست هدیه دهیم.',
    date: '۲۴ آذر ۱۴۰۵',
    image: '/images/botanical-flatlay.jpg',
  },
  {
    id: 'skin-barrier',
    featured: false,
    tag: 'مراقبت تخصصی',
    title: 'نقش سرامیدها در بازسازی سد دفاعی پوست',
    excerpt: 'چرا حفظ تعادل لیپیدی پایه هر روتین موفق است.',
    date: '۱۸ آذر ۱۴۰۵',
    image: '/images/zaferan-portrait.jpg',
  },
  {
    id: 'minimal-routine',
    featured: false,
    tag: 'روتین مدرن',
    title: 'اسکین‌مینی‌مالیسم؛ ۳ محصول هدفمند به جای ۱۰ محصول',
    excerpt: 'کاهش التهاب و افزایش اثربخشی با انتخاب‌های هوشمند.',
    date: '۱۰ آذر ۱۴۰۵',
    image: '/images/golab-portrait.jpg',
  },
]
