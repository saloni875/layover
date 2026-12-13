import { useState, useEffect } from "react";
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

import useAuthStore from "./store/authStore";
import AdminDashboard from "./pages/AdminDashboard";
import useCartStore from "./store/cartStore";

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
  const [wishlistItems, setWishlistItems] = useState([]);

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

  // const addToCart = (product, selectedColor) => {

  //   if (!isAuthenticated) {
  //     navigate("/login", {
  //       state: { from: location }
  //     });
  //     return;
  //   }

  //   const existingItem = cartItems.find(
  //     (item) => item.id === product.id &&
  //       item.selectedColor === selectedColor
  //   );

  //   if (existingItem) {
  //     setCartItems((prev) =>
  //       prev.map((item) =>
  //         item.id === product.id &&
  //           item.selectedColor === selectedColor
  //           ? { ...item, quantity: item.quantity + 1 }
  //           : item
  //       )
  //     );
  //   } else {
  //     setCartItems((prev) => [
  //       ...prev,
  //       { ...product, quantity: 1, selectedColor }
  //     ]);
  //   }
  // };

  // const removeFromCart = (id, selectedColor) => {
  //   setCartItems((prev) =>
  //     prev.filter(
  //       (item) => !(item.id === id && item.selectedColor === selectedColor)
  //     )
  //   );
  // };

  const addToCart = (product, selectedColor) => {
    if (!isAuthenticated) {
      navigate("/login", {
        state: { from: location },
      });
      return;
    }

    storeAddToCart(product, selectedColor);
  };

  const toggleWishlist = (product) => {

    if (!isAuthenticated) {
      navigate("/login", {
        state: { from: location }
      });
      return;
    }


    setWishlistItems((prevItems) => {
      const alreadyExists = prevItems.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        return prevItems.filter(
          (item) => item.id !== product.id
        );
      }

      return [...prevItems, product];
    });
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
        <Route path="/" element={<Home />} />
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
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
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