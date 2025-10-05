

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import ListingDisplay from "./listingDisplay";
import "./listing.css";
import CuisineFilter from "../filters/cuisineFilter";
import CostFilter from "../filters/costFilter";
import Header from "../Header";

// const base_url = "http://localhost:5000";
const base_url ="http://localhost:5000";
function Listing() {
  const { mealId } = useParams();
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [restaurantList, setRestaurantList] = useState([]);

  useEffect(() => {
    if (mealId) {
      axios
        .get(`${base_url}/restaurants?mealtype_id=${mealId}`)
        .then((res) => {
          setAllRestaurants(res.data);
          setRestaurantList(res.data);
        })
        .catch((err) => console.error("Error fetching restaurants:", err));
    }
  }, [mealId]);

  // Cuisine filter
  const handleCuisineFilter = (cuisine_id) => {
    if (!cuisine_id) {
      setRestaurantList(allRestaurants);
    } else {
      const filtered = allRestaurants.filter((rest) =>
        rest.cuisines.some((c) => c.cuisine_id.toString() === cuisine_id)
      );
      setRestaurantList(filtered);
    }
  };

  // Cost filter
  const handleCostFilter = (costRange) => {
    if (!costRange) {
      setRestaurantList(allRestaurants);
      return;
    }

    let filtered = [];
    if (costRange.includes("-")) {
      const [min, max] = costRange.split("-").map(Number);
      filtered = allRestaurants.filter(
        (rest) => rest.cost >= min && rest.cost <= max
      );
    } else {
      // greater than 2000
      filtered = allRestaurants.filter((rest) => rest.cost >= 2000);
    }

    setRestaurantList(filtered);
  };

  return (
    <>
    <Header/>
    <div className="row">
      <div id="mainListing">
        <div id="filter">
          <hr />
          <CuisineFilter handleFilter={handleCuisineFilter} />
          <hr />
          <CostFilter handleFilter={handleCostFilter} />
        </div>
        <ListingDisplay listData={restaurantList} />
      </div>
    </div>
    </>
  );
}

export default Listing;
