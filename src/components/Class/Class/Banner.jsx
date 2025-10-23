import React from "react";
import './banner.css'

class Banner extends React.Component {
    render(){
        return <div className="banner">
            <div className="ch1">
                <img src="https://img.freepik.com/premium-photo/elegant-fashion-showcase-white-background_153608-36844.jpg" alt="" />
                <div className="innerchildch1">
                    <h3>Spring / Summer Collection 2017</h3>
                    <p class="maintxt">Get up to 30% Off <br/>New Arrivals</p>
                    <button>ShopNow</button>
                </div>
            </div>
            
        </div>
    }

}
export default Banner