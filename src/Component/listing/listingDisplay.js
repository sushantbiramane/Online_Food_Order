

import { render } from "@testing-library/react";
import React from "react";
import { Link } from "react-router-dom";

const ListingDisplay = (props) => {

        const renderData = ({listData}) => {
            if(listData){
                if(listData.length>0){
                  return  listData.map((item) => {
                             return(
                            <div className="item" key={item._id}>
                                <div className="row">
                                    <div className="col-md-5">
                                    <img src={item.restaurant_thumb} className="Image"
                                    alt={item.name}/>
                                    </div>
                                    <div className="col-md-7">
                                        <div className="hotel_name">
                                            <Link to={`/details?restId=${item.restaurants_id}`}>
                                                {item.name}
                                            </Link>
                                        </div>
                                        <div className="city_name">📍 {item.address}</div>
                                        <div className="city_name">⭐ {item.rating}</div>
                                        <div className="city_name">💰 ₹{item.cost} for two</div>

                                         <div className="labelDiv"> 
                                            <span className="label label-primary">
                                                {item.mealTypes[0].mealtype_name}
                                            </span> &nbsp;
                                            <span className="label label-success">
                                                {item.mealTypes[1].mealtype_name}
                                            </span> &nbsp;
                                        </div>

                                         <div className="labelDiv"> 
                                            <span className="label label-warning">
                                                {item.cuisines[0].cuisines_name}
                                            </span> &nbsp;
                                            <span className="label label-danger">
                                                {item.cuisines[1].cuisines_name}
                                            </span> &nbsp;
                                        </div> 
                                    </div>
                                </div>
                            </div>
                        )
                    })
                       
                }else{
                    return(
                        <div>
                            <h2>No Data Found For filter</h2>
                        </div>
                    )
                }
            }else{
                return(
                <div>
                <h2>Loading....</h2>
                <img src="/images/loader.gif" alt="loader" />
                </div>
                )
            }
        }

    return(
        <div id="content">
            {renderData(props)}
        </div>
    )

}
export default ListingDisplay; 


