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
        // handle redirect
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

    const premiumProducts = await Product.find({ name: { $regex: '^Premium ' } });
    console.log(`Found ${premiumProducts.length} premium products`);

    for (let i = 0; i < premiumProducts.length; i++) {
      const product = premiumProducts[i];
      const filename = `premium_${product._id}.jpg`;
      const filepath = `./uploads/${filename}`;
      
      console.log(`Downloading image for ${product.name}...`);
      // using picsum photos as fallback for stable image generation based on ID
      await downloadImage(`https://picsum.photos/seed/${product._id}/400/400`, filepath);
      
      product.image = [filename];
      await product.save();
    }

    console.log("Updated premium products with new images");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
