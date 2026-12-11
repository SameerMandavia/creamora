import vanilla from '../assets/vanilla.webp'
import chocolate from '../assets/choclate.webp'
import pistachio from '../assets/pista-icecream.webp'
import strawberry from '../assets/strawberry.webp'
import saltedCaramel from '../assets/salted-caramel.webp'
import blueberryCheesecake from '../assets/blueberry-cheesecake.webp'
import roseCardamom from '../assets/rose-cardamom.webp'
import mangoSaffron from '../assets/mango-saffron.webp'
import monsoonMasalaChai from '../assets/monsoon-masala-chai.webp'
import winterHotChocolateOrange from '../assets/winter-hot-chocolate-orange.webp'
import springHoneyLavender from '../assets/spring-honey-lavender.webp'
import festiveKesarPista from '../assets/festive-kesar-pista.webp'
import tenderCoconut from '../assets/tender-coconut.webp'
import sitaphal from '../assets/sitaphal.webp'
import jackfruit from '../assets/jackfruit.webp'
import kalaJamun from '../assets/kala-jamun.webp'
import rawMangoCoconut from '../assets/raw-mango-coconut.webp'
import muskmelon from '../assets/muskmelon.webp'
import anjeerHoney from '../assets/anjeer-honey.webp'
import roastedAlmondPraline from '../assets/roasted-almond-praline.webp'
import pinkGuavaChilli from '../assets/pink-guava-chilli.webp'
import lycheeRose from '../assets/lychee-rose.webp'
import espressoTiramisu from '../assets/espresso-tiramisu.webp'
import hazelnutPraline from '../assets/hazelnut-praline.webp'
import lemonCheesecake from '../assets/lemon-cheesecake.webp'
import blackCherryChocolate from '../assets/black-cherry-chocolate.webp'
import cookieButter from '../assets/cookie-butter.webp'
import raspberryWhiteChocolate from '../assets/raspberry-white-chocolate.webp'
import chocoChipCookieDough from '../assets/choco-chip-cookie-dough.webp'
import mintChocoChip from '../assets/mint-choco-chip.webp'
import brownieFudge from '../assets/brownie-fudge.webp'
import smores from '../assets/smores.webp'
import peanutButterCup from '../assets/peanut-butter-cup.webp'
import saltedPretzelCaramel from '../assets/salted-pretzel-caramel.webp'
import bananaWalnut from '../assets/banana-walnut.webp'
import pistachioBaklava from '../assets/pistachio-baklava.webp'

