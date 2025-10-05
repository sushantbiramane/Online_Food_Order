
import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Home from '../Component/Home/Home';
import Listing from '../Component/listing/listing';
import Details from '../Component/Details/details';
import PlaceOrder from '../Component/orders/placeOrder';
import ViewOrder from '../Component/orders/viewOrder';
import Login from './Login/Login';
import Register from './Login/Register';
import Payment from './orders/Payment';

// ✅ Wrapper for Details (to inject navigate)
const DetailsWrapper = () => {
  const navigate = useNavigate();
  return <Details navigate={navigate} />;
};

// ✅ Wrapper for PlaceOrder (to inject params)
const PlaceOrderWrapper = () => {
  const params = useParams();
  return <PlaceOrder params={params} />;
};

const Routing = () => {
  return (
    <BrowserRouter>
    

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/listing/:mealId" element={<Listing />} />
        <Route path="/details" element={<DetailsWrapper />} />
        <Route path="/viewBooking" element={<ViewOrder />} />
        <Route path="/placeOrder/:restName" element={<PlaceOrderWrapper />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/payment" element={<Payment />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default Routing;




