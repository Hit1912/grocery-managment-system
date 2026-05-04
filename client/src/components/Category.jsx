import { categories } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Category = () => {
  const { navigate } = useAppContext();
  
  return (
    <div className="mt-20">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">Shop by Category</h2>
          <p className="text-gray-500 font-medium">Freshness in every aisle</p>
        </div>
        <button 
          onClick={() => navigate("/products")}
          className="hidden md:flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
        >
          View All <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">
        {categories.map((category, index) => (
          <div
            key={index}
            className="group cursor-pointer p-6 rounded-[32px] flex flex-col items-center justify-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 relative overflow-hidden"
            style={{ backgroundColor: `${category.bgColor}20` }} // Adding 20 for transparency
            onClick={() => {
              navigate(`/products/${category.path.toLowerCase()}`);
              window.scrollTo(0, 0);
            }}
          >
            {/* Background Accent */}
            <div 
              className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500"
              style={{ backgroundColor: category.bgColor }}
            ></div>

            <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center mb-4 p-2 bg-white rounded-full shadow-sm group-hover:shadow-md transition-all">
              <img
                src={category.image}
                alt={category.text}
                className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <p className="text-sm sm:text-base font-bold text-gray-800 text-center">{category.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
