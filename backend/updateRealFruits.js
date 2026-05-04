import fs from 'fs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';
import https from 'https';

dotenv.config();

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 302 || res.statusCode === 301) {
        downloadImage(res.headers.location, filepath).then(resolve).catch(reject);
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

const updates = [
  { name: /Watermelon/i, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Watermelon.jpg/800px-Watermelon.jpg" },
  { name: /Pineapple/i, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Pineapple_and_cross_section.jpg/800px-Pineapple_and_cross_section.jpg" },
  { name: /Papaya/i, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Papaya_Cross_Section.jpg/800px-Papaya_Cross_Section.jpg" },
  { name: /Pomegranate/i, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Pomegranate_and_cross_section.jpg/800px-Pomegranate_and_cross_section.jpg" },
  { name: /Guava/i, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Guava_ID.jpg/800px-Guava_ID.jpg" }
];

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/grocery-app");
    console.log("Connected to MongoDB");

    for (const update of updates) {
      const product = await Product.findOne({ name: update.name });
      if (product) {
        const filename = `real_${product._id}.jpg`;
        const filepath = `./uploads/${filename}`;
        console.log(`Downloading real image for ${product.name}...`);
        await downloadImage(update.url, filepath);
        product.image = [filename];
        await product.save();
      }
    }

    console.log("Real fruit images updated");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
