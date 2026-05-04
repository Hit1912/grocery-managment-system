import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Banner = () => {
  return (
    <div className="relative w-full min-h-[400px] md:min-h-[500px] rounded-[40px] overflow-hidden mb-12 group">
      {/* Background with Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-indigo-600 to-indigo-800">
        <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      {/* Decorative Floating Elements (Optional/Abstract) */}
      <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="relative h-full flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-12 gap-8">
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left z-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-sm font-bold mb-6 border border-white/20">
            <span className="w-2 h-2 bg-accent rounded-full animate-ping"></span>
            Fresh & Organic Groceries
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.1] mb-6">
            Freshness You Can <span className="text-accent">Trust</span>,<br />
            Savings You'll <span className="text-green-400">Love!</span>
          </h1>
          
          <p className="text-indigo-100 text-lg md:text-xl max-w-lg mb-10 font-medium">
            Get the best quality groceries delivered to your doorstep in minutes. 
            Healthy living starts with healthy eating.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <Link to="/products" className="btn-primary !bg-white !text-primary !px-10 !py-4 !text-lg hover:!scale-105 shadow-2xl">
              Shop Now
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14m-7-7 7 7-7 7"/>
              </svg>
            </Link>
            <Link to="/products" className="px-10 py-4 rounded-full border-2 border-white/30 text-white font-bold hover:bg-white/10 backdrop-blur-sm transition-all">
              View Deals
            </Link>
          </div>
        </div>

        {/* Hero Image Section */}
        <div className="flex-1 relative animate-fade-in delay-300 hidden lg:block">
          <div className="relative z-10 transform hover:scale-105 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800" 
              alt="Fresh Groceries" 
              className="w-full h-auto rounded-[32px] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
