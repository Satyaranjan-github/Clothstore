// lib/data.ts — All shared data for the store

export interface Product {
  id: number;
  name: string;
  price: string;
  originalPrice?: string;
  category: string;
  badge?: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
}

export interface Brand {
  id: number;
  name: string;
  abbr: string;
  tagline: string;
}

export interface GalleryItem {
  id: number;
  type: 'image' | 'video';
  src: string;
  caption: string;
  span?: 'wide' | 'tall' | 'normal';
}

export const heroSlides = [
  {
    id: 1,
    image: 'https://picsum.photos/seed/fashionhero1/900/700',
    alt: 'Festive Collection 2024',
  },
  {
    id: 2,
    image: 'https://picsum.photos/seed/fashionhero2/900/700',
    alt: 'Bridal Collection',
  },
  {
    id: 3,
    image: 'https://picsum.photos/seed/fashionhero3/900/700',
    alt: 'Summer Casuals',
  },
  {
    id: 4,
    image: 'https://picsum.photos/seed/fashionhero4/900/700',
    alt: 'Winter Collection',
  },
];

export const aboutImages = [
  'https://picsum.photos/seed/about_a/500/400',
  'https://picsum.photos/seed/about_b/500/400',
  'https://picsum.photos/seed/about_c/500/400',
  'https://picsum.photos/seed/about_d/500/400',
];

export const menProducts: Product[] = [
  {
    id: 1,
    name: 'Classic Oxford Shirt',
    price: '₹1,299',
    originalPrice: '₹1,799',
    category: 'Formal',
    badge: 'Bestseller',
    image: 'https://picsum.photos/seed/menp1/400/520',
  },
  {
    id: 2,
    name: 'Slim Fit Chinos',
    price: '₹1,599',
    originalPrice: '₹2,099',
    category: 'Casual',
    image: 'https://picsum.photos/seed/menp2/400/520',
  },
  {
    id: 3,
    name: 'Linen Blazer',
    price: '₹3,499',
    category: 'Formal',
    badge: 'New',
    image: 'https://picsum.photos/seed/menp3/400/520',
  },
  {
    id: 4,
    name: 'Ethnic Kurta Set',
    price: '₹2,199',
    originalPrice: '₹2,999',
    category: 'Ethnic',
    badge: 'Sale',
    image: 'https://picsum.photos/seed/menp4/400/520',
  },
  {
    id: 5,
    name: 'Denim Jacket',
    price: '₹2,799',
    category: 'Casual',
    image: 'https://picsum.photos/seed/menp5/400/520',
  },
];

export const womenProducts: Product[] = [
  {
    id: 1,
    name: 'Silk Banarasi Saree',
    price: '₹4,999',
    originalPrice: '₹6,999',
    category: 'Ethnic',
    badge: 'Bestseller',
    image: 'https://picsum.photos/seed/womenp1/400/520',
  },
  {
    id: 2,
    name: 'Anarkali Suit',
    price: '₹3,299',
    category: 'Ethnic',
    badge: 'New',
    image: 'https://picsum.photos/seed/womenp2/400/520',
  },
  {
    id: 3,
    name: 'Floral Maxi Dress',
    price: '₹2,199',
    originalPrice: '₹2,799',
    category: 'Western',
    image: 'https://picsum.photos/seed/womenp3/400/520',
  },
  {
    id: 4,
    name: 'Kurti with Palazzo',
    price: '₹1,699',
    category: 'Ethnic',
    badge: 'Sale',
    image: 'https://picsum.photos/seed/womenp4/400/520',
  },
  {
    id: 5,
    name: 'Lehenga Choli',
    price: '₹6,999',
    originalPrice: '₹9,999',
    category: 'Bridal',
    badge: 'Premium',
    image: 'https://picsum.photos/seed/womenp5/400/520',
  },
];

