import fs from 'fs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';
import { execSync } from 'child_process';

dotenv.config();

const run = async () => {
  try {
    let content = fs.readFileSync('../client/src/assets/assets.js', 'utf-8');
    
    // Convert imports to string assignments
    content = content.replace(/import\s+(\w+)\s+from\s+['"]\.\/(.*?)['"];/g, 'const $1 = "$2";');
    
    // Remove export keywords so we can eval the rest
    content = content.replace(/export\s+const/g, 'const');
    
    // We want to execute this code in a safe way to extract dummyProducts
    // We can just append a JSON stringify at the end
    content += `\nconsole.log(JSON.stringify(dummyProducts));\n`;
    
    fs.writeFileSync('temp.js', content);
    
    const output = execSync('node temp.js').toString();
    let dummyProducts = JSON.parse(output).map(p => {
      delete p._id;
      return p;
    });
    
    // Duplicate products to have 50+ products
    const extraProducts = dummyProducts.map(p => {
      return {
        ...p,
        name: "Premium " + p.name,
        price: p.price + 20,
        offerPrice: p.offerPrice + 15
      };
    });
    
    dummyProducts = [...dummyProducts, ...extraProducts];
    
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/grocery-app");
    console.log("Connected to MongoDB");

    // Clear existing products
    await Product.deleteMany({});
    
    // Insert all
    await Product.insertMany(dummyProducts);
    console.log(`Successfully seeded ${dummyProducts.length} products`);
    
    // Cleanup
    fs.unlinkSync('temp.js');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
