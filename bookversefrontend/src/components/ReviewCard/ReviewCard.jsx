import React from "react";
import Rating from "../Rating/Rating";
import "./ReviewCard.css";


function ReviewCard({review}){


    return (

        <div className="review-card">


            <div className="review-top">


                <div className="user">

                    👤 {review.username || "User"}

                </div>


                <Rating
                    rating={review.rating}
                />


            </div>



            <p className="review-text">

                {review.comment}

            </p>



            <small>

                {new Date(review.createdAt)
                .toLocaleDateString()}

            </small>


        </div>

    );

}


export default ReviewCard;