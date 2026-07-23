export type Product = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  category: 'Tops' | 'Bottoms' | 'Outerwear' | 'Accessories' | 'Footwear';
  drop: string;
  sizes: string[];
  colors: string[];
  fit: string;
  material: string;
  care: string;
  images: string[];
  tags: string[];
  bestSeller?: boolean;
  limited?: boolean;
  isNew?: boolean;
};

export const products: Product[] = [
  {
    id: 'vulcanic-hoodie',
    name: 'Vulcanic Hoodie',
    subtitle: 'Heavyweight ash fleece',
    description: 'A weighty pullover cut from volcanic-stone washed fleece. The hood is deep, the drape is ceremonial. Subtle batik geometry is blind-embossed along the inner placket — a detail only the wearer knows.',
    price: 248,
    category: 'Tops',
    drop: 'DROP 04 — ASH',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Void Black', 'Ash Grey', 'Stone'],
    fit: 'Oversized. Boxy fit. Size down for a closer silhouette.',
    material: '420gsm brushed-back cotton fleece. Stone-washed finish.',
    care: 'Cold wash inside out. Do not bleach. Air dry. Reverse iron.',
    images: [
      'https://images.pexels.com/photos/9985771/pexels-photo-9985771.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7319146/pexels-photo-7319146.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['Oversized', 'Boxy Fit', 'New'],
    isNew: true,
    bestSeller: true,
  },
  {
    id: 'wayang-shadow-tee',
    name: 'Wayang Shadow Tee',
    subtitle: 'Relief-print heavyweight',
    description: 'The wayang silhouette is rendered as a shadow across the chest — printed in matte ink that catches light like temple relief. Cut boxy with a dropped shoulder and a reinforced collar that holds its shape.',
    price: 92,
    category: 'Tops',
    drop: 'DROP 04 — ASH',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Void Black', 'Bone White'],
    fit: 'Boxy fit. True to size.',
    material: '280gsm combed cotton. Pre-shrunk.',
    care: 'Cold wash inside out. Air dry.',
    images: [
      'https://images.pexels.com/photos/9985771/pexels-photo-9985771.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['Boxy Fit', 'Best Seller'],
    bestSeller: true,
  },
  {
    id: 'temple-relief-jacket',
    name: 'Temple Relief Jacket',
    subtitle: 'Structured waxed cotton',
    description: 'A structured overshirt jacket built from waxed cotton with a matte volcanic finish. The collar and cuffs carry a debossed geometric line drawn from Javanese temple stone. Hidden snap closures keep the front clean.',
    price: 386,
    category: 'Outerwear',
    drop: 'DROP 03 — STONE',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Graphite', 'Dark Brown', 'Stone'],
    fit: 'Regular fit. Designed to layer.',
    material: 'Waxed cotton shell. Viscose lining.',
    care: 'Spot clean. Re-wax seasonally. Do not machine wash.',
    images: [
      'https://images.pexels.com/photos/14353751/pexels-photo-14353751.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/17176167/pexels-photo-17176167.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1040882/pexels-photo-1040882.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['New', 'Limited'],
    isNew: true,
    limited: true,
  },
  {
    id: 'ritual-silence-cargo',
    name: 'Ritual Silence Cargo',
    subtitle: 'Wide-leg utility trouser',
    description: 'A wide-leg cargo cut with a low-slung drape and deep, clean-pocket utility. The fabric carries a faint stone texture. Hemmed long to break over footwear — a silhouette that reads quiet but weighted.',
    price: 214,
    category: 'Bottoms',
    drop: 'DROP 04 — ASH',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Void Black', 'Graphite'],
    fit: 'Wide leg. Low rise. Size up for full drape.',
    material: 'Heavyweight cotton twill. Pre-washed.',
    care: 'Cold wash. Hang dry.',
    images: [
      'https://images.pexels.com/photos/20596908/pexels-photo-20596908.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/19475761/pexels-photo-19475761.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['Oversized', 'New'],
    isNew: true,
  },
  {
    id: 'batik-geometry-shirt',
    name: 'Batik Geometry Shirt',
    subtitle: 'Open-collar relaxed shirt',
    description: 'An open-collar shirt with a relaxed body and a subtle tonal batik-grid weave visible only under direct light. The placket and cuffs are matched in a darker tone — a quiet meditation on pattern and absence.',
    price: 168,
    category: 'Tops',
    drop: 'DROP 03 — STONE',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ash Grey', 'Stone', 'Bone White'],
    fit: 'Relaxed fit. True to size.',
    material: 'Cotton-linen blend. Tonal batik weave.',
    care: 'Cold wash. Hang dry. Light iron.',
    images: [
      'https://images.pexels.com/photos/14353751/pexels-photo-14353751.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/16053912/pexels-photo-16053912.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['Boxy Fit', 'Best Seller'],
    bestSeller: true,
  },
  {
    id: 'volcanic-stone-crewneck',
    name: 'Volcanic Stone Crewneck',
    subtitle: 'Heavyweight loopback',
    description: 'A crewneck cut from dense loopback cotton with a stone-pumice wash that softens the hand and deepens the color. The collar is double-layered and sits flat — a small restraint that defines the piece.',
    price: 186,
    category: 'Tops',
    drop: 'DROP 04 — ASH',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Ash Grey', 'Void Black'],
    fit: 'Oversized. Boxy fit.',
    material: '400gsm loopback cotton. Pumice-washed.',
    care: 'Cold wash inside out. Air dry.',
    images: [
      'https://images.pexels.com/photos/7319146/pexels-photo-7319146.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/9985771/pexels-photo-9985771.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['Oversized', 'Boxy Fit'],
  },
  {
    id: 'ash-veil-trench',
    name: 'Ash Veil Trench',
    subtitle: 'Floor-grazing wool trench',
    description: 'A long trench with a floor-grazing hem and a veil-like drape. The shoulder is structured but the body flows. Cast in ash-black wool with a muted bronze throat latch — the most ceremonial piece in the collection.',
    price: 624,
    category: 'Outerwear',
    drop: 'DROP 03 — STONE',
    sizes: ['S', 'M', 'L'],
    colors: ['Ash Grey', 'Void Black'],
    fit: 'Long. Oversized. One size covers a range.',
    material: 'Wool-blend coating. Cupro lining.',
    care: 'Dry clean only.',
    images: [
      'https://images.pexels.com/photos/14353751/pexels-photo-14353751.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1040882/pexels-photo-1040882.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['Oversized', 'Limited'],
    limited: true,
  },
  {
    id: 'merapi-stone-tee',
    name: 'Merapi Stone Tee',
    subtitle: 'Garment-dyed essential',
    description: 'The essential tee, garment-dyed in volcanic-stone pigment for an uneven, lived depth. A relaxed body with a clean rib collar. The foundation of the wardrobe, treated like a relic.',
    price: 68,
    category: 'Tops',
    drop: 'DROP 04 — ASH',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Stone', 'Ash Grey', 'Void Black'],
    fit: 'Relaxed fit. True to size.',
    material: '240gsm garment-dyed cotton.',
    care: 'Cold wash. Tumble dry low.',
    images: [
      'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/9985771/pexels-photo-9985771.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['Best Seller'],
    bestSeller: true,
  },
  {
    id: 'shadow-drape-pant',
    name: 'Shadow Drape Pant',
    subtitle: 'Pleated wide trouser',
    description: 'A pleated, wide-leg trouser in a fluid wool blend that drapes like shadow. The waistband is clean and faced. A piece that bridges the ceremonial and the everyday — formal weight, streetwear ease.',
    price: 248,
    category: 'Bottoms',
    drop: 'DROP 03 — STONE',
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Void Black', 'Graphite'],
    fit: 'Wide leg. Mid rise. True to size.',
    material: 'Wool-viscose blend. Fluid drape.',
    care: 'Dry clean recommended.',
    images: [
      'https://images.pexels.com/photos/20596908/pexels-photo-20596908.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/19475761/pexels-photo-19475761.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['Limited'],
    limited: true,
  },
  {
    id: 'bronze-relic-cap',
    name: 'Bronze Relic Cap',
    subtitle: 'Washed twill low-profile',
    description: 'A low-profile six-panel cap in washed cotton twill with a muted bronze embroidered monogram at the side. The crown is unstructured, the curve is gentle. A quiet signature.',
    price: 54,
    category: 'Accessories',
    drop: 'DROP 04 — ASH',
    sizes: ['One Size'],
    colors: ['Void Black', 'Stone'],
    fit: 'Adjustable strap. One size.',
    material: 'Washed cotton twill. Bronze thread.',
    care: 'Spot clean.',
    images: [
      'https://images.pexels.com/photos/19475761/pexels-photo-19475761.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/20596908/pexels-photo-20596908.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['New'],
    isNew: true,
  },
  {
    id: 'obsidian-mono-boot',
    name: 'Obsidian Mono Boot',
    subtitle: 'Volcanic-sole leather boot',
    description: 'A monochrome leather boot on a chunked, volcanic-textured sole. The upper is matte, the laces are waxed, the eyelets are darkened. Built to carry weight — a grounded anchor for any silhouette.',
    price: 412,
    category: 'Footwear',
    drop: 'DROP 03 — STONE',
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: ['Void Black'],
    fit: 'True to size. Wide toe box.',
    material: 'Full-grain leather upper. Vulcanized rubber sole.',
    care: 'Condition leather regularly. Protect from prolonged moisture.',
    images: [
      'https://images.pexels.com/photos/14353751/pexels-photo-14353751.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/16053912/pexels-photo-16053912.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['Limited', 'Best Seller'],
    limited: true,
    bestSeller: true,
  },
  {
    id: 'batik-grid-scarf',
    name: 'Batik Grid Scarf',
    subtitle: 'Frayed-edge cotton scarf',
    description: 'A long scarf in tonal batik-grid cotton with frayed ends. Worn as a veil, a wrap, or a layering line. The grid is almost invisible until light catches it — a private pattern.',
    price: 88,
    category: 'Accessories',
    drop: 'DROP 04 — ASH',
    sizes: ['One Size'],
    colors: ['Void Black', 'Ash Grey'],
    fit: '200cm length. One size.',
    material: 'Lightweight cotton. Tonal batik print.',
    care: 'Cold hand wash. Air dry.',
    images: [
      'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7319146/pexels-photo-7319146.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    tags: ['New'],
    isNew: true,
  },
];

export const lookbookImages = [
  {
    src: 'https://images.pexels.com/photos/14353751/pexels-photo-14353751.jpeg?auto=compress&cs=tinysrgb&w=1400',
    caption: 'Temple Relief — Stone campaign',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/17176167/pexels-photo-17176167.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'Shadow study, no.1',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/1040882/pexels-photo-1040882.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'The Veil',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/20596908/pexels-photo-20596908.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'Ritual Silence — street',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/19475761/pexels-photo-19475761.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'Ash drop, no.3',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/16053912/pexels-photo-16053912.jpeg?auto=compress&cs=tinysrgb&w=1400',
    caption: 'Batik geometry — close',
    span: 'col-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/7319146/pexels-photo-7319146.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'Stone crewneck — detail',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=900',
    caption: 'Merapi pigment',
    span: '',
  },
];

export const heroImages = [
  'https://images.pexels.com/photos/14353751/pexels-photo-14353751.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/17176167/pexels-photo-17176167.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/1040882/pexels-photo-1040882.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/20596908/pexels-photo-20596908.jpeg?auto=compress&cs=tinysrgb&w=1200',
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelated(product: Product, count = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, count);
}
