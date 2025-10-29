export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  rating: number;
  image: string;
  badge?: string;
}

export const menuItems: MenuItem[] = [
  // Seasonal Specials (8 items)
  {
    id: 1,
    name: "Spring Harvest Bowl",
    description: "Fresh seasonal vegetables including asparagus, peas, and baby carrots tossed with fluffy quinoa and drizzled with creamy tahini dressing",
    price: "$13.99",
    category: "seasonal",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    badge: "Healthy"
  },
  {
    id: 2,
    name: "Summer Berry Parfait",
    description: "Layers of fresh strawberries, blueberries, and raspberries with crunchy granola and rich Greek yogurt, topped with honey drizzle",
    price: "$9.99",
    category: "seasonal",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    badge: "New"
  },
  {
    id: 3,
    name: "Autumn Pumpkin Soup",
    description: "Velvety smooth pumpkin soup infused with aromatic herbs, garnished with crispy croutons and a swirl of cream",
    price: "$8.99",
    category: "seasonal",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    name: "Winter Warmth Stew",
    description: "Hearty vegetable stew featuring root vegetables, lentils, and warming spices, served with artisan fresh-baked bread",
    price: "$12.99",
    category: "seasonal",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    badge: "Chef's Pick"
  },
  {
    id: 5,
    name: "Mango Tango Salad",
    description: "Tropical fresh mango slices with mixed greens, cherry tomatoes, avocado, and tangy lime-cilantro dressing",
    price: "$11.99",
    category: "seasonal",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    badge: "Refreshing"
  },
  {
    id: 6,
    name: "Roasted Butternut Squash",
    description: "Caramelized butternut squash chunks roasted with maple glaze, pecans, and fresh sage on a bed of wild rice",
    price: "$13.49",
    category: "seasonal",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400&h=300&fit=crop"
  },
  {
    id: 7,
    name: "Citrus Blossom Salad",
    description: "Refreshing mix of orange segments, grapefruit, fennel, and arugula with a light honey-ginger vinaigrette",
    price: "$10.99",
    category: "seasonal",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop"
  },
  {
    id: 8,
    name: "Harvest Moon Medley",
    description: "Seasonal root vegetables and sweet potatoes roasted to perfection with rosemary and thyme, served warm",
    price: "$12.49",
    category: "seasonal",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1598511757337-fe2cafc31ba0?w=400&h=300&fit=crop"
  },

  // Set Meals (12 items)
  {
    id: 9,
    name: "Classic Bento Set",
    description: "Traditional Japanese-style meal with steamed jasmine rice, crispy vegetable protein cutlet, seasonal vegetables, and miso soup",
    price: "$15.99",
    category: "set-meals",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
    badge: "Popular"
  },
  {
    id: 10,
    name: "Teriyaki Tofu Bowl",
    description: "Perfectly grilled tofu glazed with house-made teriyaki sauce, served with stir-fried vegetables and steamed rice",
    price: "$13.99",
    category: "set-meals",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop"
  },
  {
    id: 11,
    name: "Mediterranean Platter",
    description: "Authentic combination of crispy falafel, creamy hummus, fresh tabbouleh salad, and warm pita bread with tahini sauce",
    price: "$14.99",
    category: "set-meals",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop"
  },
  {
    id: 12,
    name: "Korean BBQ Bowl",
    description: "Marinated vegetables with Korean spices, steamed rice, spicy kimchi, and seasoned seaweed",
    price: "$16.99",
    category: "set-meals",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=400&h=300&fit=crop",
    badge: "Spicy"
  },
  {
    id: 13,
    name: "Japanese Curry Set",
    description: "Rich golden curry sauce with potatoes, carrots, and onions served over fluffy Japanese rice with pickled vegetables",
    price: "$15.49",
    category: "set-meals",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop"
  },
  {
    id: 14,
    name: "Thai Green Curry Set",
    description: "Aromatic Thai green curry with vegetables, bamboo shoots, and Thai basil served with fragrant jasmine rice",
    price: "$15.99",
    category: "set-meals",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop",
    badge: "Spicy"
  },
  {
    id: 15,
    name: "Vietnamese Pho Set",
    description: "Traditional pho with rice noodles, vegetable broth, fresh herbs, bean sprouts, and lime wedges",
    price: "$14.49",
    category: "set-meals",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop"
  },
  {
    id: 16,
    name: "Indian Thali Platter",
    description: "Authentic Indian meal with dal, vegetable curry, rice, naan bread, raita, and mango chutney",
    price: "$17.99",
    category: "set-meals",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
    badge: "Chef's Pick"
  },
  {
    id: 17,
    name: "Chinese Dim Sum Set",
    description: "Assorted steamed dumplings including vegetable gyoza, shumai, and bao buns with dipping sauces",
    price: "$16.49",
    category: "set-meals",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop"
  },
  {
    id: 18,
    name: "Mexican Fiesta Bowl",
    description: "Seasoned black beans, cilantro-lime rice, guacamole, pico de gallo, corn salsa, and crispy tortilla strips",
    price: "$14.99",
    category: "set-meals",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop"
  },
  {
    id: 19,
    name: "Hawaiian Poke Bowl",
    description: "Fresh marinated vegetables, edamame, avocado, cucumber, and seaweed salad over sushi rice",
    price: "$15.99",
    category: "set-meals",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    badge: "Healthy"
  },
  {
    id: 20,
    name: "Buddha Bowl Deluxe",
    description: "Nutrient-packed bowl with quinoa, roasted chickpeas, sweet potato, kale, and tahini dressing",
    price: "$13.99",
    category: "set-meals",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    badge: "Healthy"
  },

  // Noodles (12 items)
  {
    id: 21,
    name: "Spicy Sesame Noodles",
    description: "Hand-pulled wheat noodles tossed in fiery chili oil with crushed peanuts, scallions, and sesame seeds",
    price: "$12.99",
    category: "noodles",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=300&fit=crop",
    badge: "Spicy"
  },
  {
    id: 22,
    name: "Udon Noodle Soup",
    description: "Thick, chewy udon noodles swimming in rich umami broth with shiitake mushrooms, bok choy, and scallions",
    price: "$14.99",
    category: "noodles",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1618841557871-b4664fbf0cb3?w=400&h=300&fit=crop"
  },
  {
    id: 23,
    name: "Pad Thai",
    description: "Classic Thai stir-fried rice noodles with bean sprouts, egg, peanuts, and tangy tamarind sauce",
    price: "$13.99",
    category: "noodles",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop",
    badge: "Popular"
  },
  {
    id: 24,
    name: "Ramen Bowl",
    description: "Rich tonkotsu-style broth with wavy noodles, soft-boiled egg, bamboo shoots, nori, and corn",
    price: "$15.99",
    category: "noodles",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
    badge: "Chef's Pick"
  },
  {
    id: 25,
    name: "Singapore Noodles",
    description: "Thin rice vermicelli stir-fried with curry powder, crisp vegetables, and sweet-spicy sauce",
    price: "$13.49",
    category: "noodles",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop"
  },
  {
    id: 26,
    name: "Dan Dan Noodles",
    description: "Sichuan specialty with wheat noodles in spicy peanut sauce, chili oil, and Sichuan peppercorns",
    price: "$12.49",
    category: "noodles",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop",
    badge: "Spicy"
  },
  {
    id: 27,
    name: "Chow Mein",
    description: "Crispy-fried egg noodles topped with colorful stir-fried vegetables in savory brown sauce",
    price: "$13.99",
    category: "noodles",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop"
  },
  {
    id: 28,
    name: "Yaki Soba",
    description: "Japanese stir-fried buckwheat noodles with cabbage, carrots, and sweet-savory sauce",
    price: "$12.99",
    category: "noodles",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=300&fit=crop"
  },
  {
    id: 29,
    name: "Pho Bo",
    description: "Vietnamese rice noodle soup with aromatic star anise broth, fresh herbs, and lime",
    price: "$14.49",
    category: "noodles",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop"
  },
  {
    id: 30,
    name: "Lo Mein",
    description: "Soft egg noodles tossed with vegetables in a light garlic soy sauce",
    price: "$12.99",
    category: "noodles",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=300&fit=crop"
  },
  {
    id: 31,
    name: "Soba Noodle Salad",
    description: "Chilled buckwheat noodles with cucumber, edamame, and sesame-ginger dressing",
    price: "$11.99",
    category: "noodles",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=300&fit=crop",
    badge: "Refreshing"
  },
  {
    id: 32,
    name: "Glass Noodle Stir Fry",
    description: "Transparent mung bean noodles stir-fried with colorful bell peppers and mushrooms",
    price: "$13.49",
    category: "noodles",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop"
  },

  // Local Delights (10 items)
  {
    id: 33,
    name: "Laksa Noodle Soup",
    description: "Creamy coconut curry broth with rice noodles, tofu puffs, bean sprouts, and aromatic laksa leaves",
    price: "$13.99",
    category: "local",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
    badge: "Chef's Pick"
  },
  {
    id: 34,
    name: "Thai Basil Rice",
    description: "Fragrant jasmine rice stir-fried with holy basil, chili, garlic, and vegetables",
    price: "$11.99",
    category: "local",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop"
  },
  {
    id: 35,
    name: "Hainanese Rice",
    description: "Aromatic chicken-flavored rice served with fresh ginger-scallion sauce and chili sauce",
    price: "$12.99",
    category: "local",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&h=300&fit=crop"
  },
  {
    id: 36,
    name: "Nasi Lemak",
    description: "Malaysian coconut rice with sambal, crispy anchovies, peanuts, cucumber, and egg",
    price: "$13.49",
    category: "local",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
    badge: "Popular"
  },
  {
    id: 37,
    name: "Char Kway Teow",
    description: "Wok-fried flat rice noodles with bean sprouts, Chinese chives, and dark soy sauce",
    price: "$12.49",
    category: "local",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=300&fit=crop"
  },
  {
    id: 38,
    name: "Satay Skewers Set",
    description: "Grilled vegetable skewers marinated in turmeric and lemongrass, served with rich peanut sauce",
    price: "$14.99",
    category: "local",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop"
  },
  {
    id: 39,
    name: "Rojak",
    description: "Traditional fruit and vegetable salad with sweet-spicy peanut sauce and sesame seeds",
    price: "$10.99",
    category: "local",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop"
  },
  {
    id: 40,
    name: "Popiah (Spring Rolls)",
    description: "Fresh spring rolls filled with julienned vegetables, sweet sauce, and crushed peanuts",
    price: "$9.99",
    category: "local",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1625521399824-97799ea56490?w=400&h=300&fit=crop"
  },
  {
    id: 41,
    name: "Mee Goreng",
    description: "Indonesian stir-fried yellow noodles with vegetables, egg, and sweet-spicy sauce",
    price: "$12.99",
    category: "local",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop"
  },
  {
    id: 42,
    name: "Rendang Bowl",
    description: "Aromatic rendang curry with coconut rice, crispy shallots, and cucumber slices",
    price: "$15.49",
    category: "local",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop",
    badge: "Spicy"
  },

  // Burgers & Wraps (10 items)
  {
    id: 43,
    name: "Plant-Based Deluxe Burger",
    description: "Premium plant-based patty with fresh avocado, crispy lettuce, tomato, and special house sauce on brioche bun",
    price: "$14.99",
    category: "burgers",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop",
    badge: "New"
  },
  {
    id: 44,
    name: "Asian Fusion Wrap",
    description: "Crispy vegetables with hoisin sauce, pickled carrots, cilantro, and sriracha mayo in soft flour tortilla",
    price: "$11.99",
    category: "burgers",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop"
  },
  {
    id: 45,
    name: "Mushroom Swiss Burger",
    description: "Grilled portobello mushroom cap with melted Swiss cheese, caramelized onions, and garlic aioli",
    price: "$13.99",
    category: "burgers",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop"
  },
  {
    id: 46,
    name: "Mediterranean Wrap",
    description: "Crispy falafel balls with hummus, fresh tomatoes, cucumbers, lettuce, and tahini sauce",
    price: "$10.99",
    category: "burgers",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop"
  },
  {
    id: 47,
    name: "BBQ Veggie Burger",
    description: "Smoky BBQ sauce with crispy onion rings, coleslaw, and pickles on toasted sesame bun",
    price: "$12.99",
    category: "burgers",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop"
  },
  {
    id: 48,
    name: "Teriyaki Chicken Wrap",
    description: "Grilled chicken glazed with teriyaki sauce, cabbage slaw, and wasabi mayo",
    price: "$12.49",
    category: "burgers",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1626082910581-9014eb1db52e?w=400&h=300&fit=crop"
  },
  {
    id: 49,
    name: "Spicy Bean Burger",
    description: "Black bean patty with jalapeños, pepper jack cheese, salsa, and chipotle mayo",
    price: "$12.99",
    category: "burgers",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop",
    badge: "Spicy"
  },
  {
    id: 50,
    name: "Caesar Chicken Wrap",
    description: "Grilled chicken with romaine lettuce, parmesan cheese, croutons, and Caesar dressing",
    price: "$11.99",
    category: "burgers",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop"
  },
  {
    id: 51,
    name: "Hawaiian Burger",
    description: "Grilled pineapple, teriyaki glaze, lettuce, tomato, and coconut-lime sauce",
    price: "$13.49",
    category: "burgers",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop"
  },
  {
    id: 52,
    name: "Buffalo Cauliflower Wrap",
    description: "Crispy buffalo cauliflower with ranch dressing, lettuce, and celery in whole wheat wrap",
    price: "$11.49",
    category: "burgers",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop",
    badge: "Spicy"
  },

  // Sides (12 items)
  {
    id: 53,
    name: "Crispy Spring Rolls",
    description: "Golden-fried vegetable rolls filled with cabbage, carrots, and glass noodles, served with sweet chili sauce",
    price: "$6.99",
    category: "sides",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1625521399824-97799ea56490?w=400&h=300&fit=crop"
  },
  {
    id: 54,
    name: "Edamame & Sea Salt",
    description: "Steamed young soybeans in pods tossed with flaky sea salt and sesame oil",
    price: "$5.99",
    category: "sides",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1586349600552-72c625e08f39?w=400&h=300&fit=crop"
  },
  {
    id: 55,
    name: "Kimchi",
    description: "Traditional Korean fermented napa cabbage with gochugaru chili flakes and garlic",
    price: "$4.99",
    category: "sides",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1580734365717-dfa74c684813?w=400&h=300&fit=crop",
    badge: "Spicy"
  },
  {
    id: 56,
    name: "Miso Soup",
    description: "Classic Japanese soup with fermented miso paste, soft tofu cubes, wakame seaweed, and scallions",
    price: "$3.99",
    category: "sides",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop"
  },
  {
    id: 57,
    name: "Seaweed Salad",
    description: "Marinated wakame seaweed with cucumber, sesame seeds, and tangy rice vinegar dressing",
    price: "$6.49",
    category: "sides",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=400&h=300&fit=crop"
  },
  {
    id: 58,
    name: "Garlic Bread",
    description: "Toasted artisan bread generously brushed with roasted garlic butter and fresh parsley",
    price: "$4.99",
    category: "sides",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1573140401552-70c5c7d930aa?w=400&h=300&fit=crop"
  },
  {
    id: 59,
    name: "Sweet Potato Fries",
    description: "Crispy-fried sweet potato batons served with honey-sriracha mayo dipping sauce",
    price: "$5.99",
    category: "sides",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop"
  },
  {
    id: 60,
    name: "Gyoza Dumplings",
    description: "Pan-fried Japanese dumplings filled with vegetables and served with soy-vinegar dipping sauce",
    price: "$7.99",
    category: "sides",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop"
  },
  {
    id: 61,
    name: "Onion Rings",
    description: "Beer-battered crispy onion rings with tangy chipotle mayo",
    price: "$5.49",
    category: "sides",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop"
  },
  {
    id: 62,
    name: "Coleslaw",
    description: "Crunchy cabbage and carrot slaw with creamy mayonnaise dressing",
    price: "$4.49",
    category: "sides",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1474440692490-2e83ae13ba29?w=400&h=300&fit=crop"
  },
  {
    id: 63,
    name: "Corn Fritters",
    description: "Golden-fried corn cakes with herbs, served with sour cream",
    price: "$6.49",
    category: "sides",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1625521399824-97799ea56490?w=400&h=300&fit=crop"
  },
  {
    id: 64,
    name: "Truffle Fries",
    description: "Crispy french fries tossed with truffle oil, parmesan, and fresh herbs",
    price: "$7.49",
    category: "sides",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop",
    badge: "Popular"
  },

  // Beverages (12 items)
  {
    id: 65,
    name: "Fresh Fruit Smoothie",
    description: "Creamy blend of seasonal tropical fruits, banana, Greek yogurt, and honey",
    price: "$7.99",
    category: "beverages",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=300&fit=crop",
    badge: "Refreshing"
  },
  {
    id: 66,
    name: "Green Tea Latte",
    description: "Premium matcha green tea powder whisked with steamed milk and light sweetness",
    price: "$5.99",
    category: "beverages",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&h=300&fit=crop"
  },
  {
    id: 67,
    name: "Thai Iced Tea",
    description: "Traditional Thai tea with spices, sweetened condensed milk, and served over ice",
    price: "$4.99",
    category: "beverages",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1552345387-bf075924601e?w=400&h=300&fit=crop",
    badge: "Popular"
  },
  {
    id: 68,
    name: "Fresh Coconut Water",
    description: "Pure young coconut water served chilled, naturally sweet and hydrating",
    price: "$6.99",
    category: "beverages",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?w=400&h=300&fit=crop"
  },
  {
    id: 69,
    name: "Bubble Tea",
    description: "Taiwanese milk tea with chewy tapioca pearls and your choice of sweetness level",
    price: "$6.49",
    category: "beverages",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1525385444499-3e6a3e5e9e75?w=400&h=300&fit=crop"
  },
  {
    id: 70,
    name: "Lemonade",
    description: "Fresh-squeezed lemon juice with pure cane sugar, served ice-cold",
    price: "$4.49",
    category: "beverages",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f8d?w=400&h=300&fit=crop",
    badge: "Refreshing"
  },
  {
    id: 71,
    name: "Vietnamese Iced Coffee",
    description: "Strong Vietnamese coffee with sweetened condensed milk over ice",
    price: "$5.49",
    category: "beverages",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop"
  },
  {
    id: 72,
    name: "Mango Lassi",
    description: "Indian yogurt drink blended with sweet mango pulp and cardamom",
    price: "$6.49",
    category: "beverages",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=400&h=300&fit=crop"
  },
  {
    id: 73,
    name: "Iced Chocolate",
    description: "Rich chocolate milk blended with ice and topped with whipped cream",
    price: "$5.99",
    category: "beverages",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1542990253-a781e04c0082?w=400&h=300&fit=crop"
  },
  {
    id: 74,
    name: "Jasmine Tea",
    description: "Delicate jasmine flowers infused with green tea leaves, served hot or iced",
    price: "$3.99",
    category: "beverages",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&h=300&fit=crop"
  },
  {
    id: 75,
    name: "Watermelon Juice",
    description: "Fresh-pressed watermelon juice with mint leaves, served over crushed ice",
    price: "$5.99",
    category: "beverages",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop",
    badge: "Refreshing"
  },
  {
    id: 76,
    name: "Teh Tarik",
    description: "Malaysian pulled tea with condensed milk, frothed to perfection",
    price: "$4.99",
    category: "beverages",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1552345387-bf075924601e?w=400&h=300&fit=crop"
  }
];
