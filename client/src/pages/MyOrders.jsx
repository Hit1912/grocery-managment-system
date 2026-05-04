import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const MyOrders = () => {
  const { orders } = useContext(AppContext);

  return (
    <div className="mt-12 pb-16 animate-fade-in">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-gray-900">My Orders</h1>
        <p className="text-gray-500 font-medium">Track your recent purchases and delivery status</p>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center premium-card rounded-[40px]">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
               <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
             </svg>
          </div>
          <p className="text-xl font-bold text-gray-900 mb-2">No orders yet</p>
          <p className="text-gray-500 mb-8">You haven't placed any orders yet. Let's find something for you!</p>
          <button
            onClick={() => window.location.href = '/products'}
            className="btn-primary px-10"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order, index) => (
            <div
              key={index}
              className="premium-card rounded-[32px] overflow-hidden border border-gray-100 shadow-sm"
            >
              <div className="bg-gray-50/50 px-8 py-5 flex flex-wrap justify-between items-center gap-4 border-b border-gray-100">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Order ID</p>
                  <p className="text-sm font-bold text-gray-900">{order._id}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</p>
                  <p className="text-sm font-bold text-gray-900">{new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Amount</p>
                  <p className="text-sm font-black text-primary">₹{order.amount}</p>
                </div>
                <div className="px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-green-100">
                  {order.status}
                </div>
              </div>
              
              <div className="divide-y divide-gray-50">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:bg-gray-50/30 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white rounded-2xl border border-gray-100 p-2 flex-shrink-0">
                        <img
                          src={item.image || 'fresh_fruits_image.png'}
                          alt={item.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{item.name}</h3>
                        <p className="text-xs font-bold text-gray-400">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-gray-900">₹{item.price * item.quantity}</p>
                      <p className="text-[10px] font-bold text-gray-400">₹{item.price} each</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default MyOrders;

