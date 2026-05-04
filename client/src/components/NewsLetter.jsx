const NewsLetter = () => {
  return (
    <div className="my-32 relative overflow-hidden rounded-[40px] bg-primary py-16 px-6 sm:px-12 md:px-20 text-center group">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl transition-transform duration-700 group-hover:scale-110"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full -ml-20 -mb-20 blur-3xl transition-transform duration-700 group-hover:scale-110"></div>

      <div className="relative z-10 max-w-3xl mx-auto space-y-6">
        <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
          Get <span className="text-accent">20% Off</span> Your First Order!
        </h2>
        <p className="text-indigo-100 text-lg font-medium opacity-90 max-w-xl mx-auto pb-6">
          Join our newsletter and receive the latest offers, new arrivals, and exclusive discounts directly in your inbox.
        </p>
        
        <form 
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row items-center gap-3 bg-white p-2 rounded-3xl shadow-2xl"
        >
          <div className="flex-1 w-full px-4">
            <input
              className="w-full py-3 bg-transparent outline-none text-gray-800 placeholder-gray-400 font-medium"
              type="email"
              placeholder="Enter your email address"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto px-10 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-indigo-700 active:scale-95 transition-all shadow-xl shadow-indigo-200"
          >
            Subscribe Now
          </button>
        </form>
        
        <p className="text-xs text-indigo-200/60 font-medium pt-4">
          By subscribing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default NewsLetter;
