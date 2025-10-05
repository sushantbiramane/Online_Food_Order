import React, { Component } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./placeOrder.css";

import Header from "../Header";

const url = "http://localhost:5000/menu";

// Unique ID generator
const generateId = () => Date.now() + Math.floor(Math.random() * 1000);

class PlaceOrder extends Component {
  constructor(props) {
    super(props);
    const sessionData = sessionStorage.getItem("userInfo");
    const data = sessionData ? JSON.parse(sessionData) : {};

    this.state = {
      id: generateId(),
      hotel_name: this.props.params?.restName || "",
      name: data?.name || "",
      email: data?.email || "",
      cost: 0,
      phone: data?.phone || "",
      address: "tal-jaoli , Dist-Satara",
      menuItem: [],
      status: "Pending",
    };
  }

  handleChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  // Navigate to payment (no saving here → prevents double entry)
  goToPayment = () => {
    const menuIds = sessionStorage.getItem("menu");
    if (!menuIds) return alert("No menu items selected!");

    const orderObj = { ...this.state, menuItem: menuIds, date: new Date().toLocaleString() };
    this.props.navigate("/payment", { state: { order: orderObj } });
  };

  renderItem = (data) =>
    data.map((item) => (
      <div className="orderItem" key={item.menu_id}>
        <img src={item.menu_image} alt={item.menu_name} />
        <h4>{item.menu_name}</h4>
        <p>₹{item.menu_price}</p>
      </div>
    ));

  componentDidMount() {
    const menuIds = sessionStorage.getItem("menu");
    if (!menuIds) return;

    const ids = [...new Set(menuIds.split(",").map((id) => parseInt(id)))];
    if (ids.length === 0) return;

    fetch(`${url}?menu_id=${ids.join("&menu_id=")}`)
      .then((res) => res.json())
      .then((data) => {
        const filteredItems = data.filter((item) => ids.includes(item.menu_id));
        const totalPrice = filteredItems.reduce((sum, item) => sum + parseFloat(item.menu_price), 0);
        this.setState({ menuItem: filteredItems, cost: totalPrice });
      })
      .catch((err) => console.error(err));
  }

  render() {
    return (
      <>
        <Header />
        <div className="container">
          <div className="panel panel-primary">
            <div className="panel-heading">
              <h3>Your Order for {this.state.hotel_name}</h3>
            </div>
            <div className="panel-body">
              <div className="row">
                <input type="hidden" name="cost" value={this.state.cost} />
                <input type="hidden" name="id" value={this.state.id} />
                <input type="hidden" name="hotel_name" value={this.state.hotel_name} />

                <div className="form-group col-md-6">
                  <label>Name</label>
                  <input className="form-control" name="name" value={this.state.name} onChange={this.handleChange} />
                </div>

                <div className="form-group col-md-6">
                  <label>Email</label>
                  <input className="form-control" name="email" value={this.state.email} onChange={this.handleChange} />
                </div>

                <div className="form-group col-md-6">
                  <label>Phone</label>
                  <input className="form-control" name="phone" value={this.state.phone} onChange={this.handleChange} />
                </div>

                <div className="form-group col-md-6">
                  <label>Address</label>
                  <input className="form-control" name="address" value={this.state.address} onChange={this.handleChange} />
                </div>

                {this.renderItem(this.state.menuItem)}

                <div className="row">
                  <div className="col-md-12">
                    <h2>Total Price: Rs. {this.state.cost}</h2>
                  </div>
                </div>

                <button className="btn btn-success" onClick={this.goToPayment}>
                  Proceed to Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}

// Router wrapper
function PlaceOrderWrapper(props) {
  const navigate = useNavigate();
  const params = useParams();
  return <PlaceOrder {...props} navigate={navigate} params={params} />;
}

export default PlaceOrderWrapper;

