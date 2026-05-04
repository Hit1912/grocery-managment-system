import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";
import toast from "react-hot-toast";

const SingleProduct = () => {
  const { products, navigate, addToCart } = useAppContext();
  const { id } = useParams();
  const [thumbnail, setThumbnail] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  
  const product = products.find((p) => p._id === id);

  useEffect(() => {
    if (products.length > 0 && product) {
      const filtered = products.filter(
        (p) => p.category === product.category && p._id !== product._id
      );
      setRelatedProducts(filtered.slice(0, 5));
    }
  }, [products, product]);

  useEffect(() => {
    if (product?.image?.[0]) {
      setThumbnail(product.image[0]);
    }
  }, [product]);

  if (!product) return null;

  return (
    <div className="mt-10 animate-fade-in">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-8 overflow-x-auto whitespace-nowrap pb-2">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
        <span>/</span>
        <Link to={`/products/${product.category.toLowerCase()}`} className="hover:text-primary transition-colors">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-primary font-bold">{product.name}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-12 xl:gap-20">
        {/* Product Images Section */}
        <div className="flex flex-col-reverse md:flex-row gap-4 lg:w-1/2">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto max-h-[500px]">
            {product.image.map((img, index) => (
              <div
                key={index}
                onClick={() => setThumbnail(img)}
                className={`min-w-[80px] md:w-24 h-24 rounded-2xl overflow-hidden cursor-pointer border-2 transition-all p-1 bg-white shadow-sm ${
                  thumbnail === img ? "border-primary shadow-primary/20" : "border-transparent grayscale hover:grayscale-0"
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            ))}
          </div>

          {/* Main Image */}
          <div className="flex-1 bg-white rounded-[40px] p-4 shadow-xl border border-gray-100 flex items-center justify-center min-h-[400px] md:min-h-[500px] group overflow-hidden">
            <img
              src={thumbnail}
              alt={product.name}
              className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-700"
            />
          </div>

        </div>

        {/* Product Details Section */}
        <div className="lg:w-1/2 py-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            {product.category}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} width="20" height="20" viewBox="0 0 24 24" fill={star <= 4 ? "#f59e0b" : "#e2e8f0"}>
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <span className="text-gray-400 font-bold">|</span>
            <span className="text-sm font-bold text-green-500 uppercase tracking-wider">In Stock</span>
          </div>

          <div className="bg-gray-50 rounded-[32px] p-8 mb-10 border border-gray-100 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
             
             <div className="flex items-end gap-4 mb-2">
               <span className="text-5xl font-black text-gray-900">₹{product.offerPrice}</span>
               {product.price > product.offerPrice && (
                 <span className="text-xl text-gray-400 line-through font-bold mb-1">₹{product.price}</span>
               )}
             </div>
             <p className="text-sm font-bold text-accent uppercase tracking-widest">
               You Save ₹{product.price - product.offerPrice} ({Math.round(((product.price - product.offerPrice)/product.price)*100)}%)
             </p>
          </div>

          <div className="space-y-6 mb-12">
            <h3 className="text-xl font-bold text-gray-900">Product Highlights</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.description.map((desc, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-600 font-medium">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></span>
                  {desc}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => {
                addToCart(product._id);
                toast.success("Added to cart");
              }}
              className="flex-1 btn-secondary !py-5 shadow-sm"
            >
              Add to Cart
            </button>
            <button
              onClick={() => {
                addToCart(product._id);
                navigate("/cart");
                window.scrollTo(0, 0);
              }}
              className="flex-1 btn-primary !py-5 text-lg"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-32">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-black text-gray-900">You Might Also Like</h2>
            <Link to="/products" className="text-primary font-bold hover:underline">View All</Link>
          </div>
          <div className="product-grid">
            {relatedProducts.map((p, index) => (
              <ProductCard key={p._id || index} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleProduct;
