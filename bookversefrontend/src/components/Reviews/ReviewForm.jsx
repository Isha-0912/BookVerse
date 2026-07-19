import React, { useState } from "react";
import reviewService from "../../services/reviewService";
import "./ReviewForm.css";


function ReviewForm({ bookId, refresh }) {


    const [rating, setRating] = useState(0);

    const [comment, setComment] = useState("");



    const submitReview = async () => {


        if(rating === 0){

            alert("Please select a rating");

            return;

        }


        if(comment.trim()===""){

            alert("Please write a review");

            return;

        }



        try{


            const userId =
                Number(localStorage.getItem("userId"));



            await reviewService.addReview({

                userId,

                bookId,

                rating,

                comment

            });



            setRating(0);

            setComment("");

            await refresh();



        }
        catch(error){

            console.error(error);

        }


    };



    return (

        <div className="review-form">


            <h3>
                Write a Review
            </h3>



            <div className="star-input">


                {
                    [1,2,3,4,5].map((star)=>(


                        <span

                            key={star}

                            onClick={()=>setRating(star)}

                            className={
                                star <= rating
                                ?
                                "active-star"
                                :
                                ""
                            }

                        >

                            ★

                        </span>


                    ))
                }


            </div>



            <textarea

                value={comment}

                onChange={(e)=>
                    setComment(e.target.value)
                }

                placeholder="Share your thoughts about this book..."

            />



            <button onClick={submitReview}>

                Submit Review

            </button>



        </div>

    );

}


export default ReviewForm;