

import React, { Component } from "react";
import axios from "axios";
import { withRouter } from "../../withRouter";
import "./details.css";
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { data, Link } from "react-router-dom";
import MenuDisplay from "./menuDetails";
import Header from "../Header";
const base_url = "http://localhost:5000";

class Details extends Component {
  constructor(props) {
    super(props);
    this.state = {
      details: null,
      error: null,
      mealId: null,
      menuList:'',
      userItem:''
      
    };
  }

  async componentDidMount() {
  let params = new URLSearchParams(this.props.location.search);
  let restId = params.get("restId");
  let mealId = params.get("mealId");
  this.setState({ mealId });

  if (!restId) {
    this.setState({ error: "No restaurant selected" });
    return;
  }

  try {
    // Fetch restaurant details
    const res = await axios.get(`${base_url}/restaurants`, {
      params: { restaurants_id: restId }
    });

    // Fetch menu items for this restaurant
    const menuResponse = await axios.get(`${base_url}/menu`, {
      params: { restaurant_id: restId }
    });

    this.setState({
      details: res.data[0],
      menuList: menuResponse.data
    });
  } catch (err) {
    console.error("Error fetching data:", err);
    this.setState({ error: "Failed to fetch restaurant details" });
  }
}

  // proceed = () => {
  //   sessionStorage.setItem('menu',this.state.userItem);
  //   this.props.history.push(`/placeOrder/${this.state.details.restaurant_name}`)
  // }
  
proceed = () => {
    sessionStorage.setItem("menu", this.state.userItem);
    // ✅ navigate injected from Routing.js wrapper
    this.props.navigate(`/placeOrder/${this.state.details.name}`);
  };



  addToCart = (data) => {
    this.setState({userItem:data})
  }

  render() {
    const { details, error } = this.state;

    if (error) return <p>{error}</p>;
    if (!details) return <p>Loading...</p>;

     return(
        <>
        <Header/>
           <div className="main">
                <div className="tileImage">   {/* was titltImage */}
                    <div className="imageClass">
                    <img src={details.restaurant_thumb} alt={details.name} />
                    </div>
                </div>

                <div className="tileContent">
                    <div className="content">
                    <h1>{details.name}</h1>
                    <span id="cfeedback">231 Customers Rating Average</span>
                    <h3>Old Price <del>Rs. 450</del></h3>
                    <h3>Offer Price Rs. {details.cost}</h3>
                    <h3>
                        Best Taste of Fresh Chai with Samosa At your Door or DineIn
                    </h3>
                    <div>
                        <div className="icons">
                        <img src="https://i.ibb.co/wJvrhYg/veg.png" alt="veg" />
                        </div>
                        <div className="icons">
                        <img src="https://i.ibb.co/mD3jpgc/sentizied.png" alt="safe" />
                        </div>
                    </div>
                    </div>
                </div>
                 <Tabs>
                    <TabList>
                        <Tab>About</Tab>
                        <Tab>Contact</Tab>
                    </TabList>

                    <TabPanel>
                        <h2>{details.name}</h2>
                        <p>{details.name}  is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
                        </p>
                    </TabPanel>
                    <TabPanel>
                        <h2>{details.address}</h2>
                        <h3>Contact: {details.contact_number}</h3>
                    </TabPanel>
                </Tabs>
                <Link to={`/listing/${this.state.mealId}`} className="btn btn-danger">
                Back
                </Link> &nbsp;
                <button className="btn btn-success" onClick={this.proceed}>
                    proceed
                </button>
                <div className="col-md-12">
                    <center>Menu</center>
                    <MenuDisplay menudata={this.state.menuList}
                    finalOrder={(data) => {this.addToCart(data)}}/>
                    
                </div>
            </div>
        </>
        )
    
  }
}

export default withRouter(Details);
