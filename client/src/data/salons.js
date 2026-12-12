const unsplash = (id, width = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export const imagePlaceholder =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

export const heroImage = unsplash('1600948836101-f9ffda59d250', 1800);
export const ctaImage = unsplash('1633681926022-84c23e8cb2d6', 1600);

export const featuredSalons = [
  {
    id: 'studio-aurora',
    name: 'Studio Aurora',
    city: 'São Paulo',
    countryCode: 'BR',
    image: unsplash('1633681926022-84c23e8cb2d6', 1000),
    rating: 4.9,
    reviews: 412,
    price: 120,
    currency: 'BRL',
    tags: ['hair', 'color'],
    openNow: true,
  },
  {
    id: 'casa-verde-beauty',
    name: 'Casa Verde Beauty',
    city: 'Rio de Janeiro',
    countryCode: 'BR',
    image: unsplash('1521590832167-7bcbfaa6381f', 1000),
    rating: 4.8,
    reviews: 287,
    price: 95,
    currency: 'BRL',
    tags: ['hair', 'skincare'],
    openNow: true,
  },
  {
    id: 'bela-vista-nails',
    name: 'Bela Vista Nails',
    city: 'Belo Horizonte',
    countryCode: 'BR',
    image: unsplash('1604654894610-df63bc536371', 1000),
    rating: 4.7,
    reviews: 321,
    price: 75,
    currency: 'BRL',
    tags: ['nails'],
    openNow: false,
  },
  {
    id: 'the-gilded-mirror',
    name: 'The Gilded Mirror',
    city: 'New York',
    countryCode: 'US',
    image: unsplash('1560066984-138dadb4c035', 1000),
    rating: 4.9,
    reviews: 530,
    price: 85,
    currency: 'USD',
    tags: ['hair', 'makeup'],
    openNow: true,
  },
  {
    id: 'coastal-glow-salon',
    name: 'Coastal Glow Salon',
    city: 'Miami',
    countryCode: 'US',
    image: unsplash('1522337360788-8b13dee7a37e', 1000),
    rating: 4.8,
    reviews: 366,
    price: 70,
    currency: 'USD',
    tags: ['hair', 'skincare'],
    openNow: true,
  },
  {
    id: 'westline-barbers',
    name: 'Westline Barbers',
    city: 'Los Angeles',
    countryCode: 'US',
    image: unsplash('1503951914875-452162b0f3f1', 1000),
    rating: 4.8,
    reviews: 244,
    price: 40,
    currency: 'USD',
    tags: ['barber'],
    openNow: false,
  },
];

export const categories = [
  { key: 'all', icon: 'sparkles-outline', labelKey: 'categories.all' },
  { key: 'hair', icon: 'flower-outline', labelKey: 'categories.hair' },
  { key: 'barber', icon: 'cut-outline', labelKey: 'categories.barber' },
  { key: 'color', icon: 'color-palette-outline', labelKey: 'categories.color' },
  { key: 'nails', icon: 'hand-left-outline', labelKey: 'categories.nails' },
  { key: 'skincare', icon: 'leaf-outline', labelKey: 'categories.skincare' },
  { key: 'makeup', icon: 'brush-outline', labelKey: 'categories.makeup' },
];

export const platformFeatures = [
  {
    key: 'booking',
    icon: 'calendar-outline',
    titleKey: 'platform.bookingTitle',
    descriptionKey: 'platform.bookingDesc',
  },
  {
    key: 'team',
    icon: 'people-outline',
    titleKey: 'platform.teamTitle',
    descriptionKey: 'platform.teamDesc',
  },
  {
    key: 'payments',
    icon: 'card-outline',
    titleKey: 'platform.paymentsTitle',
    descriptionKey: 'platform.paymentsDesc',
  },
  {
    key: 'clients',
    icon: 'heart-outline',
    titleKey: 'platform.clientsTitle',
    descriptionKey: 'platform.clientsDesc',
  },
];

export const testimonials = [
  {
    key: 'one',
    quoteKey: 'testimonials.one',
    authorKey: 'testimonials.oneAuthor',
    roleKey: 'testimonials.oneRole',
    initials: 'MC',
  },
  {
    key: 'two',
    quoteKey: 'testimonials.two',
    authorKey: 'testimonials.twoAuthor',
    roleKey: 'testimonials.twoRole',
    initials: 'OB',
  },
  {
    key: 'three',
    quoteKey: 'testimonials.three',
    authorKey: 'testimonials.threeAuthor',
    roleKey: 'testimonials.threeRole',
    initials: 'CR',
  },
];

export const footerColumns = [
  {
    key: 'product',
    titleKey: 'footer.product',
    links: [
      { key: 'discover', labelKey: 'footer.discover' },
      { key: 'pricing', labelKey: 'footer.pricing' },
      { key: 'platform', labelKey: 'footer.platform' },
    ],
  },
  {
    key: 'company',
    titleKey: 'footer.company',
    links: [
      { key: 'about', labelKey: 'footer.about' },
      { key: 'careers', labelKey: 'footer.careers' },
      { key: 'press', labelKey: 'footer.press' },
    ],
  },
  {
    key: 'support',
    titleKey: 'footer.support',
    links: [
      { key: 'help', labelKey: 'footer.help' },
      { key: 'contact', labelKey: 'footer.contact' },
      { key: 'privacy', labelKey: 'footer.privacy' },
      { key: 'terms', labelKey: 'footer.terms' },
    ],
  },
];
