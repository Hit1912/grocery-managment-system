import ProductCard from "./ProductCard";
import { useAppContext } from "../context/AppContext";

const BestSeller = () => {
  const { products } = useAppContext();
  
  return (
    <div className="mt-24 mb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">Our Best Sellers</h2>
          <p className="text-gray-500 font-medium">Top-rated products loved by our customers</p>
        </div>
        <div className="flex gap-2">
          <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest">
            Weekly Deals
          </span>
        </div>
      </div>

      <div className="product-grid">
        {products
          .filter((product) => product.inStock)
          .slice(0, 10)
          .map((product, index) => (
            <ProductCard key={product._id || index} product={product} />
          ))}
      </div>
    </div>
  );
};

export default BestSeller;
