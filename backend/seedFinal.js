import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';

dotenv.config();

const products = [
  // Vegetables
  { name: "Potato 1 kg", price: 35, offerPrice: 30, category: "Vegetables", rating: 4.5, description: ["Fresh farm potatoes"], image: ["potato_image_1.png"] },
  { name: "Tomato 1 kg", price: 50, offerPrice: 40, category: "Vegetables", rating: 4.3, description: ["Juicy red tomatoes"], image: ["tomato_image.png"] },
  { name: "Carrot 500g", price: 30, offerPrice: 25, category: "Vegetables", rating: 4.6, description: ["Crispy orange carrots"], image: ["carrot_image.png"] },
  { name: "Spinach 250g", price: 20, offerPrice: 15, category: "Vegetables", rating: 4.7, description: ["Fresh green spinach leaves"], image: ["spinach_image_1.png"] },
  { name: "Onion 1 kg", price: 40, offerPrice: 35, category: "Vegetables", rating: 4.4, description: ["Pungent red onions"], image: ["onion_image_1.png"] },
  { name: "Broccoli 1 pc", price: 80, offerPrice: 60, category: "Vegetables", rating: 4.8, description: ["Fresh green broccoli"], image: ["product_69ef033b2cfc21d52bf0175c.png"] },
  { name: "Cabbage 1 pc", price: 30, offerPrice: 20, category: "Vegetables", rating: 4.2, description: ["Crispy fresh cabbage"], image: ["product_69ef033b2cfc21d52bf0175d.png"] },
  { name: "Bell Pepper 500g", price: 60, offerPrice: 45, category: "Vegetables", rating: 4.5, description: ["Mixed color bell peppers"], image: ["product_69ef033b2cfc21d52bf0175e.png"] },
  { name: "Cucumber 1 kg", price: 40, offerPrice: 30, category: "Vegetables", rating: 4.3, description: ["Cool and fresh cucumbers"], image: ["product_69ef033b2cfc21d52bf0175f.png"] },
  { name: "Garlic 250g", price: 70, offerPrice: 50, category: "Vegetables", rating: 4.6, description: ["Pungent fresh garlic"], image: ["potato_image_1.png"] }, 
  { name: "Ginger 250g", price: 55, offerPrice: 40, category: "Vegetables", rating: 4.5, description: ["Fresh spicy ginger"], image: ["carrot_image.png"] }, 
  { name: "Cauliflower 1 pc", price: 45, offerPrice: 35, category: "Vegetables", rating: 4.4, description: ["Fresh white cauliflower"], image: ["product_69ef033b2cfc21d52bf0175d.png"] }, 
  { name: "Green Peas 500g", price: 60, offerPrice: 40, category: "Vegetables", rating: 4.7, description: ["Sweet green peas"], image: ["spinach_image_1.png"] }, 
  { name: "Lady Finger 500g", price: 35, offerPrice: 25, category: "Vegetables", rating: 4.3, description: ["Fresh Okra"], image: ["spinach_image_1.png"] }, 

  // Fruits
  { name: "Apple 1 kg", price: 150, offerPrice: 120, category: "Fruits", rating: 4.6, description: ["Sweet red apples"], image: ["apple_image.png"] },
  { name: "Orange 1 kg", price: 100, offerPrice: 80, category: "Fruits", rating: 4.5, description: ["Juicy oranges"], image: ["orange_image.png"] },
  { name: "Banana 1 kg", price: 50, offerPrice: 40, category: "Fruits", rating: 4.4, description: ["Ripe yellow bananas"], image: ["banana_image_1.png"] },
  { name: "Mango 1 kg", price: 200, offerPrice: 150, category: "Fruits", rating: 4.8, description: ["Sweet Alphonso mangoes"], image: ["mango_image_1.png"] },
  { name: "Grapes 500g", price: 80, offerPrice: 60, category: "Fruits", rating: 4.7, description: ["Fresh green grapes"], image: ["grapes_image_1.png"] },
  { name: "Watermelon 1 pc", price: 70, offerPrice: 50, category: "Fruits", rating: 4.5, description: ["Sweet large watermelon"], image: ["real_watermelon.jpg"] },
  { name: "Pineapple 1 pc", price: 110, offerPrice: 80, category: "Fruits", rating: 4.6, description: ["Fresh whole pineapple"], image: ["real_pineapple.jpg"] },
  { name: "Papaya 1 pc", price: 60, offerPrice: 40, category: "Fruits", rating: 4.3, description: ["Ripe sweet papaya"], image: ["real_papaya.jpg"] },
  { name: "Pomegranate 1 kg", price: 220, offerPrice: 180, category: "Fruits", rating: 4.7, description: ["Juicy red pomegranate"], image: ["real_pomegranate.jpg"] },
  { name: "Guava 1 kg", price: 90, offerPrice: 60, category: "Fruits", rating: 4.4, description: ["Fresh green guava"], image: ["real_guava.jpg"] },
  { name: "Strawberry 200g", price: 130, offerPrice: 100, category: "Fruits", rating: 4.9, description: ["Fresh red strawberries"], image: ["apple_image.png"] }, 
  { name: "Kiwi 3 pcs", price: 120, offerPrice: 90, category: "Fruits", rating: 4.6, description: ["Zesty green kiwi"], image: ["grapes_image_1.png"] }, 

  // Dairy
  { name: "Amul Milk 1L", price: 65, offerPrice: 60, category: "Dairy", rating: 4.5, description: ["Fresh full cream milk"], image: ["amul_milk_image.png"] },
  { name: "Paneer 200g", price: 95, offerPrice: 85, category: "Dairy", rating: 4.6, description: ["Soft fresh paneer"], image: ["paneer_image.png"] },
  { name: "Eggs 12 pcs", price: 80, offerPrice: 70, category: "Dairy", rating: 4.4, description: ["Fresh farm eggs"], image: ["eggs_image.png"] },
  { name: "Fresh Yogurt 400g", price: 60, offerPrice: 50, category: "Dairy", rating: 4.5, description: ["Creamy fresh yogurt"], image: ["yogurt_image_1.png"] },
  { name: "Amul Butter 500g", price: 270, offerPrice: 250, category: "Dairy", rating: 4.7, description: ["Classic salted butter"], image: ["dairy_product_image.png"] },
  { name: "Pure Ghee 1L", price: 650, offerPrice: 600, category: "Dairy", rating: 4.8, description: ["Pure cow ghee"], image: ["dairy_product_image.png"] },
  { name: "Cheese 200g", price: 140, offerPrice: 120, category: "Dairy", rating: 4.6, description: ["Processed cheese slices"], image: ["paneer_image_2.png"] },
  { name: "Tofu 200g", price: 90, offerPrice: 70, category: "Dairy", rating: 4.3, description: ["Organic soy tofu"], image: ["dairy_product_image.png"] },

  // Grains & Pulses
  { name: "Basmati Rice 1 kg", price: 120, offerPrice: 100, category: "Grains", rating: 4.7, description: ["Long grain aromatic rice"], image: ["basmati_rice_image.png"] },
  { name: "Wheat Flour 5 kg", price: 250, offerPrice: 200, category: "Grains", rating: 4.6, description: ["Chakki fresh atta"], image: ["wheat_flour_image.png"] },
  { name: "Toor Dal 1 kg", price: 130, offerPrice: 110, category: "Grains", rating: 4.5, description: ["Split pigeon peas"], image: ["dal_image.png"] },
  { name: "Sugar 1 kg", price: 55, offerPrice: 45, category: "Grains", rating: 4.4, description: ["Refined white sugar"], image: ["sugar_image.png"] },
  { name: "Salt 1 kg", price: 25, offerPrice: 20, category: "Grains", rating: 4.3, description: ["Iodized table salt"], image: ["salt_image.png"] },
  { name: "Brown Rice 1 kg", price: 110, offerPrice: 90, category: "Grains", rating: 4.5, description: ["Healthy brown rice"], image: ["brown_rice_image.png"] },
  { name: "Rolled Oats 1 kg", price: 220, offerPrice: 180, category: "Grains", rating: 4.7, description: ["Whole grain oats"], image: ["grain_image.png"] },
  { name: "Chickpeas 1 kg", price: 110, offerPrice: 90, category: "Grains", rating: 4.6, description: ["White garbanzo beans"], image: ["dal_image.png"] },
  { name: "Kidney Beans 1 kg", price: 150, offerPrice: 120, category: "Grains", rating: 4.5, description: ["Red Rajma beans"], image: ["dal_image.png"] },

  // Bakery
  { name: "Brown Bread 400g", price: 50, offerPrice: 40, category: "Bakery", rating: 4.4, description: ["Whole wheat brown bread"], image: ["brown_bread_image.png"] },
  { name: "Whole Bread 400g", price: 45, offerPrice: 35, category: "Bakery", rating: 4.3, description: ["Soft white bread"], image: ["whole_wheat_bread_image.png"] },
  { name: "Butter Croissant 100g", price: 70, offerPrice: 50, category: "Bakery", rating: 4.6, description: ["Flaky butter croissant"], image: ["butter_croissant_image.png"] },
  { name: "Chocolate Cake 500g", price: 450, offerPrice: 350, category: "Bakery", rating: 4.8, description: ["Rich chocolate truffle cake"], image: ["chocolate_cake_image.png"] },
  { name: "Vanilla Muffins 6 pcs", price: 160, offerPrice: 120, category: "Bakery", rating: 4.5, description: ["Soft vanilla muffins"], image: ["vanilla_muffins_image.png"] },
  { name: "Garlic Bread 200g", price: 80, offerPrice: 60, category: "Bakery", rating: 4.4, description: ["Toasted garlic bread"], image: ["bakery_image.png"] },

  // Drinks
  { name: "Coca-Cola 1.5L", price: 100, offerPrice: 90, category: "Drinks", rating: 4.5, description: ["Original taste cola"], image: ["coca_cola_image.png"] },
  { name: "Pepsi 1.5L", price: 95, offerPrice: 85, category: "Drinks", rating: 4.4, description: ["Classic pepsi drink"], image: ["pepsi_image.png"] },
  { name: "Sprite 1.5L", price: 100, offerPrice: 90, category: "Drinks", rating: 4.5, description: ["Lemon lime soda"], image: ["sprite_image_1.png"] },
  { name: "Fanta 1.5L", price: 100, offerPrice: 90, category: "Drinks", rating: 4.4, description: ["Orange flavor soda"], image: ["fanta_image_1.png"] },
  { name: "Thums Up 1.5L", price: 100, offerPrice: 90, category: "Drinks", rating: 4.6, description: ["Strong carbonated cola"], image: ["product_69ef033b2cfc21d52bf0176d.png"] },
  { name: "Limca 1.5L", price: 95, offerPrice: 85, category: "Drinks", rating: 4.3, description: ["Refreshing lime drink"], image: ["bottles_image.png"] },
  { name: "Maaza 1.2L", price: 90, offerPrice: 75, category: "Drinks", rating: 4.7, description: ["Real mango fruit drink"], image: ["bottles_image.png"] },
  { name: "Appy Fizz 1L", price: 70, offerPrice: 60, category: "Drinks", rating: 4.5, description: ["Sparkling apple drink"], image: ["bottles_image.png"] },
  { name: "Mountain Dew 1.5L", price: 100, offerPrice: 90, category: "Drinks", rating: 4.4, description: ["Citrus blast soda"], image: ["bottles_image.png"] },

  // Snacks & Instant
  { name: "Maggi Noodles 280g", price: 50, offerPrice: 45, category: "Instant", rating: 4.8, description: ["2-minute instant noodles"], image: ["maggi_image.png"] },
  { name: "Top Ramen 270g", price: 48, offerPrice: 40, category: "Instant", rating: 4.4, description: ["Authentic ramen flavor"], image: ["top_ramen_image.png"] },
  { name: "Knorr Cup Soup 70g", price: 40, offerPrice: 30, category: "Instant", rating: 4.5, description: ["Hot tomato soup"], image: ["knorr_soup_image.png"] },
  { name: "Yippee Noodles 260g", price: 50, offerPrice: 42, category: "Instant", rating: 4.3, description: ["Long and non-sticky noodles"], image: ["yippee_image.png"] },
  { name: "Pasta 500g", price: 80, offerPrice: 60, category: "Instant", rating: 4.5, description: ["Durum wheat pasta"], image: ["maggi_image.png"] }, 

  // Extra 50
  { name: "Lady Finger 250g", price: 20, offerPrice: 15, category: "Vegetables", rating: 4.2, description: ["Fresh Okra"], image: ["spinach_image_1.png"] },
  { name: "Bitter Gourd 500g", price: 40, offerPrice: 30, category: "Vegetables", rating: 4.1, description: ["Healthy bitter gourd"], image: ["spinach_image_1.png"] },
  { name: "Bottle Gourd 1 pc", price: 35, offerPrice: 25, category: "Vegetables", rating: 4.3, description: ["Fresh bottle gourd"], image: ["carrot_image.png"] },
  { name: "Radish 500g", price: 30, offerPrice: 20, category: "Vegetables", rating: 4.2, description: ["Crispy white radish"], image: ["carrot_image.png"] },
  { name: "Beetroot 500g", price: 45, offerPrice: 30, category: "Vegetables", rating: 4.5, description: ["Deep red beetroot"], image: ["potato_image_1.png"] },
  { name: "Sweet Potato 1 kg", price: 80, offerPrice: 60, category: "Vegetables", rating: 4.4, description: ["Fiber-rich sweet potato"], image: ["potato_image_2.png"] },
  { name: "Lemon 250g", price: 40, offerPrice: 30, category: "Fruits", rating: 4.6, description: ["Zesty fresh lemons"], image: ["orange_image.png"] },
  { name: "Pear 1 kg", price: 180, offerPrice: 140, category: "Fruits", rating: 4.5, description: ["Sweet crunchy pears"], image: ["apple_image.png"] },
  { name: "Peach 500g", price: 140, offerPrice: 100, category: "Fruits", rating: 4.4, description: ["Velvety fresh peaches"], image: ["apple_image.png"] },
  { name: "Plum 500g", price: 160, offerPrice: 120, category: "Fruits", rating: 4.5, description: ["Sweet and tangy plums"], image: ["apple_image.png"] },
  { name: "Coconut 1 pc", price: 50, offerPrice: 40, category: "Fruits", rating: 4.7, description: ["Fresh brown coconut"], image: ["orange_image.png"] },
  { name: "Margarine 500g", price: 100, offerPrice: 80, category: "Dairy", rating: 4.1, description: ["Smooth table margarine"], image: ["dairy_product_image.png"] },
  { name: "Curd 500g", price: 50, offerPrice: 40, category: "Dairy", rating: 4.6, description: ["Fresh thick curd"], image: ["yogurt_image_1.png"] },
  { name: "Whipping Cream 250ml", price: 150, offerPrice: 120, category: "Dairy", rating: 4.5, description: ["High-fat whipping cream"], image: ["dairy_product_image.png"] },
  { name: "Semolina 1 kg", price: 80, offerPrice: 60, category: "Grains", rating: 4.4, description: ["Fine wheat semolina"], image: ["grain_image.png"] },
  { name: "Vermicelli 500g", price: 60, offerPrice: 40, category: "Grains", rating: 4.3, description: ["Roasted vermicelli"], image: ["grain_image.png"] },
  { name: "Quinoa 500g", price: 350, offerPrice: 250, category: "Grains", rating: 4.8, description: ["Organic white quinoa"], image: ["grain_image.png"] },
  { name: "Donuts 4 pcs", price: 200, offerPrice: 150, category: "Bakery", rating: 4.7, description: ["Assorted glazed donuts"], image: ["bakery_image.png"] },
  { name: "Apple Pie 1 pc", price: 120, offerPrice: 80, category: "Bakery", rating: 4.6, description: ["Warm flaky apple pie"], image: ["bakery_image.png"] },
  { name: "Frooti 1.2L", price: 85, offerPrice: 70, category: "Drinks", rating: 4.6, description: ["Mango fruit drink"], image: ["bottles_image.png"] },
  { name: "Real Orange Juice 1L", price: 130, offerPrice: 110, category: "Drinks", rating: 4.5, description: ["100% orange juice"], image: ["bottles_image.png"] },
  { name: "Red Bull 250ml", price: 125, offerPrice: 115, category: "Drinks", rating: 4.8, description: ["Energy drink"], image: ["bottles_image.png"] },
  { name: "Monster Energy 500ml", price: 120, offerPrice: 110, category: "Drinks", rating: 4.7, description: ["Powerful energy drink"], image: ["bottles_image.png"] },
  { name: "Mineral Water 1L", price: 25, offerPrice: 20, category: "Drinks", rating: 4.9, description: ["Pure mineral water"], image: ["bottles_image.png"] },
  { name: "Lay's Classic Chips", price: 25, offerPrice: 20, category: "Instant", rating: 4.6, description: ["Salted potato chips"], image: ["maggi_image.png"] },
  { name: "Oreo Biscuits 120g", price: 40, offerPrice: 30, category: "Instant", rating: 4.7, description: ["Chocolate sandwich biscuits"], image: ["maggi_image.png"] },
  { name: "Parle-G 250g", price: 20, offerPrice: 15, category: "Instant", rating: 4.9, description: ["World's largest selling biscuit"], image: ["maggi_image.png"] },
  { name: "Sunflower Oil 1L", price: 180, offerPrice: 150, category: "Instant", rating: 4.5, description: ["Healthy cooking oil"], image: ["bottles_image.png"] },
  { name: "Olive Oil 500ml", price: 550, offerPrice: 450, category: "Instant", rating: 4.8, description: ["Extra virgin olive oil"], image: ["bottles_image.png"] },
  { name: "Turmeric Powder 200g", price: 80, offerPrice: 60, category: "Instant", rating: 4.7, description: ["Pure grounded turmeric"], image: ["grain_image.png"] },
  { name: "Chilli Powder 200g", price: 90, offerPrice: 70, category: "Instant", rating: 4.6, description: ["Spicy red chilli powder"], image: ["grain_image.png"] },
  { name: "Black Pepper 100g", price: 110, offerPrice: 80, category: "Instant", rating: 4.8, description: ["Organic black pepper"], image: ["grain_image.png"] },
  { name: "Honey 250g", price: 180, offerPrice: 150, category: "Instant", rating: 4.7, description: ["Pure natural honey"], image: ["bottles_image.png"] },
  { name: "Tea Leaves 250g", price: 160, offerPrice: 130, category: "Instant", rating: 4.6, description: ["Strong Assam tea"], image: ["grain_image.png"] },
  { name: "Coffee Powder 50g", price: 220, offerPrice: 180, category: "Instant", rating: 4.8, description: ["Instant coffee granules"], image: ["grain_image.png"] },
  { name: "Peanut Butter 350g", price: 300, offerPrice: 250, category: "Instant", rating: 4.7, description: ["Creamy peanut butter"], image: ["bottles_image.png"] },
  { name: "Ketchup 500g", price: 150, offerPrice: 120, category: "Instant", rating: 4.5, description: ["Sweet tomato ketchup"], image: ["bottles_image.png"] },
  { name: "Mayonnaise 250g", price: 110, offerPrice: 90, category: "Instant", rating: 4.4, description: ["Creamy egg mayonnaise"], image: ["bottles_image.png"] },
  { name: "Vinegar 500ml", price: 60, offerPrice: 40, category: "Instant", rating: 4.2, description: ["White synthetic vinegar"], image: ["bottles_image.png"] },
  { name: "Soy Sauce 250ml", price: 90, offerPrice: 70, category: "Instant", rating: 4.5, description: ["Dark savory soy sauce"], image: ["bottles_image.png"] },
  { name: "Choco Chips 100g", price: 80, offerPrice: 60, category: "Bakery", rating: 4.7, description: ["Sweet chocolate chips"], image: ["grain_image.png"] },
  { name: "Baking Soda 100g", price: 30, offerPrice: 20, category: "Bakery", rating: 4.5, description: ["Pure sodium bicarbonate"], image: ["grain_image.png"] },
  { name: "Yeast 50g", price: 70, offerPrice: 50, category: "Bakery", rating: 4.6, description: ["Active dry yeast"], image: ["grain_image.png"] },
  { name: "Cashews 200g", price: 300, offerPrice: 250, category: "Grains", rating: 4.8, description: ["Premium roasted cashews"], image: ["grain_image.png"] },
  { name: "Almonds 200g", price: 350, offerPrice: 280, category: "Grains", rating: 4.9, description: ["California whole almonds"], image: ["grain_image.png"] },
  { name: "Walnuts 100g", price: 250, offerPrice: 200, category: "Grains", rating: 4.7, description: ["Shelled walnut halves"], image: ["grain_image.png"] },
  { name: "Raisins 200g", price: 160, offerPrice: 120, category: "Grains", rating: 4.6, description: ["Sweet seedless raisins"], image: ["grain_image.png"] },
  { name: "Pistachios 100g", price: 280, offerPrice: 220, category: "Grains", rating: 4.8, description: ["Salted roasted pistachios"], image: ["grain_image.png"] },
  { name: "Dates 250g", price: 200, offerPrice: 150, category: "Grains", rating: 4.7, description: ["Fresh Kimia dates"], image: ["grain_image.png"] },
  { name: "Mixed Nuts 250g", price: 500, offerPrice: 400, category: "Grains", rating: 4.9, description: ["Assorted premium nuts"], image: ["grain_image.png"] }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/grocery-app");
    console.log("Connected to MongoDB");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products");

    // Insert new products
    await Product.insertMany(products);
    console.log(`Inserted ${products.length} unique products successfully`);

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
