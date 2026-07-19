import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Rating from "../../components/Rating/Rating";
import Footer from "../../components/Footer/Footer";

import ReviewForm from "../../components/Reviews/ReviewForm";
import ReviewList from "../../components/Reviews/ReviewList";

import bookService from "../../services/bookService";
import wishlistService from "../../services/wishlistService";
import reviewService from "../../services/reviewService";

import "./BookDetails.css";


function BookDetails() {


    const { id } = useParams();


    const [book, setBook] = useState(null);

    const [loading, setLoading] = useState(true);

    const [reviews, setReviews] = useState([]);

    const [averageRating, setAverageRating] = useState(0);



    const loadReviews = async () => {

        try {

            const data =
                await reviewService.getReviewsByBook(id);

            setReviews(data);


            const avg =
                await reviewService.getAverageRating(id);


            setAverageRating(
                Number(avg.toFixed(1))
            );


        } catch (error) {

            console.error("Review loading error:", error);

        }

    };



    useEffect(() => {

        loadBook();

    }, [id]);



    const loadBook = async () => {

        try {

            const data =
                await bookService.getBookDetails(id);

            setBook(data);


        } catch (error) {

            console.error(error);


        } finally {

            setLoading(false);

            loadReviews();

        }

    };




    const updateReadingStatus = async (status) => {

        try {

            const userId =
                Number(localStorage.getItem("userId"));


            await wishlistService.updateStatus({

                userId,

                bookId: id,

                status

            });


            alert("Book moved to " + status);


        } catch (error) {


            try {


                const userId =
                    Number(localStorage.getItem("userId"));


                await wishlistService.addToWishlist({

                    userId,

                    bookId: id,

                    status

                });


                alert("Book added successfully.");


            } catch (err) {

                console.error(err);

                alert("Failed to update library.");

            }

        }

    };




    if (loading) {

        return (
            <h2 style={{ textAlign: "center" }}>
                Loading...
            </h2>
        );

    }



    if (!book) {

        return (
            <h2 style={{ textAlign: "center" }}>
                Book not found.
            </h2>
        );

    }



    const info = book.volumeInfo;



    return (

        <>

            <Navbar />


            <div className="book-details">


                <div className="book-info">


                    <img

                        src={
                            info.imageLinks?.thumbnail ||
                            "https://via.placeholder.com/200x300?text=No+Image"
                        }

                        alt={info.title}

                    />



                    <div className="book-content">


                        <h1>
                            {info.title}
                        </h1>



                        <h3>

                            {
                                info.authors?.join(", ") ||
                                "Unknown Author"
                            }

                        </h3>



                        {/* User Rating */}

                        <Rating
                            rating={averageRating}
                        />


                        <p>
                            {reviews.length} reviews
                        </p>




                        <p>

                            <strong>
                                Publisher:
                            </strong>{" "}

                            {
                                info.publisher ||
                                "Not Available"
                            }

                        </p>




                        <p>

                            <strong>
                                Published:
                            </strong>{" "}

                            {
                                info.publishedDate ||
                                "Not Available"
                            }

                        </p>




                        <p>

                            <strong>
                                Language:
                            </strong>{" "}

                            {
                                info.language?.toUpperCase()
                            }

                        </p>




                        <p>

                            <strong>
                                Categories:
                            </strong>{" "}

                            {
                                info.categories?.join(", ") ||
                                "Not Available"
                            }

                        </p>




                        <div

                            className="book-description"

                            dangerouslySetInnerHTML={{

                                __html:

                                    info.description ||

                                    "No description available."

                            }}

                        />




                        <div

                            style={{

                                display:"flex",

                                gap:"10px",

                                flexWrap:"wrap",

                                marginTop:"20px"

                            }}

                        >



                            <button

                                onClick={() =>
                                    updateReadingStatus("WISHLIST")
                                }

                            >

                                ❤️ Wishlist

                            </button>




                            <button

                                onClick={() =>
                                    updateReadingStatus("READING")
                                }

                            >

                                📖 Reading

                            </button>




                            <button

                                onClick={() =>
                                    updateReadingStatus("FINISHED")
                                }

                            >

                                ✅ Finished

                            </button>



                        </div>


                    </div>


                </div>





                <div className="reviews">


                    <h2>
                        User Reviews
                    </h2>



                    <ReviewForm

                        bookId={id}

                        refresh={loadReviews}

                    />



                    <ReviewList

                        reviews={reviews}

                    />


                </div>



            </div>



            <Footer />


        </>

    );

}


export default BookDetails;