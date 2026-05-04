import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Orders = () => {
  const { orders } = useContext(AppContext);

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2">Customer Orders</h1>
          <p className="text-gray-500 font-medium">Manage and process incoming store orders</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
          <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
          {orders.length} Total Orders
        </div>
      </div>

      <div className="space-y-8">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center premium-card rounded-[40px]">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
               <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                 <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
               </svg>
            </div>
            <p className="text-xl font-bold text-gray-900 mb-2">No customer orders yet</p>
            <p className="text-gray-500">Wait for customers to place orders in your store.</p>
          </div>
        ) : (
          orders.map((order, index) => (
            <div
              key={order._id || index}
              className="premium-card rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Order Header */}
              <div className="bg-gray-50/50 px-8 py-5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-6">
                 <div className="flex flex-wrap items-center gap-10">
                   <div>
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Customer</p>
                     <p className="text-sm font-bold text-gray-900">{order.address.firstName} {order.address.lastName}</p>
                   </div>
                   <div>
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Order Date</p>
                     <p className="text-sm font-bold text-gray-700">{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                   </div>
                   <div>
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Status</p>
                     <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">
                       {order.status}
                     </span>
                   </div>
                 </div>
                 <div className="text-right">
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Payout</p>
                   <p className="text-2xl font-black text-indigo-600">₹{order.amount}</p>
                 </div>
              </div>

              {/* Order Content */}
              <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
                 {/* Items List */}
                 <div className="lg:col-span-2 space-y-4">
                   <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Ordered Items</p>
                   {order.items.map((item, idx) => (
                     <div key={idx} className="flex items-center gap-4 bg-gray-50/50 p-4 rounded-2xl border border-gray-50">
                       <div className="w-12 h-12 bg-white rounded-xl border border-gray-100 p-1 flex-shrink-0">
                         <img
                           src={item.image || 'fresh_fruits_image.png'}
                           alt={item.name}
                           className="w-full h-full object-contain"
                         />
                       </div>
                       <div className="flex-1">
                         <p className="text-sm font-bold text-gray-900">{item.name}</p>
                         <p className="text-xs font-bold text-gray-400">Quantity: {item.quantity}</p>
                       </div>
                       <p className="text-sm font-black text-gray-700">₹{item.price * item.quantity}</p>
                     </div>
                   ))}
                 </div>

                 {/* Shipping & Payment Info */}
                 <div className="space-y-6">
                   <div>
                     <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Shipping Address</p>
                     <div className="text-sm font-bold text-gray-600 leading-relaxed">
                       <p>{order.address.street}</p>
                       <p>{order.address.city}, {order.address.state}</p>
                       <p>{order.address.zipcode}, {order.address.country}</p>
                     </div>
                   </div>
                   <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                     <div>
                       <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Payment Method</p>
                       <p className="text-sm font-bold text-gray-900">{order.paymentMethod}</p>
                     </div>
                     <div className="text-right">
                       <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Payment Status</p>
                       <span className={`text-xs font-black uppercase tracking-widest ${order.payment ? 'text-green-500' : 'text-orange-500'}`}>
                         {order.payment ? 'Paid' : 'Pending'}
                       </span>
                     </div>
                   </div>
                   <button 
                     onClick={() => toast.success("Feature coming soon!")}
                     className="w-full py-4 bg-gray-900 text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-600 transition-all shadow-xl shadow-gray-100"
                   >
                     Process Order
                   </button>
                 </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;

