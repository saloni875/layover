import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from "./components/Footer";
import About from "./pages/About";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import CategoryProduct from "./pages/CategoryProduct";
import CategoryPage from "./pages/CatrgoryPage";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import MyOrders from "./pages/MyOrder";
import Profile from "./pages/Profile";
import useAuthStore from "./store/authStore";
import AdminDashboard from "./pages/AdminDashboard";
import useCartStore from "./store/cartStore";
import api from "./api";
import useWishlistStore from "./store/wishlistStore";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import ReturnShippingPolicy from "./pages/ReturnShippingPolicy";

// Protect customer-only pages
function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const authChecked = useAuthStore((state) => state.authChecked);
  const location = useLocation();


  if (!authChecked) {
    return <p className="text-center mt-20">Checking your session...</p>;
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}

// Protect admin-only pages
function AdminRoute({ children }) {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const authChecked = useAuthStore(
    (state) => state.authChecked
  );

  const user = useAuthStore(
    (state) => state.user
  );

  const location = useLocation();

  if (!authChecked) {
    return (
      <p className="text-center mt-20">
        Checking your session...
      </p>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  if (user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {

  const cartItems = useCartStore((state) => state.cartItems);
  const storeAddToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const wishlistItems = useWishlistStore(
    (state) => state.wishlistItems
  );

  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  );

  const navigate = useNavigate();
  const location = useLocation();

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const checkAuth = useAuthStore(
    (state) => state.checkAuth
  );

  // Validate saved session when website opens
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);


  const addToCart = async (product, selectedColor) => {
    if (!isAuthenticated) {
      navigate("/login", {
        state: { from: location },
      });
      return;
    }

    try {
      await api.post("/cart/add", {
        productId: product._id || product.id,
        quantity: 1,
        selectedColor: selectedColor || "",
      });

      storeAddToCart(product, selectedColor || "");

    } catch (error) {
      console.error("Add to cart error:", error);

      alert(
        error.response?.data?.message ||
        "Failed to add product to cart."
      );
    }
  };



  return (
    <>
      <Navbar
        cartCount={cartItems.reduce(
          (total, item) => total + Number(item.quantity || 1),
          0
        )}
        wishlistCount={wishlistItems.length}
      />

      <Routes>

        {/* Public pages */}
        <Route path="/" element={
          <Home
            wishlistItems={wishlistItems}
            toggleWishlist={toggleWishlist}
          />
        }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/category/:categoryName"
          element={
            <CategoryProduct
              wishlistItems={wishlistItems}
              toggleWishlist={toggleWishlist}
            />
          }
        />

        <Route
          path="/category"
          element={<CategoryPage />}
        />

        <Route
          path="/product/:id"
          element={
            <ProductDetails
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              wishlistItems={wishlistItems}
            />
          }
        />

        {/* Customer-only pages */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart
                cartItems={cartItems}
                removeFromCart={removeFromCart}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <MyOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <Wishlist
                wishlistItems={wishlistItems}
                toggleWishlist={toggleWishlist}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment/:id"
          element={
            <ProtectedRoute>
              <Payment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsConditions />} />
        <Route
          path="/return-shipping-policy"
          element={<ReturnShippingPolicy />}
        />

        <Route
          path="*"
          element={
            <h1 className="text-center mt-20 text-3xl font-bold">
              404 - Page Not Found
            </h1>
          }
        />

      </Routes>

      <Footer />
    </>
  );
}

export default App;