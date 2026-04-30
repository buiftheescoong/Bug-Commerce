import type { Cart, Collection, Menu, Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'gid://shopify/Product/1',
    handle: 'classic-white-tee',
    availableForSale: true,
    title: 'Classic White T-Shirt',
    description: 'A clean, minimal white tee made from 100% organic cotton.',
    descriptionHtml: '<p>A clean, minimal white tee made from 100% organic cotton.</p>',
    options: [
      { id: 'opt1', name: 'Size', values: ['S', 'M', 'L', 'XL'] },
      { id: 'opt2', name: 'Color', values: ['White', 'Black'] }
    ],
    priceRange: {
      maxVariantPrice: { amount: '29.99', currencyCode: 'USD' },
      minVariantPrice: { amount: '29.99', currencyCode: 'USD' }
    },
    variants: [
      { id: 'var1-s-white', title: 'S / White', availableForSale: true, selectedOptions: [{ name: 'Size', value: 'S' }, { name: 'Color', value: 'White' }], price: { amount: '29.99', currencyCode: 'USD' } },
      { id: 'var1-m-white', title: 'M / White', availableForSale: true, selectedOptions: [{ name: 'Size', value: 'M' }, { name: 'Color', value: 'White' }], price: { amount: '29.99', currencyCode: 'USD' } },
      { id: 'var1-l-white', title: 'L / White', availableForSale: true, selectedOptions: [{ name: 'Size', value: 'L' }, { name: 'Color', value: 'White' }], price: { amount: '29.99', currencyCode: 'USD' } },
      { id: 'var1-s-black', title: 'S / Black', availableForSale: true, selectedOptions: [{ name: 'Size', value: 'S' }, { name: 'Color', value: 'Black' }], price: { amount: '29.99', currencyCode: 'USD' } },
      { id: 'var1-m-black', title: 'M / Black', availableForSale: false, selectedOptions: [{ name: 'Size', value: 'M' }, { name: 'Color', value: 'Black' }], price: { amount: '29.99', currencyCode: 'USD' } },
      { id: 'var1-l-black', title: 'L / Black', availableForSale: true, selectedOptions: [{ name: 'Size', value: 'L' }, { name: 'Color', value: 'Black' }], price: { amount: '29.99', currencyCode: 'USD' } }
    ],
    featuredImage: { url: 'https://picsum.photos/seed/tee1/600/600', altText: 'Classic White T-Shirt', width: 600, height: 600 },
    images: [
      { url: 'https://picsum.photos/seed/tee1/600/600', altText: 'Classic White T-Shirt front', width: 600, height: 600 },
      { url: 'https://picsum.photos/seed/tee1b/600/600', altText: 'Classic White T-Shirt back', width: 600, height: 600 }
    ],
    seo: { title: 'Classic White T-Shirt', description: 'Premium organic cotton tee' },
    tags: [],
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'gid://shopify/Product/2',
    handle: 'slim-fit-jeans',
    availableForSale: true,
    title: 'Slim Fit Jeans',
    description: 'Modern slim-fit denim jeans with a comfortable stretch.',
    descriptionHtml: '<p>Modern slim-fit denim jeans with a comfortable stretch.</p>',
    options: [
      { id: 'opt3', name: 'Size', values: ['28', '30', '32', '34'] }
    ],
    priceRange: {
      maxVariantPrice: { amount: '89.99', currencyCode: 'USD' },
      minVariantPrice: { amount: '89.99', currencyCode: 'USD' }
    },
    variants: [
      { id: 'var2-28', title: '28', availableForSale: true, selectedOptions: [{ name: 'Size', value: '28' }], price: { amount: '89.99', currencyCode: 'USD' } },
      { id: 'var2-30', title: '30', availableForSale: true, selectedOptions: [{ name: 'Size', value: '30' }], price: { amount: '89.99', currencyCode: 'USD' } },
      { id: 'var2-32', title: '32', availableForSale: true, selectedOptions: [{ name: 'Size', value: '32' }], price: { amount: '89.99', currencyCode: 'USD' } },
      { id: 'var2-34', title: '34', availableForSale: false, selectedOptions: [{ name: 'Size', value: '34' }], price: { amount: '89.99', currencyCode: 'USD' } }
    ],
    featuredImage: { url: 'https://picsum.photos/seed/jeans2/600/600', altText: 'Slim Fit Jeans', width: 600, height: 600 },
    images: [
      { url: 'https://picsum.photos/seed/jeans2/600/600', altText: 'Slim Fit Jeans front', width: 600, height: 600 },
      { url: 'https://picsum.photos/seed/jeans2b/600/600', altText: 'Slim Fit Jeans side', width: 600, height: 600 },
      { url: 'https://picsum.photos/seed/jeans2c/600/600', altText: 'Slim Fit Jeans detail', width: 600, height: 600 }
    ],
    seo: { title: 'Slim Fit Jeans', description: 'Modern stretch denim jeans' },
    tags: [],
    updatedAt: '2024-01-02T00:00:00Z'
  },
  {
    id: 'gid://shopify/Product/3',
    handle: 'leather-sneakers',
    availableForSale: true,
    title: 'Leather Sneakers',
    description: 'Premium leather sneakers with a minimalist design.',
    descriptionHtml: '<p>Premium leather sneakers with a minimalist design.</p>',
    options: [
      { id: 'opt4', name: 'Size', values: ['7', '8', '9', '10', '11'] }
    ],
    priceRange: {
      maxVariantPrice: { amount: '149.99', currencyCode: 'USD' },
      minVariantPrice: { amount: '149.99', currencyCode: 'USD' }
    },
    variants: [
      { id: 'var3-7', title: '7', availableForSale: true, selectedOptions: [{ name: 'Size', value: '7' }], price: { amount: '149.99', currencyCode: 'USD' } },
      { id: 'var3-8', title: '8', availableForSale: true, selectedOptions: [{ name: 'Size', value: '8' }], price: { amount: '149.99', currencyCode: 'USD' } },
      { id: 'var3-9', title: '9', availableForSale: true, selectedOptions: [{ name: 'Size', value: '9' }], price: { amount: '149.99', currencyCode: 'USD' } },
      { id: 'var3-10', title: '10', availableForSale: true, selectedOptions: [{ name: 'Size', value: '10' }], price: { amount: '149.99', currencyCode: 'USD' } },
      { id: 'var3-11', title: '11', availableForSale: false, selectedOptions: [{ name: 'Size', value: '11' }], price: { amount: '149.99', currencyCode: 'USD' } }
    ],
    featuredImage: { url: 'https://picsum.photos/seed/shoes3/600/600', altText: 'Leather Sneakers', width: 600, height: 600 },
    images: [
      { url: 'https://picsum.photos/seed/shoes3/600/600', altText: 'Leather Sneakers side', width: 600, height: 600 },
      { url: 'https://picsum.photos/seed/shoes3b/600/600', altText: 'Leather Sneakers top', width: 600, height: 600 }
    ],
    seo: { title: 'Leather Sneakers', description: 'Minimalist leather sneakers' },
    tags: [],
    updatedAt: '2024-01-03T00:00:00Z'
  },
  {
    id: 'gid://shopify/Product/4',
    handle: 'canvas-backpack',
    availableForSale: true,
    title: 'Canvas Backpack',
    description: 'Durable canvas backpack perfect for everyday use.',
    descriptionHtml: '<p>Durable canvas backpack perfect for everyday use.</p>',
    options: [
      { id: 'opt5', name: 'Color', values: ['Olive', 'Navy', 'Tan'] }
    ],
    priceRange: {
      maxVariantPrice: { amount: '59.99', currencyCode: 'USD' },
      minVariantPrice: { amount: '59.99', currencyCode: 'USD' }
    },
    variants: [
      { id: 'var4-olive', title: 'Olive', availableForSale: true, selectedOptions: [{ name: 'Color', value: 'Olive' }], price: { amount: '59.99', currencyCode: 'USD' } },
      { id: 'var4-navy', title: 'Navy', availableForSale: true, selectedOptions: [{ name: 'Color', value: 'Navy' }], price: { amount: '59.99', currencyCode: 'USD' } },
      { id: 'var4-tan', title: 'Tan', availableForSale: true, selectedOptions: [{ name: 'Color', value: 'Tan' }], price: { amount: '59.99', currencyCode: 'USD' } }
    ],
    featuredImage: { url: 'https://picsum.photos/seed/bag4/600/600', altText: 'Canvas Backpack', width: 600, height: 600 },
    images: [
      { url: 'https://picsum.photos/seed/bag4/600/600', altText: 'Canvas Backpack front', width: 600, height: 600 },
      { url: 'https://picsum.photos/seed/bag4b/600/600', altText: 'Canvas Backpack interior', width: 600, height: 600 }
    ],
    seo: { title: 'Canvas Backpack', description: 'Everyday durable canvas backpack' },
    tags: [],
    updatedAt: '2024-01-04T00:00:00Z'
  },
  {
    id: 'gid://shopify/Product/5',
    handle: 'wool-beanie',
    availableForSale: true,
    title: 'Merino Wool Beanie',
    description: 'Soft merino wool beanie for cold weather.',
    descriptionHtml: '<p>Soft merino wool beanie for cold weather.</p>',
    options: [
      { id: 'opt6', name: 'Color', values: ['Charcoal', 'Cream', 'Burgundy'] }
    ],
    priceRange: {
      maxVariantPrice: { amount: '34.99', currencyCode: 'USD' },
      minVariantPrice: { amount: '34.99', currencyCode: 'USD' }
    },
    variants: [
      { id: 'var5-charcoal', title: 'Charcoal', availableForSale: true, selectedOptions: [{ name: 'Color', value: 'Charcoal' }], price: { amount: '34.99', currencyCode: 'USD' } },
      { id: 'var5-cream', title: 'Cream', availableForSale: true, selectedOptions: [{ name: 'Color', value: 'Cream' }], price: { amount: '34.99', currencyCode: 'USD' } },
      { id: 'var5-burgundy', title: 'Burgundy', availableForSale: true, selectedOptions: [{ name: 'Color', value: 'Burgundy' }], price: { amount: '34.99', currencyCode: 'USD' } }
    ],
    featuredImage: { url: 'https://picsum.photos/seed/beanie5/600/600', altText: 'Merino Wool Beanie', width: 600, height: 600 },
    images: [
      { url: 'https://picsum.photos/seed/beanie5/600/600', altText: 'Merino Wool Beanie', width: 600, height: 600 }
    ],
    seo: { title: 'Merino Wool Beanie', description: 'Soft merino wool cold weather beanie' },
    tags: [],
    updatedAt: '2024-01-05T00:00:00Z'
  },
  {
    id: 'gid://shopify/Product/6',
    handle: 'sport-shorts',
    availableForSale: true,
    title: 'Athletic Sport Shorts',
    description: 'Lightweight breathable shorts for training and casual wear.',
    descriptionHtml: '<p>Lightweight breathable shorts for training and casual wear.</p>',
    options: [
      { id: 'opt7', name: 'Size', values: ['S', 'M', 'L', 'XL'] }
    ],
    priceRange: {
      maxVariantPrice: { amount: '44.99', currencyCode: 'USD' },
      minVariantPrice: { amount: '44.99', currencyCode: 'USD' }
    },
    variants: [
      { id: 'var6-s', title: 'S', availableForSale: true, selectedOptions: [{ name: 'Size', value: 'S' }], price: { amount: '44.99', currencyCode: 'USD' } },
      { id: 'var6-m', title: 'M', availableForSale: true, selectedOptions: [{ name: 'Size', value: 'M' }], price: { amount: '44.99', currencyCode: 'USD' } },
      { id: 'var6-l', title: 'L', availableForSale: true, selectedOptions: [{ name: 'Size', value: 'L' }], price: { amount: '44.99', currencyCode: 'USD' } },
      { id: 'var6-xl', title: 'XL', availableForSale: true, selectedOptions: [{ name: 'Size', value: 'XL' }], price: { amount: '44.99', currencyCode: 'USD' } }
    ],
    featuredImage: { url: 'https://picsum.photos/seed/shorts6/600/600', altText: 'Athletic Sport Shorts', width: 600, height: 600 },
    images: [
      { url: 'https://picsum.photos/seed/shorts6/600/600', altText: 'Athletic Sport Shorts front', width: 600, height: 600 },
      { url: 'https://picsum.photos/seed/shorts6b/600/600', altText: 'Athletic Sport Shorts side', width: 600, height: 600 }
    ],
    seo: { title: 'Athletic Sport Shorts', description: 'Lightweight training shorts' },
    tags: [],
    updatedAt: '2024-01-06T00:00:00Z'
  }
];

