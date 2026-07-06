import { ProductItem } from '@/types';

export const CATALOG: ProductItem[] = [
  {
    id: 'ethiopia-yirg',
    name: 'Aurora Dawn',
    origin: 'Ethiopia • Yirgacheffe',
    price: 22,
    image: '/images/hero-coffee.jpg',
    alt: 'Ethiopia Yirgacheffe AURORA',
    notes: 'Washed • Light-medium. Jasmine, bergamot, blueberry, Earl Grey. Tea-like, luminous.',
    roast: 'Light-Medium',
    sca: '92.4',
    badge: 'Staff pick',
    meta: ['SCA 92.4', '1800–2100m', 'Filter / pour-over']
  },
  {
    id: 'colombia-huila',
    name: 'Finca El Mirador',
    origin: 'Colombia • Huila',
    price: 20,
    image: '/images/coffee-aurora-colombia.jpg',
    alt: 'Colombia Huila AURORA',
    notes: 'Washed • Medium. Stone fruit, caramel, milk chocolate. Daily driver royalty.',
    roast: 'Medium',
    sca: '88.7',
    badge: 'Balanced',
    meta: ['SCA 88.7', '1750–1900m', 'All brew']
  },
  {
    id: 'forge-espresso',
    name: 'Forge Espresso',
    origin: 'Blend • Colombia + Ethiopia',
    price: 21,
    image: '/images/coffee-aurora-espresso.jpg',
    alt: 'Forge Espresso AURORA',
    notes: 'Developed roast. Dark chocolate, black cherry, molasses. Syrupy, endless crema.',
    roast: 'Espresso',
    sca: '89.1',
    badge: 'Espresso',
    meta: ['SCA 89.1', 'Omni-roast', 'Espresso / milk']
  }
];