export const products = [
  { id: 'vanilla-elite', name: 'Vanilla Élite', category: 'Classics', description: 'Madagascan vanilla, softly spun.', price: 349, rating: 4.9, image: vanilla, badge: 'Bestseller', sizes: ['500 ml', '1 litre'], details: 'A silky, fragrant vanilla made with real Madagascar beans and a slow, gentle churn.' },
  { id: 'belgian-noir', name: 'Belgian Noir', category: 'Chocolate', description: 'Dark chocolate, deeply indulgent.', price: 399, rating: 4.8, image: chocolate, badge: 'New', sizes: ['500 ml', '1 litre'], details: 'A rich Belgian chocolate base with a lingering cocoa finish.' },
  { id: 'pistachio-royale', name: 'Pistachio Royale', category: 'Premium', description: 'Roasted pistachio, a little regal.', price: 429, rating: 4.9, image: pistachio, sizes: ['500 ml', '1 litre'], details: 'Roasted pistachios meet a lush cream base for a flavour that feels effortlessly grand.' },
  { id: 'strawberry-blush', name: 'Strawberry Blush', category: 'Fruit', description: 'Real berries, delicate and bright.', price: 379, rating: 4.7, image: strawberry, sizes: ['500 ml', '1 litre'], details: 'Sun-ripened strawberries folded through fresh cream for a bright, juicy scoop.' },
  { id: 'salted-caramel', name: 'Salted Caramel', category: 'Indulgent', description: 'Buttery caramel, finished with sea salt.', price: 419, rating: 4.8, image: saltedCaramel, badge: 'New', sizes: ['500 ml', '1 litre'], details: 'Slow-cooked caramel folded into a velvety cream base, balanced with delicate flakes of sea salt.' },
  { id: 'blueberry-cheesecake', name: 'Blueberry Cheesecake', category: 'Fruit', description: 'Berry swirl with a cheesecake crumb.', price: 449, rating: 4.8, image: blueberryCheesecake, sizes: ['500 ml', '1 litre'], details: 'A bright blueberry ripple meets a creamy cheesecake base and a gentle biscuit finish.' },
  { id: 'rose-cardamom', name: 'Rose Cardamom', category: 'Premium', description: 'Petal-soft, aromatic and quietly floral.', price: 459, rating: 4.7, image: roseCardamom, badge: 'Limited', sizes: ['500 ml', '1 litre'], details: 'Fragrant rose and warm cardamom create a delicately floral scoop with a pistachio finish.' },
  { id: 'mango-saffron', name: 'Mango Saffron', category: 'Fruit', description: 'Golden Alphonso mango with saffron.', price: 439, rating: 4.9, image: mangoSaffron, sizes: ['500 ml', '1 litre'], details: 'Ripe mango and hand-picked saffron come together in a bright, sunlit seasonal flavour.' },
  { id: 'monsoon-masala-chai', name: 'Monsoon Masala Chai', category: 'Seasonal', season: 'Monsoon', description: 'Creamy chai, cinnamon and cardamom.', price: 429, rating: 4.8, image: monsoonMasalaChai, badge: 'Monsoon', sizes: ['500 ml', '1 litre'], details: 'A cozy masala chai scoop with warming cinnamon, cardamom and a softly spiced finish.' },
  { id: 'winter-hot-chocolate-orange', name: 'Hot Chocolate Orange', category: 'Seasonal', season: 'Winter', description: 'Dark cocoa brightened with orange zest.', price: 449, rating: 4.9, image: winterHotChocolateOrange, badge: 'Winter', sizes: ['500 ml', '1 litre'], details: 'Deep hot chocolate and fragrant orange zest make this the perfect fireside indulgence.' },
  { id: 'spring-honey-lavender', name: 'Honey Lavender', category: 'Seasonal', season: 'Spring', description: 'Botanical lavender with wildflower honey.', price: 439, rating: 4.7, image: springHoneyLavender, badge: 'Spring', sizes: ['500 ml', '1 litre'], details: 'Soft lavender and golden wildflower honey create a delicate, floral spring scoop.' },
  { id: 'festive-kesar-pista', name: 'Festive Kesar Pista', category: 'Seasonal', season: 'Festive', description: 'Saffron, pistachio and rose petals.', price: 479, rating: 4.9, image: festiveKesarPista, badge: 'Festive', sizes: ['500 ml', '1 litre'], details: 'A celebratory blend of saffron, roasted pistachio and rose petals, made for sharing.' },
  { id: 'tender-coconut', name: 'Tender Coconut', category: 'Nature’s Harvest', season: 'Summer', description: 'Young coconut malai, cool and creamy.', price: 429, rating: 4.9, image: tenderCoconut, badge: 'Natural', sizes: ['500 ml', '1 litre'], details: 'Delicate tender coconut malai folded into a cool, silky base for an easy tropical scoop.' },
  { id: 'sitaphal', name: 'Sitaphal Cream', category: 'Nature’s Harvest', season: 'Monsoon', description: 'Custard apple, lush and pulpy.', price: 449, rating: 4.8, image: sitaphal, badge: 'Seasonal', sizes: ['500 ml', '1 litre'], details: 'Luscious custard apple pulp brings a softly tropical sweetness and naturally creamy texture.' },
  { id: 'jackfruit', name: 'Jackfruit Gold', category: 'Nature’s Harvest', season: 'Summer', description: 'Ripe jackfruit, golden and fragrant.', price: 439, rating: 4.7, image: jackfruit, sizes: ['500 ml', '1 litre'], details: 'Fragrant golden jackfruit gives this scoop a sunny tropical character with a honeyed finish.' },
  { id: 'kala-jamun', name: 'Kala Jamun', category: 'Nature’s Harvest', season: 'Monsoon', description: 'Deep jamun, brightened with a berry finish.', price: 449, rating: 4.8, image: kalaJamun, badge: 'Natural', sizes: ['500 ml', '1 litre'], details: 'Deep purple jamun brings a gentle tang and a beautifully layered berry finish.' },
  { id: 'raw-mango-coconut', name: 'Raw Mango Coconut', category: 'Nature’s Harvest', season: 'Summer', description: 'Tart raw mango softened with coconut.', price: 439, rating: 4.8, image: rawMangoCoconut, badge: 'Summer', sizes: ['500 ml', '1 litre'], details: 'A lively raw mango ripple mellowed by creamy coconut for a bright, refreshing scoop.' },
  { id: 'muskmelon-cream', name: 'Muskmelon Cream', category: 'Nature’s Harvest', season: 'Summer', description: 'Sun-ripened melon, light and fragrant.', price: 419, rating: 4.7, image: muskmelon, sizes: ['500 ml', '1 litre'], details: 'Fresh muskmelon brings a gentle sweetness and an airy, fruit-forward finish.' },
  { id: 'anjeer-honey', name: 'Anjeer Honey', category: 'Nature’s Harvest', season: 'Winter', description: 'Soft fig with a golden honey finish.', price: 459, rating: 4.8, image: anjeerHoney, badge: 'Limited', sizes: ['500 ml', '1 litre'], details: 'Luscious fig and wildflower honey create a rich, softly textured winter indulgence.' },
  { id: 'roasted-almond-praline', name: 'Roasted Almond Praline', category: 'Indulgent', season: 'Winter', description: 'Toasted almond, caramel and praline.', price: 469, rating: 4.9, image: roastedAlmondPraline, sizes: ['500 ml', '1 litre'], details: 'Toasted almonds and crisp praline fold through a deeply creamy caramel base.' },
  { id: 'pink-guava-chilli', name: 'Pink Guava Chilli', category: 'Nature’s Harvest', season: 'Monsoon', description: 'Juicy guava with a playful chilli spark.', price: 429, rating: 4.7, image: pinkGuavaChilli, badge: 'New', sizes: ['500 ml', '1 litre'], details: 'Bright pink guava meets a gentle chilli lift for a fruit scoop with a little theatre.' },
  { id: 'lychee-rose', name: 'Lychee Rose', category: 'Nature’s Harvest', season: 'Summer', description: 'Delicate lychee with fresh rose petals.', price: 449, rating: 4.8, image: lycheeRose, sizes: ['500 ml', '1 litre'], details: 'Juicy lychee and soft rose create a graceful, floral flavour made for warm evenings.' },
  { id: 'espresso-tiramisu', name: 'Espresso Tiramisu', category: 'Indulgent', season: 'Winter', description: 'Espresso, cocoa and mascarpone cream.', price: 469, rating: 4.9, image: espressoTiramisu, badge: 'New', sizes: ['500 ml', '1 litre'], details: 'A coffeehouse-inspired scoop layered with espresso, cocoa and a silky mascarpone finish.' },
  { id: 'hazelnut-praline', name: 'Hazelnut Praline', category: 'Indulgent', season: 'Winter', description: 'Roasted hazelnut with caramel crunch.', price: 479, rating: 4.8, image: hazelnutPraline, sizes: ['500 ml', '1 litre'], details: 'Roasted hazelnuts and crisp praline bring a warm, buttery depth to every spoonful.' },
  { id: 'lemon-cheesecake', name: 'Lemon Cheesecake', category: 'Fruit', season: 'Summer', description: 'Zesty lemon with a biscuit crumb.', price: 439, rating: 4.7, image: lemonCheesecake, sizes: ['500 ml', '1 litre'], details: 'A bright lemon cream with cheesecake richness and a delicate biscuit crumb.' },
  { id: 'black-cherry-chocolate', name: 'Black Cherry Chocolate', category: 'Chocolate', season: 'Winter', description: 'Dark chocolate with a cherry ripple.', price: 459, rating: 4.8, image: blackCherryChocolate, sizes: ['500 ml', '1 litre'], details: 'Dark chocolate and ripe black cherry create a beautifully balanced, decadent scoop.' },
  { id: 'cookie-butter', name: 'Cookie Butter', category: 'Indulgent', season: 'Festive', description: 'Spiced biscuit, caramel and cream.', price: 429, rating: 4.8, image: cookieButter, badge: 'Bestseller', sizes: ['500 ml', '1 litre'], details: 'Spiced biscuit and caramel melt into a nostalgic, softly crunchy cream base.' },
  { id: 'raspberry-white-chocolate', name: 'Raspberry White Chocolate', category: 'Fruit', season: 'Spring', description: 'Tart raspberry with white chocolate curls.', price: 449, rating: 4.8, image: raspberryWhiteChocolate, sizes: ['500 ml', '1 litre'], details: 'Bright raspberry ripple meets sweet white chocolate for a fresh yet indulgent finish.' },
  { id: 'choco-chip-cookie-dough', name: 'Choco Chip Cookie Dough', category: 'Texture & Crunch', season: 'Festive', description: 'Creamy vanilla with cookie dough chunks.', price: 439, rating: 4.8, image: chocoChipCookieDough, badge: 'New', sizes: ['500 ml', '1 litre'], details: 'A creamy base packed with chocolate chips and soft cookie dough in every spoonful.' },
  { id: 'mint-choco-chip', name: 'Mint Choco Chip', category: 'Texture & Crunch', season: 'Summer', description: 'Cool mint with dark chocolate chips.', price: 429, rating: 4.7, image: mintChocoChip, sizes: ['500 ml', '1 litre'], details: 'Fresh mint and dark chocolate chips make this scoop crisp, cool and wonderfully nostalgic.' },
  { id: 'brownie-fudge', name: 'Belgian Brownie Fudge', category: 'Chocolate', season: 'Winter', description: 'Dark cocoa with fudgy brownie pieces.', price: 459, rating: 4.9, image: brownieFudge, badge: 'Bestseller', sizes: ['500 ml', '1 litre'], details: 'A dense Belgian cocoa base with fudgy brownie chunks and a deep chocolate finish.' },
  { id: 'smores', name: 'Toasted S’mores', category: 'Texture & Crunch', season: 'Winter', description: 'Chocolate, toasted marshmallow and biscuit.', price: 449, rating: 4.8, image: smores, sizes: ['500 ml', '1 litre'], details: 'Toasted marshmallow, chocolate and graham cracker come together in a cozy campfire-inspired scoop.' },
  { id: 'peanut-butter-cup', name: 'Peanut Butter Cup', category: 'Indulgent', season: 'Festive', description: 'Peanut butter ribbons with chocolate cups.', price: 469, rating: 4.8, image: peanutButterCup, sizes: ['500 ml', '1 litre'], details: 'Silky peanut butter ribbons and chocolate cups create a rich, salty-sweet indulgence.' },
  { id: 'salted-pretzel-caramel', name: 'Salted Pretzel Caramel', category: 'Texture & Crunch', season: 'Festive', description: 'Caramel, pretzel pieces and sea salt.', price: 449, rating: 4.8, image: saltedPretzelCaramel, badge: 'New', sizes: ['500 ml', '1 litre'], details: 'Buttery caramel, crunchy pretzel and flaky sea salt deliver a perfect sweet-savoury finish.' },
  { id: 'banana-walnut', name: 'Banana Walnut', category: 'Texture & Crunch', season: 'Autumn', description: 'Ripe banana with toasted walnuts.', price: 429, rating: 4.7, image: bananaWalnut, sizes: ['500 ml', '1 litre'], details: 'Ripe banana and toasted walnuts bring a warm, nostalgic richness to this scoop.' },
  { id: 'pistachio-baklava', name: 'Pistachio Baklava', category: 'Texture & Crunch', season: 'Festive', description: 'Pistachio, flaky pastry and honey.', price: 479, rating: 4.9, image: pistachioBaklava, badge: 'Limited', sizes: ['500 ml', '1 litre'], details: 'Roasted pistachio, flaky pastry and honey make this a celebratory Creamora signature.' },
]