export const MOCK_COLLECTIONS: Collection[] = [
  {
    handle: '',
    title: 'All',
    description: 'All products',
    seo: { title: 'All Products', description: 'Browse all products' },
    path: '/search',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    handle: 'apparel',
    title: 'Apparel',
    description: 'T-shirts, jeans, shorts and more',
    seo: { title: 'Apparel', description: 'Shop our apparel collection' },
    path: '/search/apparel',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    handle: 'accessories',
    title: 'Accessories',
    description: 'Bags, hats, and accessories',
    seo: { title: 'Accessories', description: 'Shop our accessories collection' },
    path: '/search/accessories',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    handle: 'footwear',
    title: 'Footwear',
    description: 'Sneakers and shoes',
    seo: { title: 'Footwear', description: 'Shop our footwear collection' },
    path: '/search/footwear',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

const COLLECTION_PRODUCTS: Record<string, string[]> = {
  'hidden-homepage-featured-items': ['classic-white-tee', 'slim-fit-jeans', 'leather-sneakers'],
  'hidden-homepage-carousel': ['canvas-backpack', 'wool-beanie', 'sport-shorts', 'classic-white-tee', 'slim-fit-jeans'],
  'apparel': ['classic-white-tee', 'slim-fit-jeans', 'sport-shorts'],
  'accessories': ['canvas-backpack', 'wool-beanie'],
  'footwear': ['leather-sneakers'],
  '': ['classic-white-tee', 'slim-fit-jeans', 'leather-sneakers', 'canvas-backpack', 'wool-beanie', 'sport-shorts']
};

export const MOCK_MENUS: Record<string, { title: string; url: string }[]> = {
  'next-js-frontend-header-menu': [
    { title: 'All', url: '/search' },
    { title: 'Apparel', url: '/search/apparel' },
    { title: 'Accessories', url: '/search/accessories-2024' },
    { title: 'Footwear', url: '/search/footwear' }
  ],
  'next-js-frontend-footer-menu': [
    { title: 'Home', url: '/' },
    { title: 'About', url: '/about' },
    { title: 'FAQ', url: '/faq' },
    { title: 'Contact', url: '/contact' }
  ]
};

export function getMockProductsByCollection(collection: string): Product[] {
  const handles = COLLECTION_PRODUCTS[collection] || [];
  return handles.map(h => MOCK_PRODUCTS.find(p => p.handle === h)!).filter(Boolean);
}

export function getMockProduct(handle: string): Product | undefined {
  return MOCK_PRODUCTS.find(p => p.handle === handle);
}

export function getMockProducts(query?: string): Product[] {
  if (!query) return MOCK_PRODUCTS;
  const q = query.toLowerCase();
  return MOCK_PRODUCTS.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q))
  );
}

export function createMockCart(): Cart {
  return {
    id: `mock-cart-${Date.now()}`,
    checkoutUrl: '/mock-checkout',
    totalQuantity: 0,
    lines: [],
    cost: {
      subtotalAmount: { amount: '0.00', currencyCode: 'USD' },
      totalAmount: { amount: '0.00', currencyCode: 'USD' },
      totalTaxAmount: { amount: '0.00', currencyCode: 'USD' }
    }
  };
}
