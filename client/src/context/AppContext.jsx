import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts, dummyAddress } from "../assets/assets";
import toast from "react-hot-toast";

export const AppContext = createContext(null);

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : { _id: "user123", name: "Guest User", email: "guest@example.com", cartItems: {} };
  });
  const [isSeller, setIsSeller] = useState(() => {
    return localStorage.getItem("isSeller") === "true";
  });
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");
    return savedProducts ? JSON.parse(savedProducts) : dummyProducts;
  });
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : (user?.cartItems || {});
  });
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });
  const [addresses, setAddresses] = useState(() => {
    const savedAddresses = localStorage.getItem("addresses");
    return savedAddresses ? JSON.parse(savedAddresses) : dummyAddress;
  });
  const [searchQuery, setSearchQuery] = useState("");

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("isSeller", isSeller);
  }, [isSeller]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("addresses", JSON.stringify(addresses));
  }, [addresses]);

  // Mock fetch functions
  const fetchSeller = async () => {};
  const fetchUser = async () => {};
  const fetchProducts = async () => {};

  // Add product (Mock)
  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      _id: "prod" + Date.now().toString(),
      createdAt: new Date().toISOString(),
      inStock: true
    };
    setProducts(prev => [newProduct, ...prev]);
    toast.success("Product added successfully");
    return { success: true };
  };

  // Delete product (Mock)
  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p._id !== productId));
    toast.success("Product deleted");
  };

  // Place Order (Mock)
  const placeOrderLocal = (orderData) => {
    const newOrder = {
      ...orderData,
      _id: "order" + Date.now().toString(),
      date: new Date().toISOString(),
      status: "Pending",
      payment: true
    };
    setOrders(prev => [newOrder, ...prev]);
    setCartItems({});
    toast.success("Order placed successfully");
    return { success: true };
  };

  // add product to cart
  const addToCart = (itemId) => {
    let cartData = structuredClone(cartItems || {});
    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }
    setCartItems(cartData);
    toast.success("Added to cart");
  };

  // update cart item quantity
  const updateCartItem = (itemId, quantity) => {
    let cartData = structuredClone(cartItems);
    if (quantity <= 0) {
      delete cartData[itemId];
    } else {
      cartData[itemId] = quantity;
    }
    setCartItems(cartData);
    toast.success(`Cart updated`);
  };

  // total cart items
  const cartCount = () => {
    let totalCount = 0;
    for (const item in cartItems) {
      totalCount += cartItems[item];
    }
    return totalCount;
  };

  // total cart amount
  const totalCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      let itemInfo = products.find((product) => product._id === items);
      if (itemInfo && cartItems[items] > 0) {
        totalAmount += cartItems[items] * itemInfo.offerPrice;
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };

  // remove product from cart
  const removeFromCart = (itemId) => {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
      toast.success(`Removed from cart`);
      setCartItems(cartData);
    }
  };

  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsSeller,
    showUserLogin,
    setShowUserLogin,
    products,
    setProducts,
    cartItems,
    setCartItems,
    addToCart,
    updateCartItem,
    removeFromCart,
    searchQuery,
    setSearchQuery,
    cartCount,
    totalCartAmount,
    fetchProducts,
    addProduct,
    deleteProduct,
    orders,
    setOrders,
    addresses,
    setAddresses,
    placeOrderLocal
  };


  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};

