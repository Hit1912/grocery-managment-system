import { assets, categories } from "../../assets/assets";
import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddProduct = () => {
  const { addProduct, navigate } = useContext(AppContext);
  const [files, setFiles] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // For frontend-only, we'll store image preview URLs if available, or a placeholder
      const imagePreviews = files
        .filter(file => file)
        .map(file => URL.createObjectURL(file));

      const productData = {
        name,
        description,
        category,
        price: Number(price),
        offerPrice: Number(offerPrice),
        image: imagePreviews.length > 0 ? imagePreviews : [assets.upload_area]
      };

      const result = addProduct(productData);
      
      if (result.success) {
        setName("");
        setDescription("");
        setCategory("");
        setPrice("");
        setOfferPrice("");
        setFiles([]);
        navigate("/seller/product-list");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="animate-fade-in max-w-4xl">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Add New Product</h1>
        <p className="text-gray-500 font-medium">Create a new listing for your store</p>
      </div>

      <form onSubmit={handleSubmit} className="premium-card rounded-[40px] p-8 sm:p-10 space-y-8 shadow-sm">
        {/* Image Upload */}
        <div>
          <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1 mb-4 block">Product Images (Up to 4)</label>
          <div className="flex flex-wrap gap-4">
            {Array(4).fill("").map((_, index) => (
              <label key={index} htmlFor={`image${index}`} className="group relative">
                <input
                  onChange={(e) => {
                    const updatedFiles = [...files];
                    updatedFiles[index] = e.target.files[0];
                    setFiles(updatedFiles);
                  }}
                  accept="image/*"
                  type="file"
                  id={`image${index}`}
                  hidden
                />
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl border-2 border-dashed border-gray-100 bg-gray-50 flex items-center justify-center overflow-hidden cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-all">
                  {files[index] ? (
                    <img
                      className="w-full h-full object-cover"
                      src={URL.createObjectURL(files[index])}
                      alt="preview"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-gray-400 group-hover:text-indigo-500">
                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                         <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                       </svg>
                       <span className="text-[10px] font-black uppercase">Upload</span>
                    </div>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Product Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Fresh Organic Apples"
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:bg-white outline-none font-bold"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:bg-white outline-none font-bold appearance-none cursor-pointer"
                required
              >
                <option value="">Select a category</option>
                {categories.map((cat, idx) => (
                  <option value={cat.path} key={idx}>{cat.text}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                 <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Original Price</label>
                 <div className="relative">
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">₹</span>
                   <input
                     type="number"
                     value={price}
                     onChange={(e) => setPrice(e.target.value)}
                     placeholder="0"
                     className="w-full p-4 pl-8 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:bg-white outline-none font-bold"
                     required
                   />
                 </div>
               </div>
               <div className="space-y-2">
                 <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Offer Price</label>
                 <div className="relative">
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">₹</span>
                   <input
                     type="number"
                     value={offerPrice}
                     onChange={(e) => setOfferPrice(e.target.value)}
                     placeholder="0"
                     className="w-full p-4 pl-8 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:bg-white outline-none font-bold text-indigo-600"
                     required
                   />
                 </div>
               </div>
            </div>
          </div>

          <div className="space-y-2 flex flex-col">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Description</label>
            <textarea
              rows={9}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell customers more about your product..."
              className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:bg-white outline-none font-bold resize-none flex-1"
              required
            ></textarea>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 pt-4">
           <button 
             type="button" 
             onClick={() => navigate("/seller/product-list")}
             className="px-8 py-4 font-bold text-gray-500 hover:text-gray-900 transition-colors"
           >
             Cancel
           </button>
           <button
             type="submit"
             className="btn-primary !px-12 !py-4 shadow-indigo-200"
           >
             Save Product
           </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
