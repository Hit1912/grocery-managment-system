import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart, cartItems, navigate } = useAppContext();

  if (!product) return null;

  const handleBuyNow = (e) => {
    e.stopPropagation();
    addToCart(product._id);
    navigate("/cart");
    window.scrollTo(0, 0);
  };

  return (
    <div className="premium-card rounded-[32px] overflow-hidden group bg-white border border-gray-100/50 hover:border-primary/30 shadow-sm hover:shadow-2xl transition-all duration-500">
      {/* Product Image Section */}
      <div 
        onClick={() => {
          navigate(`/product/${product._id}`);
          window.scrollTo(0, 0);
        }}
        className="relative h-52 overflow-hidden cursor-pointer bg-[#fcfcfc] flex items-center justify-center p-4"
      >
        <img
          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
          src={product.image[0]}
          alt={product.name}
        />
        
        {/* Discount Badge */}
        {product.price > product.offerPrice && (
          <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-tighter shadow-lg shadow-orange-200">
            {Math.round(((product.price - product.offerPrice) / product.price) * 100)}% OFF
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {/* Product Details Section */}
      <div className="p-5 sm:p-6 bg-white">
        <div className="mb-2">
          <span className="text-[10px] font-black text-primary/70 bg-primary/5 px-3 py-1 rounded-full uppercase tracking-widest">
            {product.category}
          </span>
        </div>
        
        <h3 className="text-lg font-black text-gray-800 line-clamp-1 mb-4 group-hover:text-primary transition-colors duration-300">
          {product.name}
        </h3>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-2xl font-black text-gray-900 leading-none">
                ₹{product.offerPrice}
              </span>
              {product.price > product.offerPrice && (
                <span className="text-sm text-gray-400 line-through font-bold mt-1">
                  ₹{product.price}
                </span>
              )}
            </div>

            {/* Cart Icon Button (Small) */}
            <div className="flex items-center">
              {!cartItems?.[product._id] ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product._id);
                  }}
                  className="w-12 h-12 flex items-center justify-center bg-primary text-white rounded-2xl shadow-lg shadow-primary/30 hover:bg-indigo-700 active:scale-90 transition-all duration-300"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
                  </svg>
                </button>
              ) : (
                <div className="flex items-center bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden h-12">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromCart(product._id);
                    }}
                    className="w-10 h-full flex items-center justify-center hover:bg-gray-200 transition-colors font-black text-gray-400"
                  >-</button>
                  <span className="w-8 text-center font-black text-primary">{cartItems[product._id]}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product._id);
                    }}
                    className="w-10 h-full flex items-center justify-center hover:bg-gray-200 transition-colors font-black text-gray-400"
                  >+</button>
                </div>
              )}
            </div>
          </div>

          {/* Buy Now Button (Full Width) */}
          <button
            onClick={handleBuyNow}
            className="w-full py-3.5 bg-gray-900 text-white text-sm font-black rounded-2xl hover:bg-primary transition-all duration-300 active:scale-[0.98] shadow-xl shadow-gray-200 flex items-center justify-center gap-2"
          >
            BUY NOW
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14m-7-7 7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
