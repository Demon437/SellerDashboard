// src/App.jsx
import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Import Layout
import Layout from "./Layout";

// Import Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import Leads from "./pages/Leads";
import Bids from "./pages/Bids";
import Contact from "./pages/Contact";
import SellerOnboarding from "./pages/SellerOnboarding";
import SellerDashboard from "./pages/SellerDashboard";
import MyAccount from "./pages/MyAccount";
import ProfileForm from "./pages/ProfileForm";
import Login from "./pages/Login";

const queryClient = new QueryClient();

/**
 * 🔝 Global ScrollToTop
 * Har route change par page ko top pe scroll karega
 */
function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto", // "smooth" bhi use kar sakte ho agar chaaho
    });
  }, [location.pathname]);

  return null;
}

/**
 * A wrapper to hide the main Header/Footer for specific pages
 * (register, login, seller onboarding, etc.)
 */
const LayoutWrapper = ({ children }) => {
  const location = useLocation();
  const path = location.pathname.toLowerCase();

  // Pages that should NOT use the main website navigation (no Layout)
  const isStandalonePage =
    path.startsWith("/register") ||
    path.startsWith("/selleronboarding") ||
    path.startsWith("/profile") ||
    path.startsWith("/login");

  if (isStandalonePage) {
    return children;
  }

  return <Layout>{children}</Layout>;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        {/* 🔝 Global scroll reset for ALL routes */}
        <ScrollToTop />

        <LayoutWrapper>
          <Routes>
            {/* Standalone pages */}
            <Route path="/register" element={<ProfileForm />} />
            <Route path="/login" element={<Login />} />
            <Route path="/selleronboarding" element={<SellerOnboarding />} />

            {/* Pages with Layout (header + footer) */}
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/bids" element={<Bids />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/myaccount" element={<MyAccount />} />
            <Route path="/sellerdashboard" element={<SellerDashboard />} />
            <Route path="/sellerdashboard/:section" element={<Home />} />
          </Routes>
        </LayoutWrapper>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
