import React, { useEffect, useState } from 'react';
import './Search.css';

const base_url = "http://localhost:5000";

function Search() {
  const [location, setLocation] = useState([]);
  const [restData, setRestData] = useState([]);

  useEffect(() => {
    fetch(`${base_url}/location`)
      .then((res) => res.json())
      .then((data) => setLocation(data))
      .catch((err) => console.error("Error fetching locations:", err));
  }, []);

  const handleCity = (event) => {
    let stateId = event.target.value;
    fetch(`${base_url}/restaurants?state_id=${stateId}`)
      .then((res) => res.json())
      .then((data) => setRestData(data))
      .catch((err) => console.error("Error fetching restaurants:", err));
  };

  return (
    <div id="search">
      <div id="logo">
        <span>B!</span>
      </div>
      <div id="heading">
        Search Place Near To You
      </div>
      <div id="dropdown">
        <select onChange={handleCity}>
          <option>---Select Your City---</option>
          {location.map((item) => (
            <option value={item.state_id} key={item._id}>
              {item.state}
            </option>
          ))}
        </select>

        <select className="restSelect">
          <option>---Select Restaurants---</option>
          {restData.map((item) => (
            <option value={item.restaurants_id} key={item.restaurants_id}>
              {item.name} | {item.address}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Search;



