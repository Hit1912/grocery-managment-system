import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';

dotenv.config();

const updates = [
  { id: "69ef033b2cfc21d52bf0175c", image: "product_69ef033b2cfc21d52bf0175c.png" }, // Broccoli
  { id: "69ef033b2cfc21d52bf0175d", image: "product_69ef033b2cfc21d52bf0175d.png" }, // Cabbage
  { id: "69ef033b2cfc21d52bf0176d", image: "product_69ef033b2cfc21d52bf0176d.png" },  // Thums Up
  { id: "69ef033b2cfc21d52bf0175e", image: "product_69ef033b2cfc21d52bf0175e.png" }, // Bell Pepper
  { id: "69ef033b2cfc21d52bf0175f", image: "product_69ef033b2cfc21d52bf0175f.png" }  // Cucumber
];

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/grocery-app");
    console.log("Connected to MongoDB");

    for (const update of updates) {
      await Product.findByIdAndUpdate(update.id, { image: [update.image] });
      console.log(`Updated image for product ${update.id}`);
    }

    console.log("Specific product images updated successfully");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
