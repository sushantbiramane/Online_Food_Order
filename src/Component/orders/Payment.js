import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./payment.css";

const purl = "http://localhost:8300/orders";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  const [status, setStatus] = useState("form"); // form | loading | success | fail
  const [finalOrder, setFinalOrder] = useState(null);

  const handlePayment = async (status) => {
    if (!order) return;

    const paymentId = "TXN" + Math.floor(Math.random() * 1000000);
    const updatedOrder = { ...order, status, paymentId };
    setFinalOrder(updatedOrder);

    if (status === "Success") {
      setStatus("loading"); // show spinner first

      // after 2 sec show success
      setTimeout(() => {
        setStatus("success");

        // save + redirect after 2 sec
        setTimeout(async () => {
          await fetch(purl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedOrder),
          });
          navigate("/viewBooking");
        }, 2000);
      }, 2000);
    } else {
      setStatus("fail");
      setTimeout(() => navigate("/viewBooking"), 1500);
    }
  };

  return (
    <div className="paytm-container">
      {status === "form" && (
        <div className="paytm-box">
          <div className="paytm-header">
            <img src="/images/paytm_logo.png" alt="Paytm Logo" className="paytm-logo" />
            <h3>Secure Payment</h3>
          </div>

          <div className="paytm-body">
            <h4>Merchant: Biramane Web</h4>
            <p>Order ID: {order?.id}</p>
            <p>Amount: ₹{order?.cost}</p>

            <div className="paytm-card">
              <label>Card Number</label>
              <input type="text" placeholder="4111 1111 1111 1111" />
              <label>Expiry Date</label>
              <input type="text" placeholder="MM/YY" />
              <label>CVV</label>
              <input type="password" placeholder="***" />
            </div>

            <div className="paytm-btns">
              <button className="btn-success" onClick={() => handlePayment("Success")}>
                Pay ₹{order?.cost}
              </button>
              <button className="btn-fail" onClick={() => handlePayment("Failed")}>
                Cancel
              </button>
            </div>
          </div>

          <div className="paytm-footer">
            <p>🔒 100% Secure Payment powered by Paytm</p>
          </div>
        </div>
      )}

      {status === "loading" && (
        <div className="loading-screen">
          <div className="spinner"></div>
          <h3>Processing Payment...</h3>
        </div>
      )}

      {status === "success" && (
        <div className="success-screen">
          <img src="/images/paytm_logo.png" alt="Paytm Logo" className="paytm-logo" />
          <div className="tick">✔</div>
          <h2>Payment Successful</h2>
        </div>
      )}

      {status === "fail" && (
        <div className="fail-screen">
          <img src="/images/paytm_logo.png" alt="Paytm Logo" className="paytm-logo" />
          <div className="cross">✖</div>
          <h2>Payment Failed</h2>
        </div>
      )}
    </div>
  );
}

export default Payment;
