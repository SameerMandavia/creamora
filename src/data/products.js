import vanilla from '../assets/vanilla.png'
import chocolate from '../assets/choclate.png'
import pistachio from '../assets/pista-icecream.png'
import strawberry from '../assets/strawberry.png'

export const products = [
  { id: 'vanilla-elite', name: 'Vanilla Élite', category: 'Classics', description: 'Madagascan vanilla, softly spun.', price: 349, rating: 4.9, image: vanilla, badge: 'Bestseller', sizes: ['500 ml', '1 litre'], details: 'A silky, fragrant vanilla made with real Madagascar beans and a slow, gentle churn.' },
  { id: 'belgian-noir', name: 'Belgian Noir', category: 'Chocolate', description: 'Dark chocolate, deeply indulgent.', price: 399, rating: 4.8, image: chocolate, badge: 'New', sizes: ['500 ml', '1 litre'], details: 'A rich Belgian chocolate base with a lingering cocoa finish.' },
  { id: 'pistachio-royale', name: 'Pistachio Royale', category: 'Premium', description: 'Roasted pistachio, a little regal.', price: 429, rating: 4.9, image: pistachio, sizes: ['500 ml', '1 litre'], details: 'Roasted pistachios meet a lush cream base for a flavour that feels effortlessly grand.' },
  { id: 'strawberry-blush', name: 'Strawberry Blush', category: 'Fruit', description: 'Real berries, delicate and bright.', price: 379, rating: 4.7, image: strawberry, sizes: ['500 ml', '1 litre'], details: 'Sun-ripened strawberries folded through fresh cream for a bright, juicy scoop.' },
]
