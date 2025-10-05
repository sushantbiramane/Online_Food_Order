import React, { Component } from "react";

class CostFilter extends Component {
  handleChange = (event) => {
    const costRange = event.target.value; // empty string for "All"
    this.props.handleFilter(costRange);
  };

  render() {
    return (
      <>
        <center>
          <h3>Cost Filter</h3>
        </center>
        <div style={{ marginLeft: "15%" }} onChange={this.handleChange}>
          <label className="radio">
            <input type="radio" name="cost" value="" /> All
          </label>
          <label className="radio">
            <input type="radio" name="cost" value="0-300" /> Less than ₹300
          </label>
          <label className="radio">
            <input type="radio" name="cost" value="301-600" /> ₹301–₹600
          </label>
          <label className="radio">
            <input type="radio" name="cost" value="601-900" /> ₹1601–₹900
          </label>
          <label className="radio">
            <input type="radio" name="cost" value="901-5000" /> More than ₹900
          </label>
        </div>
      </>
    );
  }
}

export default CostFilter;
