import toast from "react-hot-toast";
import { useAppContext } from "../../context/AppContext";

const ProductList = () => {
  const { products, setProducts } = useAppContext();

  const toggleStock = (id, inStock) => {
    setProducts(prev => prev.map(p => p._id === id ? { ...p, inStock } : p));
    toast.success(`Product ${inStock ? "restocked" : "out of stock"}`);
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2">Inventory</h1>
          <p className="text-gray-500 font-medium">Monitor and manage your product stock levels</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
          <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
          {products.length} Products Total
        </div>
      </div>

      <div className="premium-card rounded-[40px] overflow-hidden border border-gray-100 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Product</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Category</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Price</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Availability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((product) => (
                <tr key={product._id} className="group hover:bg-gray-50/30 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white rounded-2xl border border-gray-100 p-2 flex-shrink-0 group-hover:scale-105 transition-transform">
                        <img
                          src={product.image[0].startsWith("blob:") ? product.image[0] : product.image[0]}
                          alt={product.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 mb-0.5">{product.name}</p>
                        <p className="text-[10px] font-black text-gray-300 uppercase tracking-tighter">ID: {product._id.slice(-6).toUpperCase()}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-black uppercase tracking-widest">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <p className="font-black text-gray-900">₹{product.offerPrice}</p>
                    {product.price > product.offerPrice && (
                      <p className="text-xs text-gray-400 line-through font-bold">₹{product.price}</p>
                    )}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button 
                      onClick={() => toggleStock(product._id, !product.inStock)}
                      className={`relative inline-flex items-center h-8 w-14 rounded-full transition-all duration-300 ${
                        product.inStock ? "bg-indigo-600" : "bg-gray-200"
                      }`}
                    >
                      <span className="sr-only">Toggle Stock</span>
                      <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
                          product.inStock ? "translate-x-7" : "translate-x-1"
                        }`}
                      />
                    </button>
                    <p className={`text-[10px] font-black uppercase mt-1 tracking-widest ${
                      product.inStock ? "text-indigo-600" : "text-gray-400"
                    }`}>
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductList;

