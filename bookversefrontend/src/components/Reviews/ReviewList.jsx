import React from "react";
import ReviewCard from "../ReviewCard/ReviewCard";


function ReviewList({reviews}) {


    return (

        <div>

            {
                reviews.length === 0 ?

                <p>No reviews yet.</p>

                :

                reviews.map((review)=>(
                    <ReviewCard
                        key={review.id}
                        review={review}
                    />
                ))

            }

        </div>

    );

}


export default ReviewList;