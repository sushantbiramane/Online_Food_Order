import React, { useState, useEffect } from "react";
import "./displayOrder.css";

const DisplayOrder = ({ orderData, setOrderData }) => {
  const userData = JSON.parse(sessionStorage.getItem("userInfo")) || {};
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (orderData) {
      setOrders(orderData.filter((item) => item.email === userData.email));
    }
  }, [orderData, userData.email]);

  const handleCancel = async (id) => {
    const confirm = window.confirm("Are you sure you want to cancel this order?");
    if (!confirm) return;

    try {
      await fetch(`http://localhost:8300/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Cancelled" }),
      });

      const updatedOrders = orders.map((order) =>
        order.id === id ? { ...order, status: "Cancelled" } : order
      );
      setOrders(updatedOrders);

      if (setOrderData) {
        const updatedParent = orderData.map((order) =>
          order.id === id ? { ...order, status: "Cancelled" } : order
        );
        setOrderData(updatedParent);
      }
    } catch (err) {
      console.error("Failed to cancel order:", err);
    }
  };

  const renderTable = () => {
    if (!orders.length) return <tr><td colSpan="10" style={{textAlign:"center"}}>No orders found.</td></tr>;

    return orders.map((item) => (
      <tr key={item.id}>
        <td>{item.id}</td>
        <td>{item.hotel_name}</td>
        <td>{item.name}</td>
        <td>{item.phone}</td>
        <td>{item.email}</td>
        <td>Rs{item.cost}</td>
        <td>{item.date || "-"}</td>
        <td>{item.status || "Pending"}</td>
        <td>{item.paymentId || "-"}</td>
        <td>
          {item.status !== "Cancelled" && (
            <button className="cancel-btn" onClick={() => handleCancel(item.id)}>
              Cancel
            </button>
          )}
        </td>
      </tr>
    ));
  };

  return (
    <div className="container">
      <center><h3>My Orders</h3></center>
      <table>
        <thead>
          <tr>
            <th>OrderId</th>
            <th>Rname</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Cost</th>
            <th>Date</th>
            <th>Status</th>
            <th>PaymentId</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>{renderTable()}</tbody>
      </table>
    </div>
  );
};

export default DisplayOrder;
