import { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, setUser, axios, setToken } = useContext(AppContext);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });
  const [image, setImage] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setUserData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || ""
      });
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("address", userData.address);
      if (image) {
        formData.append("image", image);
      }

      const { data } = await axios.post("/api/user/update", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      if (data.success) {
        setUser(data.user);
        setIsEditing(false);
        setImage(null);
        toast.success("Profile updated successfully");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to update profile");
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    navigate("/");
  };

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-2xl font-semibold text-gray-700">Please Login to View Profile</h2>
        <button 
          onClick={() => navigate("/")}
          className="mt-6 px-8 py-3 bg-primary text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all"
        >
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header/Cover Section */}
        <div className="h-40 bg-gradient-to-r from-primary to-green-600 relative">
          <div className="absolute -bottom-16 left-10">
            <div className="w-32 h-32 rounded-3xl bg-white p-1 shadow-2xl border-4 border-white group relative overflow-hidden">
              <img 
                src={image ? URL.createObjectURL(image) : (user.image ? `http://localhost:5000/images/${user.image}` : `https://ui-avatars.com/api/?name=${user.name}&background=random&size=128`)} 
                alt="Profile" 
                className="w-full h-full rounded-2xl object-cover"
              />
              {isEditing && (
                <label className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-white text-xs font-bold bg-white/20 px-2 py-1 rounded backdrop-blur-sm">Change</span>
                  <input 
                    type="file" 
                    hidden 
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                  />
                </label>
              )}
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="pt-20 pb-12 px-10">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-1">{user.name}</h1>
              <p className="text-gray-500 font-medium">Verified Customer</p>
            </div>
            <div className="flex gap-4">
              {!isEditing ? (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-2 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-white transition-all"
                >
                  Edit Profile
                </button>
              ) : (
                <button 
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2 border-2 border-gray-200 text-gray-500 rounded-full font-semibold hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
              )}
              <button 
                onClick={logout}
                className="px-6 py-2 bg-red-50 text-red-600 rounded-full font-semibold hover:bg-red-600 hover:text-white transition-all"
              >
                Logout
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Info Cards */}
            <div className="space-y-8">
              <h3 className="text-xl font-bold text-gray-900 border-b pb-2">Contact Information</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Full Name</label>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={userData.name}
                      onChange={(e) => setUserData({...userData, name: e.target.value})}
                      className="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary outline-none"
                    />
                  ) : (
                    <p className="text-lg font-medium text-gray-800">{user.name}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Email Address</label>
                  <p className="text-lg font-medium text-gray-800">{user.email}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Phone Number</label>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={userData.phone}
                      onChange={(e) => setUserData({...userData, phone: e.target.value})}
                      className="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary outline-none"
                      placeholder="Enter phone number"
                    />
                  ) : (
                    <p className="text-lg font-medium text-gray-800">{user.phone || "Not provided"}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-xl font-bold text-gray-900 border-b pb-2">Default Address</h3>
              
              <div>
                <label className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Shipping Address</label>
                {isEditing ? (
                  <textarea 
                    value={userData.address}
                    onChange={(e) => setUserData({...userData, address: e.target.value})}
                    className="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary outline-none h-32 resize-none"
                    placeholder="Enter your full address"
                  />
                ) : (
                  <p className="text-lg font-medium text-gray-800 leading-relaxed">
                    {user.address || "No address added yet."}
                  </p>
                )}
              </div>

              {isEditing && (
                <button 
                  onClick={handleUpdate}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Save Changes
                </button>
              )}

              <div className="pt-4 grid grid-cols-2 gap-4">
                <button 
                  onClick={() => navigate("/my-orders")}
                  className="p-6 bg-green-50 rounded-3xl text-center group hover:bg-primary transition-all"
                >
                  <p className="text-primary font-bold text-lg group-hover:text-white">My Orders</p>
                  <p className="text-xs text-gray-400 group-hover:text-white/80">View history</p>
                </button>
                <button 
                  onClick={() => navigate("/cart")}
                  className="p-6 bg-blue-50 rounded-3xl text-center group hover:bg-blue-600 transition-all"
                >
                  <p className="text-blue-600 font-bold text-lg group-hover:text-white">My Cart</p>
                  <p className="text-xs text-gray-400 group-hover:text-white/80">Checkout items</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
