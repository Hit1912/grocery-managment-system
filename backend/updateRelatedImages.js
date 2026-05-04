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
        if (retryCount < 3) {
          console.log(`Retry ${retryCount + 1} for ${url}`);
          setTimeout(() => {
            downloadImage(url, filepath, retryCount + 1).then(resolve).catch(reject);
          }, 1000);
        } else {
          reject(new Error(`Failed to get image: ${res.statusCode} from ${url}`));
        }
        return;
      }
      const stream = fs.createWriteStream(filepath);
      res.pipe(stream);
      stream.on('finish', () => {
        stream.close(resolve);
      });
    }).on('error', (err) => {
      if (retryCount < 3) {
        setTimeout(() => {
          downloadImage(url, filepath, retryCount + 1).then(resolve).catch(reject);
        }, 1000);
      } else {
        reject(err);
      }
    });
  });
};

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/grocery-app");
    console.log("Connected to MongoDB");

    // Find all products that have the "new_" prefix in their image name
    const allProducts = await Product.find({});
    const targetProducts = allProducts.filter(p => p.image[0] && p.image[0].startsWith('new_'));
    console.log(`Found ${targetProducts.length} products to update with related images`);

    let updatedCount = 0;

    for (const product of targetProducts) {
      // Use the first word of the product name as the search keyword
      const keyword = product.name.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '');
      const categoryKeyword = product.category.toLowerCase().replace(/[^a-z]/g, '');
      
      const filename = `related_${product._id}.jpg`;
      const filepath = `./uploads/${filename}`;
      
      console.log(`Downloading related image for ${product.name} (Keyword: ${keyword})...`);
      
      // using loremflickr to get a keyword-specific image
      const url = `https://loremflickr.com/400/400/${keyword},${categoryKeyword},food/all`;
      
      try {
        await downloadImage(url, filepath);
        product.image = [filename];
        await product.save();
        updatedCount++;
        
        // delete old image if it exists
        const oldFilepath = `./uploads/${product.image[0]}`;
        if (fs.existsSync(oldFilepath) && product.image[0].startsWith('new_')) {
            fs.unlinkSync(oldFilepath);
        }
      } catch (e) {
         console.error(`Failed to download for ${product.name}:`, e.message);
      }
    }

    console.log(`Successfully updated ${updatedCount} products with related images`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
