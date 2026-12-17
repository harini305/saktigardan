export const NAV = [['resort', 'Resort'], ['rooms', 'Rooms'], ['dining', 'Dining'], ['spa', 'Spa'], ['classes', 'Classes'], ['contact', 'Contact']];
export const WA = '6281139619975', MAIL = 'info@saktigarden.com';
export const FACTS = [
  { t: 'Pool', img: 'pool-above', alt: 'The swimming pool seen from above, among palms', back: ['Swimming pool', 'Swim-up bar in the water', 'Sun loungers under parasols'] },
  { t: 'Arrival', img: 'lobby', alt: 'The open lobby with carved wood and stone', back: ['Check-in 14:00', 'Check-out 12:00', 'Airport transfer at extra cost'] },
  { t: 'Garden', img: 'balcony-couple', alt: 'A couple on a balcony above the garden', back: ['Free Wi-Fi', '24-hour room service', 'Laundry and dry cleaning'] },
  { t: 'Morning', img: 'breakfast', alt: 'Breakfast with fruit, eggs and juice', back: ['Breakfast 7:30 to 11:00 AM', 'Welcome drink', 'Daily mineral water'] },
];
export const SPOTS = [
  ['bed', 'Bed', { d: 'bed-down', u: 'bed-up' }], ['day', 'Day bed', { d: 'bed-down2', u: 'window-up' }], ['desk', 'Dressing table', { d: 'dressing', u: 'dressing' }],
  ['tub', 'Bathtub', { d: 'bath', u: 'bath' }], ['wardrobe', 'Wardrobe', { d: 'tv', u: 'tv' }], ['terrace', 'Terrace', { d: 'garden-room', u: 'balcony' }],
];
export const DINING = [
  { k: 'Loji', img: 'loji', alt: 'Loji restaurant at dusk under a timber roof', p: 'Loji cooks with fresh ingredients and takes its lead from local food, from a light snack to a three-course meal. Sit in the open dining room or outside under the stars, with the garden around you. Breakfast is served here from 7:30 to 11:00 AM.', cta: 'Reserve a table', pick: 'Table at Loji' },
  { k: 'Boma Bar', img: 'boma', alt: 'Guests at the swim-up bar while a bartender mixes a drink', p: 'Boma is the swim-up bar, so your seat is in the pool. Order a cocktail in the water, or lounge beside it in the sun. Green walls of fern and palm grow close to the edge, and the bar looks out across the pool.', cta: 'Add a drink at Boma', pick: 'Drinks at Boma Bar' },
  { k: 'Dinner for two', img: 'dinner', alt: 'A candlelit table for two beside the pool', p: 'A table for two is set beside the pool with candles and flower petals. The romantic dinner is IDR 1,815,000 per couple. You can also book a floating breakfast for IDR 363,000 per couple. Please confirm the price when you book.', cta: 'Ask for this dinner', pick: 'Romantic dinner for two' },
];
const pk = (a) => `60 minutes of Balinese massage, then ${a}. Starts with a foot bath and ends with herbal tea and papaya.`;
export const SPA = [
  { k: 'Massages', img: 'spa-massage', alt: 'A therapist giving a massage at Udyana Spa', l: [
    ['Traditional Balinese', [['60', '450.000'], ['90', '605.000']], 'The house signature: palm and thumb pressure with long, gentle strokes and natural essential oils.'],
    ['Deep tissue', [['60', '490.000'], ['90', '665.000']], 'Light strokes first, then deeper pressure, with extra time on the back.'],
    ['Foot reflexology', [['30', '250.000'], ['60', '430.000']], 'Pressure on specific points of the feet, for calm and balance.'],
    ['Back, neck and shoulder', [['60', '450.000']], 'One hour for the back, neck and shoulders, with scented oil.'],
    ['Exotic aromatherapy', [['60', '550.000'], ['90', '755.000']], 'Soft to medium pressure with warm scented oils.'],
    ['Slimming', [['90', '650.000']], 'A firm massage by hand.'],
    ['Shiatsu', [['60', '550.000'], ['90', '755.000']], 'Finger, hand and elbow pressure from Japan, with stretches for the limbs and joints.']] },
  { k: 'Packages', img: 'spa-herbs', alt: 'Spices, marigolds and salt for a Balinese scrub', l: [
    ['Udyana', [['120', '1.350.000']], pk('a chocolate scrub and mask and a flower bath')],
    ['Sakti', [['120', '1.150.000']], pk('a coconut scrub and mask and a citrus bath')],
    ['Balinese', [['120', '1.300.000']], pk('a warm boreh spice scrub and mask and a spice bath')],
    ['Royal', [['120', '1.300.000']], pk('a Japanese scrub, a yoghurt mask and a spice bath')],
    ['Garden', [['120', '1.350.000']], pk('a coffee scrub and mask and a spice flower bath')]] },
  { k: 'Baths', img: 'spa-bath', alt: 'A guest resting in a bath full of flower petals', l: [
    ['Flower bath', [['45', '650.000']], 'A deep tub covered in colourful petals.'],
    ['Spice ritual bath', [['45', '550.000']], 'Betel leaf and tropical herbs in the water.'],
    ['Tropical citrus bath', [['45', '400.000']], 'Citrus, pandan and orange leaves. Good at any time of year.']] },
  { k: 'Facials', img: 'spa-face', alt: 'A therapist massaging a guest’s temples', l: [
    ['Organic facial', [['60', '550.000']], 'Organic cleanser, fresh aloe vera, and a honey and lime massage, with the hands, neck and shoulders included.'],
    ['Uplifting facial', [['30', '350.000']], 'A facial massage with raw honey and vitamin C.']] },
  { k: 'Scrubs', img: 'spa-scrub', alt: 'Glass jars of scrub ingredients beside a red hibiscus', l: [
    ['Coconut', [['45', '620.000']], 'Softens dry skin.'],
    ['Japanese', [['45', '450.000']], 'Hot spring minerals, sea salt, jojoba oil and vitamin E.'],
    ['Boreh', [['45', '650.000']], 'A warming Balinese spice scrub.'],
    ['Chocolate', [['45', '620.000']], 'A gentle scrub that leaves the skin smooth.'],
    ['Coffee', [['45', '400.000']], 'A gentle choice for sensitive skin.']] },
];
export const CLASSES = [
  ['Gamelan', 'c-gamelan', 'Play Balinese melodies on handmade bamboo instruments, guided by local musicians.', 'Bamboo tubes like the ones here', 'A guest learning bamboo gamelan beside a local musician'],
  ['Flute', 'c-flute', 'Learn to play traditional melodies on the flute, a calming instrument.', 'Good for beginners', 'A guest and a teacher playing bamboo flutes'],
  ['Offerings', 'c-offering', 'Make the small square tray of palm leaf and flower petals used for daily offerings in Bali.', 'For in-house guests', 'Guests making flower offerings in the garden'],
  ['Dance', 'c-dance', 'Watch local dancers practise, then join in and learn the gestures of hands, head and eyes.', 'Watch or join', 'Guests learning Balinese dance in an open pavilion'],
  ['Yoga', 'c-yoga', 'An hour of yoga with an experienced teacher, for all levels.', 'Complimentary, Tuesday and Friday, 8:30 to 9:30 AM', 'Three people in a yoga pose beside the garden'],
  ['Cooking', 'c-cooking', 'Cook with local herbs and spices, then eat lunch together. A class in the garden is offered too.', 'Recipe book and certificate included', 'A chef teaching two guests in the kitchen'],
  ['Painting', 'c-painting', 'Paint eggs or rice terraces in the young artist style, or take the classical painting class.', 'Eggs and young artist: daily, 9:00 AM to 4:00 PM', 'Guests painting eggs with a local artist'],
  ['Carving', 'c-carving', 'Work soft stone or wood. Book at least one day ahead.', 'Daily, 9:00 AM to 4:00 PM', 'Guests carving with a local craftsman'],
  ['Batik', 'c-batik', 'Draw with hot wax, dye the cloth and make your own batik.', 'Guided by local artisans', 'Guests drawing batik patterns with a teacher'],
  ['Baskets', 'c-basket', 'Learn the old weaving techniques that turn simple fibres into baskets.', 'A hands-on craft class', 'A teacher helping guests weave'],
  ['Open-top tour', 'c-tour', 'See Bali from a classic Volkswagen. Three hours is IDR 1,029,000, a full day IDR 1,620,510.', 'Please confirm the price when you book', 'A red open-top Volkswagen on a palm-lined road'],
];
