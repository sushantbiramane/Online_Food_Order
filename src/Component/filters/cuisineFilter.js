
import React, { Component } from "react";

class CuisineFilter extends Component {
  handleChange = (event) => {
    const cuisine_id = event.target.value; // empty string for "All"
    this.props.handleFilter(cuisine_id);
  };

  render() {
    return (
      <>
        <center>
          <h3>Cuisine Filter</h3>
        </center>
        <div style={{ marginLeft: "15%" }} onChange={this.handleChange}>
          <label className="radio">
            <input type="radio" name="cuisine" value="" /> All
          </label>
          <label className="radio">
            <input type="radio" name="cuisine" value="1" /> North Indian
          </label>
          <label className="radio">
            <input type="radio" name="cuisine" value="2" /> Mughlai
          </label>
          <label className="radio">
            <input type="radio" name="cuisine" value="3" /> South Indian
          </label>
          <label className="radio">
            <input type="radio" name="cuisine" value="4" /> Chinese
          </label>
          <label className="radio">
            <input type="radio" name="cuisine" value="5" /> Punjabi
          </label>
          <label className="radio">
            <input type="radio" name="cuisine" value="6" /> Tandoor
          </label>
          <label className="radio">
            <input type="radio" name="cuisine" value="7" /> Street Food
          </label>
          <label className="radio">
            <input type="radio" name="cuisine" value="8" /> Chettinad
          </label>
        </div>
      </>
    );
  }
}

export default CuisineFilter;
