import fs from 'fs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';
import https from 'https';

dotenv.config();

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 302 || res.statusCode === 301 || res.statusCode === 307 || res.statusCode === 308) {
        let redirectUrl = res.headers.location;
        if (!redirectUrl.startsWith('http')) {
           redirectUrl = new URL(redirectUrl, url).href;
        }
        downloadImage(redirectUrl, filepath).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to get image: ${res.statusCode} for ${url}`));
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
  { name: /Watermelon/i, filename: "real_watermelon.jpg", url: "https://loremflickr.com/800/800/fruit,watermelon" },
  { name: /Pineapple/i, filename: "real_pineapple.jpg", url: "https://loremflickr.com/800/800/fruit,pineapple" },
  { name: /Papaya/i, filename: "real_papaya.jpg", url: "https://loremflickr.com/800/800/fruit,papaya" },
  { name: /Pomegranate/i, filename: "real_pomegranate.jpg", url: "https://loremflickr.com/800/800/fruit,pomegranate" },
  { name: /Guava/i, filename: "real_guava.jpg", url: "https://loremflickr.com/800/800/fruit,guava" },
  { name: /Cheese/i, filename: "real_cheese.jpg", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Fresh_Cheese.jpg/800px-Fresh_Cheese.jpg" },
  { name: /Butter/i, filename: "real_butter.jpg", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Butter_culinary.jpg/800px-Butter_culinary.jpg" },
  { name: /Ghee/i, filename: "real_ghee.jpg", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Ghee_in_a_glass_jar.jpg/800px-Ghee_in_a_glass_jar.jpg" },
  { name: /Milk Powder/i, filename: "real_milk_powder.jpg", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Milk_powder.jpg/800px-Milk_powder.jpg" },
  { name: /Tofu/i, filename: "real_tofu.jpg", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Tofu_in_a_bowl.jpg/800px-Tofu_in_a_bowl.jpg" },
  { name: /Thums Up/i, filename: "real_thums_up.jpg", url: "https://m.media-amazon.com/images/I/71Y-X-0Z-LL._SL1500_.jpg" },
  { name: /Maaza/i, filename: "real_maaza.jpg", url: "https://m.media-amazon.com/images/I/61M6Y7qQn0L._SL1500_.jpg" },
  { name: /Limca/i, filename: "real_limca.jpg", url: "https://m.media-amazon.com/images/I/61vYl6Y9YFL._SL1500_.jpg" },
  { name: /Appy Fizz/i, filename: "real_appy_fizz.jpg", url: "https://m.media-amazon.com/images/I/61b-9-4-S1L._SL1500_.jpg" },
  { name: /Mountain Dew/i, filename: "real_mountain_dew.jpg", url: "https://m.media-amazon.com/images/I/61N-X-0Z-LL._SL1500_.jpg" }
];

const run = async () => {
  try {
    for (const update of updates) {
      const filepath = `./uploads/${update.filename}`;
      console.log(`Downloading ${update.filename}...`);
      try {
        await downloadImage(update.url, filepath);
      } catch (err) {
        console.error(`Failed for ${update.filename}: ${err.message}`);
      }
    }
    console.log("Downloads finished.");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
