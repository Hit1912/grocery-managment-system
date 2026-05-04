import fs from 'fs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';
import https from 'https';
import http from 'http';

dotenv.config();

const downloadImage = (url, filepath, retryCount = 0) => {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    client.get(url, (res) => {
      if (res.statusCode === 302 || res.statusCode === 301 || res.statusCode === 307 || res.statusCode === 308) {
        let redirectUrl = res.headers.location;
        if (!redirectUrl.startsWith('http')) {
           redirectUrl = new URL(redirectUrl, url).href;
        }
        downloadImage(redirectUrl, filepath, retryCount).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to get image: ${res.statusCode}`));
        return;
      }
      const stream = fs.createWriteStream(filepath);
      res.pipe(stream);
      stream.on('finish', () => {
        stream.close(resolve);
      });
    }).on('error', reject);
  });
};

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/grocery-app");
    console.log("Connected to MongoDB");

    const excludeIds = [
      "69ef033b2cfc21d52bf0175c", // Broccoli
      "69ef033b2cfc21d52bf0175d", // Cabbage
      "69ef033b2cfc21d52bf0176d", // Thums Up
      "69ef033b2cfc21d52bf0175e", // Bell Pepper
      "69ef033b2cfc21d52bf0175f"  // Cucumber
    ];

    const products = await Product.find({ _id: { $nin: excludeIds } });
    console.log(`Found ${products.length} products to update`);

    for (const product of products) {
      // Remove weight/size from name to get a better keyword
      const keyword = product.name.replace(/\d+(g|kg|pcs|L|ml)/gi, '').trim().toLowerCase();
      const filename = `related_${product._id}.jpg`;
      const filepath = `./uploads/${filename}`;
      
      console.log(`Updating ${product.name} with keyword: ${keyword}...`);
      
      const url = `https://loremflickr.com/400/400/${keyword.replace(/\s+/g, ',')},food/all`;
      
      try {
        await downloadImage(url, filepath);
        product.image = [filename];
        await product.save();
      } catch (err) {
        console.error(`Failed to update ${product.name}: ${err.message}`);
      }
    }

    console.log("Remaining product images updated");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
