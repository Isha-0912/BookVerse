import React from "react";
import "./Rating.css";

function Rating({ rating }) {

    if (!rating) {
        return (
            <div className="rating">
                No ratings yet
            </div>
        );
    }

    return (

        <div className="rating">

            {[1,2,3,4,5].map((star)=>(

                <span
                    key={star}
                    className={star<=Math.round(rating)?"filled":""}
                >
                    ★
                </span>

            ))}

            <span style={{marginLeft:"10px"}}>
                {rating}
            </span>

        </div>

    );

}

export default Rating;