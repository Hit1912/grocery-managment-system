import { Link, NavLink, Outlet } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import Logo from "../../components/Logo";

const SellerLayout = () => {
  const { setIsSeller, axios, navigate } = useAppContext();
  
  const sidebarLinks = [
    { 
      name: "Add Product", 
      path: "/seller", 
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14m-7-7h14"/>
        </svg>
      )
    },
    {
      name: "Product List",
      path: "/seller/product-list",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18M3 12h18M3 18h18"/>
        </svg>
      )
    },
    { 
      name: "Orders", 
      path: "/seller/orders", 
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
      )
    },
  ];

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/seller/logout");
      if (data.success) {
        setIsSeller(false);
        toast.success("Logged out successfully");
        navigate("/");
      }
    } catch (error) {
      toast.error("Failed to logout");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-40 bg-white border-b border-gray-100 py-3 px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/">
            <Logo />
          </Link>
          <div className="h-6 w-px bg-gray-100 hidden sm:block"></div>
          <span className="hidden sm:block text-xs font-black uppercase tracking-widest text-indigo-500">Seller Dashboard</span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3 pr-6 border-r border-gray-100">
            <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <p className="text-sm font-bold text-gray-700 hidden sm:block">Admin Panel</p>
          </div>
          <button
            onClick={logout}
            className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-20 md:w-64 bg-white border-r border-gray-100 py-6 flex flex-col">
          <div className="flex-1 space-y-2 px-3">
            {sidebarLinks.map((item) => (
              <NavLink
                to={item.path}
                key={item.name}
                end={item.path === "/seller"}
                className={({ isActive }) => `flex items-center gap-4 p-3 rounded-2xl transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                    : "text-gray-400 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <div className="flex-shrink-0">{item.icon}</div>
                <p className="hidden md:block font-bold text-sm">{item.name}</p>
              </NavLink>
            ))}
          </div>
          
          <div className="px-6 py-4">
             <div className="p-4 bg-indigo-50 rounded-2xl hidden md:block">
               <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Status</p>
               <div className="flex items-center gap-2">
                 <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                 <p className="text-xs font-bold text-indigo-700">Store Online</p>
               </div>
             </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 md:p-12">
          <div className="animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default SellerLayout;
