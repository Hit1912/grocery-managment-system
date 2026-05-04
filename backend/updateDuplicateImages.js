import fs from 'fs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';
import https from 'https';

dotenv.config();

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 302 || res.statusCode === 301 || res.statusCode === 307) {
        downloadImage(res.headers.location, filepath).then(resolve).catch(reject);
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

    const allProducts = await Product.find({});
    console.log(`Total products: ${allProducts.length}`);

    // Group by image
    const imageMap = {};
    for (const p of allProducts) {
      const img = p.image[0];
      if (!imageMap[img]) imageMap[img] = [];
      imageMap[img].push(p);
    }

    let updatedCount = 0;

    for (const img in imageMap) {
      const group = imageMap[img];
      if (group.length > 1) {
        // Keep the first one, update the rest
        for (let i = 1; i < group.length; i++) {
          const product = group[i];
          const filename = `new_${product._id}.jpg`;
          const filepath = `./uploads/${filename}`;
          
          console.log(`Downloading new image for ${product.name} (duplicate of ${img})...`);
          
          // Seeded random image based on product ID
          await downloadImage(`https://picsum.photos/seed/${product._id}/400/400`, filepath);
          
          product.image = [filename];
          await product.save();
          updatedCount++;
        }
      }
    }

    console.log(`Successfully updated ${updatedCount} products with new unique images`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