export const childrenProducts: Product[] = [
  {
    id: 1,
    name: 'School Uniform Set',
    price: '₹899',
    category: 'School',
    badge: 'Value Pack',
    image: 'https://picsum.photos/seed/kidsp1/400/520',
  },
  {
    id: 2,
    name: 'Casual T-Shirt & Jeans',
    price: '₹699',
    originalPrice: '₹999',
    category: 'Casual',
    image: 'https://picsum.photos/seed/kidsp2/400/520',
  },
  {
    id: 3,
    name: 'Princess Party Frock',
    price: '₹1,299',
    category: 'Party',
    badge: 'New',
    image: 'https://picsum.photos/seed/kidsp3/400/520',
  },
  {
    id: 4,
    name: 'Ethnic Sherwani Set',
    price: '₹1,899',
    category: 'Ethnic',
    image: 'https://picsum.photos/seed/kidsp4/400/520',
  },
  {
    id: 5,
    name: 'Sports Tracksuit',
    price: '₹999',
    originalPrice: '₹1,299',
    category: 'Sports',
    badge: 'Sale',
    image: 'https://picsum.photos/seed/kidsp5/400/520',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'Absolutely stunning collection! The Banarasi silk saree I purchased was even more beautiful in person. The staff was incredibly helpful and patient while I made my choice.',
    avatar: 'https://picsum.photos/seed/av1/100/100',
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    location: 'Delhi',
    rating: 5,
    text: "Best men's ethnic collection in the region. Got my wedding sherwani from here and received countless compliments. The tailoring was perfect and the fabric quality is unmatched.",
    avatar: 'https://picsum.photos/seed/av2/100/100',
  },
  {
    id: 3,
    name: 'Anjali Patel',
    location: 'Ahmedabad',
    rating: 4,
    text: "Great variety of kids' wear at very reasonable prices. My daughter absolutely loves her party frock. The stitching quality is excellent. Will definitely shop here again!",
    avatar: 'https://picsum.photos/seed/av3/100/100',
  },
  {
    id: 4,
    name: 'Suresh Kumar',
    location: 'Bangalore',
    rating: 5,
    text: "VogueNest has transformed my wardrobe. The ethnic wear collection is unbelievable — so many choices! The prices are fair and the fabric quality is top-notch. Highly recommend.",
    avatar: 'https://picsum.photos/seed/av4/100/100',
  },
  {
    id: 5,
    name: 'Meera Nair',
    location: 'Kochi',
    rating: 5,
    text: "I was looking for a lehenga for my sister's wedding and found the perfect one here. The range of designs and colors is incredible. Customer service is absolutely wonderful.",
    avatar: 'https://picsum.photos/seed/av5/100/100',
  },
];

export const brands: Brand[] = [
  { id: 1, name: 'Raymond', abbr: 'R', tagline: 'The Complete Man' },
  { id: 2, name: 'Manyavar', abbr: 'M', tagline: 'Celebrate Every Occasion' },
  { id: 3, name: 'FabIndia', abbr: 'FI', tagline: 'Crafting India' },
  { id: 4, name: 'W for Woman', abbr: 'W', tagline: 'Modern Indian Woman' },
  { id: 5, name: 'Peter England', abbr: 'PE', tagline: 'Honest Fashion' },
  { id: 6, name: 'Biba', abbr: 'B', tagline: 'Born in India' },
  { id: 7, name: 'Allen Solly', abbr: 'AS', tagline: 'Friday Dressing' },
  { id: 8, name: 'Global Desi', abbr: 'GD', tagline: 'Rooted in Roots' },
];

export const galleryItems: GalleryItem[] = [
  { id: 1,  type: 'image', src: 'https://picsum.photos/seed/gal1/600/500',  caption: 'Festive Collection', span: 'normal' },
  { id: 2,  type: 'image', src: 'https://picsum.photos/seed/gal2/600/700',  caption: 'Bridal Lookbook',    span: 'tall' },
  { id: 3,  type: 'image', src: 'https://picsum.photos/seed/gal3/800/500',  caption: 'Men\'s Formals',     span: 'wide' },
  { id: 4,  type: 'video', src: 'https://picsum.photos/seed/gal4/600/500',  caption: 'Store Tour',         span: 'normal' },
  { id: 5,  type: 'image', src: 'https://picsum.photos/seed/gal5/600/500',  caption: 'Kids Carnival',      span: 'normal' },
  { id: 6,  type: 'image', src: 'https://picsum.photos/seed/gal6/800/500',  caption: 'Summer Casuals',     span: 'wide' },
  { id: 7,  type: 'video', src: 'https://picsum.photos/seed/gal7/600/700',  caption: 'Behind the Scenes',  span: 'tall' },
  { id: 8,  type: 'image', src: 'https://picsum.photos/seed/gal8/600/500',  caption: 'Wedding Edit',       span: 'normal' },
  { id: 9,  type: 'image', src: 'https://picsum.photos/seed/gal9/600/500',  caption: 'Ethnic Wonders',     span: 'normal' },
  { id: 10, type: 'video', src: 'https://picsum.photos/seed/gal10/800/500', caption: 'New Collection Drop', span: 'wide' },
  { id: 11, type: 'image', src: 'https://picsum.photos/seed/gal11/600/500', caption: 'Designer Picks',     span: 'normal' },
  { id: 12, type: 'image', src: 'https://picsum.photos/seed/gal12/600/500', caption: 'Street Style',       span: 'normal' },
];

export const stats = [
  { id: 1, value: 12500, suffix: '+', label: 'Happy Customers' },
  { id: 2, value: 8,     suffix: '+',  label: 'Brand Partners' },
  { id: 3, value: 15,    suffix: '',   label: 'Years of Legacy' },
  { id: 4, value: 5000,  suffix: '+', label: 'Products in Store' },
];
