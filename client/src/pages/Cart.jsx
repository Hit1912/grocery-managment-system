import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Cart = () => {
  const {
    products,
    navigate,
    cartCount,
    totalCartAmount,
    cartItems,
    removeFromCart,
    updateCartItem,
    user,
    addresses,
    placeOrderLocal
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [showAddress, setShowAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");

  const getCart = () => {
    let tempArray = [];
    for (const key in cartItems) {
      const product = products.find((p) => p._id === key);
      if (product) {
        tempArray.push({ ...product, quantity: cartItems[key] });
      }
    }
    setCartArray(tempArray);
  };

  useEffect(() => {
    if (addresses && addresses.length > 0 && !selectedAddress) {
      setSelectedAddress(addresses[0]);
    }
  }, [addresses]);

  useEffect(() => {
    if (products.length > 0 && cartItems) getCart();
  }, [products, cartItems]);

  const placeOrder = async () => {
    if (!selectedAddress) return toast.error("Please select an address");
    
    const orderData = {
      items: cartArray.map((item) => ({
        product: item._id,
        quantity: item.quantity,
        name: item.name,
        price: item.offerPrice,
        image: item.image[0]
      })),
      address: selectedAddress,
      amount: totalCartAmount() + Math.floor(totalCartAmount() * 0.02),
      paymentMethod: paymentOption
    };

    const result = placeOrderLocal(orderData);
    if (result.success) {
      navigate("/my-orders");
    }
  };

  if (products.length === 0) return null;

  if (cartArray.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center animate-fade-in">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <button onClick={() => navigate("/products")} className="btn-primary px-10">Start Shopping</button>
      </div>
    );
  }

  return (
    <div className="py-10 animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Cart Items List */}
        <div className="flex-1 w-full">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-black text-gray-900">Shopping Cart</h1>
            <span className="px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold uppercase tracking-widest">
              {cartCount()} Items
            </span>
          </div>

          <div className="space-y-6">
            {cartArray.map((product, index) => (
              <div key={index} className="premium-card rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 group relative">
                {/* Product Image */}
                <div 
                  onClick={() => navigate(`/product/${product._id}`)}
                  className="w-28 h-28 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 cursor-pointer border border-gray-100"
                >
                  <img
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    src={product.image[0]}
                    alt={product.name}
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-400 font-medium mb-4">
                    Unit Price: ₹{product.offerPrice}
                  </p>
                  
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-center bg-gray-100 rounded-xl border border-gray-200">
                      <button 
                        onClick={() => updateCartItem(product._id, Math.max(1, product.quantity - 1))}
                        className="px-3 py-1.5 font-bold text-gray-500 hover:text-primary"
                      >- </button>
                      <span className="w-8 text-center font-bold text-gray-900">{product.quantity}</span>
                      <button 
                        onClick={() => updateCartItem(product._id, product.quantity + 1)}
                        className="px-3 py-1.5 font-bold text-gray-500 hover:text-primary"
                      >+</button>
                    </div>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="sm:text-right flex flex-col items-center sm:items-end gap-3 min-w-[100px]">
                  <p className="text-xl font-black text-gray-900">
                    ₹{product.offerPrice * product.quantity}
                  </p>
                  <button
                    onClick={() => removeFromCart(product._id)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/products")}
            className="mt-10 inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5m7 7-7-7 7-7"/>
            </svg>
            Continue Shopping
          </button>
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-[380px] space-y-6">
          <div className="premium-card rounded-[32px] p-8">
            <h2 className="text-2xl font-black text-gray-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between font-bold text-gray-500">
                <span>Subtotal</span>
                <span className="text-gray-900">₹{totalCartAmount()}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-500">
                <span>Shipping</span>
                <span className="text-green-500">Free</span>
              </div>
              <div className="flex justify-between font-bold text-gray-500">
                <span>Tax (2%)</span>
                <span className="text-gray-900">₹{Math.floor(totalCartAmount() * 0.02)}</span>
              </div>
              <div className="h-px bg-gray-100 my-2"></div>
              <div className="flex justify-between text-xl font-black text-gray-900">
                <span>Total</span>
                <span className="text-primary">₹{totalCartAmount() + Math.floor(totalCartAmount() * 0.02)}</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3 block">Delivery Address</label>
                <div className="relative">
                  <div 
                    onClick={() => setShowAddress(!showAddress)}
                    className="p-4 bg-gray-50 rounded-2xl border border-gray-100 cursor-pointer hover:border-primary transition-all group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-bold text-gray-700 line-clamp-2">
                        {selectedAddress 
                          ? `${selectedAddress.street}, ${selectedAddress.city}` 
                          : "Select an address"}
                      </p>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-primary mt-1">
                        <path d="m6 9 6 6 6-6"/>
                      </svg>
                    </div>
                  </div>

                  {showAddress && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-20 animate-fade-in">
                      {addresses.map((addr, idx) => (
                        <div 
                          key={idx}
                          onClick={() => {
                            setSelectedAddress(addr);
                            setShowAddress(false);
                          }}
                          className="p-4 hover:bg-gray-50 cursor-pointer text-sm font-bold text-gray-600 border-b border-gray-50 last:border-0"
                        >
                          {addr.street}, {addr.city}
                        </div>
                      ))}
                      <button 
                        onClick={() => navigate("/address")}
                        className="w-full p-4 text-primary font-black text-sm hover:bg-indigo-50 transition-colors"
                      >
                        + Add New Address
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3 block">Payment Method</label>
                <div className="grid grid-cols-1 gap-2">
                  <button 
                    onClick={() => setPaymentOption("COD")}
                    className={`p-4 rounded-2xl border-2 font-bold text-sm transition-all ${
                      paymentOption === "COD" ? "border-primary bg-primary/5 text-primary" : "border-gray-100 bg-gray-50 text-gray-500"
                    }`}
                  >
                    Cash On Delivery
                  </button>
                  <button 
                    onClick={() => setPaymentOption("Online")}
                    className={`p-4 rounded-2xl border-2 font-bold text-sm transition-all opacity-50 cursor-not-allowed ${
                      paymentOption === "Online" ? "border-primary bg-primary/5 text-primary" : "border-gray-100 bg-gray-50 text-gray-500"
                    }`}
                  >
                    Online Payment (Coming Soon)
                  </button>
                </div>
              </div>

              <button
                onClick={placeOrder}
                className="w-full btn-primary !py-5 text-lg shadow-primary/30"
              >
                Place Order
              </button>
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            Secure Checkout
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

