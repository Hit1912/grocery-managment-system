import fs from 'fs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';

dotenv.config();

const mapping = [
  { name: /\bPotato\b/i, image: "potato_image_1.png" },
  { name: /\bTomato\b/i, image: "tomato_image.png" },
  { name: /\bCarrot\b/i, image: "carrot_image.png" },
  { name: /\bSpinach\b/i, image: "spinach_image_1.png" },
  { name: /\bOnion\b/i, image: "onion_image_1.png" },
  { name: /\bApple\b/i, image: "apple_image.png" },
  { name: /\bOrange\b/i, image: "orange_image.png" },
  { name: /\bBanana\b/i, image: "banana_image_1.png" },
  { name: /\bMango\b/i, image: "mango_image_1.png" },
  { name: /\bGrapes\b/i, image: "grapes_image_1.png" },
  { name: /Amul Milk/i, image: "amul_milk_image.png" },
  { name: /\bPaneer\b/i, image: "paneer_image.png" },
  { name: /\bEggs\b/i, image: "eggs_image.png" },
  { name: /\bYogurt\b/i, image: "yogurt_image_1.png" },
  { name: /\bCheese\b/i, image: "real_cheese.jpg" },
  { name: /\bButter\b/i, image: "real_butter.jpg" },
  { name: /\bGhee\b/i, image: "real_ghee.jpg" },
  { name: /\bMilk Powder\b/i, image: "real_milk_powder.jpg" },
  { name: /\bTofu\b/i, image: "real_tofu.jpg" },
  { name: /Coca-Cola/i, image: "coca_cola_image.png" },
  { name: /Pepsi/i, image: "pepsi_image.png" },
  { name: /Sprite/i, image: "sprite_image_1.png" },
  { name: /Fanta/i, image: "fanta_image_1.png" },
  { name: /Seven Up/i, image: "seven_up_image_1.png" },
  { name: /Basmati Rice/i, image: "basmati_rice_image.png" },
  { name: /Wheat Flour/i, image: "wheat_flour_image.png" },
  { name: /Dal/i, image: "dal_image.png" },
  { name: /Sugar/i, image: "sugar_image.png" },
  { name: /Salt/i, image: "salt_image.png" },
  { name: /Brown Bread/i, image: "brown_bread_image.png" },
  { name: /Whole Bread/i, image: "whole_wheat_bread_image.png" },
  { name: /Butter Croissant/i, image: "butter_croissant_image.png" },
  { name: /Chocolate Cake/i, image: "chocolate_cake_image.png" },
  { name: /Vanilla Muffins/i, image: "vanilla_muffins_image.png" },
  { name: /Maggi/i, image: "maggi_image.png" },
  { name: /Top Ramen/i, image: "top_ramen_image.png" },
  { name: /Knorr/i, image: "knorr_soup_image.png" },
  { name: /Yippee/i, image: "yippee_image.png" },
  { name: /Oats Noodles/i, image: "maggi_oats_image.png" },
  // Branded Drinks from Web
  { name: /Thums Up/i, image: "real_thums_up.jpg" },
  { name: /Maaza/i, image: "real_maaza.jpg" },
  { name: /Limca/i, image: "real_limca.jpg" },
  { name: /Appy Fizz/i, image: "real_appy_fizz.jpg" },
  { name: /Mountain Dew/i, image: "real_mountain_dew.jpg" },
  // Missing Fruits from Web
  { name: /Watermelon/i, image: "real_watermelon.jpg" },
  { name: /Pineapple/i, image: "real_pineapple.jpg" },
  { name: /Papaya/i, image: "real_papaya.jpg" },
  { name: /Pomegranate/i, image: "real_pomegranate.jpg" },
  { name: /Guava/i, image: "real_guava.jpg" },
  // Premium extras
  { name: /Premium Potato/i, image: "potato_image_2.png" },
  { name: /Premium Tomato/i, image: "tomato_image_2.png" },
  { name: /Premium Paneer/i, image: "paneer_image_2.png" },
  // Fallbacks for the ones I generated
  { name: /Broccoli/i, image: "product_69ef033b2cfc21d52bf0175c.png" },
  { name: /Cabbage/i, image: "product_69ef033b2cfc21d52bf0175d.png" },
  { name: /Thums Up/i, image: "product_69ef033b2cfc21d52bf0176d.png" },
  { name: /Bell Pepper/i, image: "product_69ef033b2cfc21d52bf0175e.png" },
  { name: /Cucumber/i, image: "product_69ef033b2cfc21d52bf0175f.png" }
];

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/grocery-app");
    console.log("Connected to MongoDB");

    const allProducts = await Product.find({});
    console.log(`Checking ${allProducts.length} products`);

    for (const product of allProducts) {
      let matched = false;
      for (const entry of mapping) {
        if (entry.name.test(product.name)) {
          const filepath = `./uploads/${entry.image}`;
          if (fs.existsSync(filepath)) {
            product.image = [entry.image];
            await product.save();
            console.log(`Restored original image for ${product.name} -> ${entry.image}`);
            matched = true;
            break;
          } else {
            console.log(`Image ${entry.image} not found for ${product.name}, skipping mapping.`);
          }
        }
      }
      
      if (!matched) {
        // Category based fallbacks
        let fallback = "bottles_image.png";
        if (product.category === "Vegetables") fallback = "carrot_image.png";
        else if (product.category === "Fruits") fallback = "fresh_fruits_image.png";
        else if (product.category === "Dairy") fallback = "dairy_product_image.png";
        else if (product.category === "Grains") fallback = "grain_image.png";
        else if (product.category === "Bakery") fallback = "bakery_image.png";
        else if (product.category === "Instant") fallback = "maggi_image.png";
        else if (product.category === "Drinks") fallback = "bottles_image.png";

        product.image = [fallback];
        await product.save();
        console.log(`Fallback image for ${product.name} (${product.category}) -> ${fallback}`);
      }
    }

    console.log("Original images restored where possible");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
