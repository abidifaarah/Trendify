import { useEffect, useState } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./components/Home";
import ProductDetails from "./components/product/ProductDetails";

// cart Imports
import Cart from "./components/cart/Cart";
import Shipping from "./components/cart/Shipping";
import ConfirmOrder from "./components/cart/ConfirmOrder";
import Payment from "./components/cart/Payment";
import OrderSuccess from './components/cart/OrderSuccess'; 
import ListOrders from "./components/order/ListOrders";
//Auth Imports
import Login from "./components/user/Login";
import Register from "./components/user/Register";
import { loadUser } from "./actions/userActions";
import ProtectedRoute from "./components/route/ProtectedRoute";

// Admin imports
import Dashboard from "./components/admin/Dashboard";
import ProductsList from "./components/admin/ProductsList";
import NewProduct from "./components/admin/NewProduct";

import store from "./store";

// payment
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const StripeWrapper = ({ children }) => {
  const [stripeApiKey, setStripeApiKey] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getStripeApiKey = async () => {
      try {
        const { data } = await axios.get("/api/v1/stripeapi");
        setStripeApiKey(data.stripeApiKey);
      } catch (error) {
        console.error("Error fetching Stripe API key:", error);
      } finally {
        setLoading(false);
      }
    };
    getStripeApiKey();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!stripeApiKey) {
    return <div>Error: Unable to load Stripe</div>;
  }

  return (
    <Elements stripe={loadStripe(stripeApiKey)}>
      {children}
    </Elements>
  );
};

const App = () => {
  useEffect(() => {
    store.dispatch(loadUser());
  }, []);

  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <div className="container container-fluid">
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login/shipping" element={<Shipping />} />
            <Route path="/order/confirm" element={<ConfirmOrder />} />
            <Route path="/success" element={<OrderSuccess />} />
            <Route path="/orders/me" element={<ListOrders />} />
            <Route
              path="/payment"
              element={
                <StripeWrapper>
                  <Payment />
                </StripeWrapper>
              }
            />
            </Routes>
        </div> 
        <Routes> 
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin/products" element={<ProductsList />}/>
            <Route path="/admin/product/new" element={<NewProduct />} />
        </Routes>
         
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;


/*{stripeApiKey && (
                <Route
                  path="/payment"
                  element={
                    <Elements stripe={loadStripe(stripeApiKey)}>
                      <Payment />
                    </Elements>
                  }
                />
              )} */