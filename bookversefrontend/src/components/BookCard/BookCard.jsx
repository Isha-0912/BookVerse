import React from "react";
import { Link } from "react-router-dom";
import "./BookCard.css";

function BookCard({ book }) {


    const volumeInfo = book.volumeInfo || {};


    const image =
        volumeInfo.imageLinks?.thumbnail ||
        volumeInfo.imageLinks?.smallThumbnail ||
        "https://placehold.co/200x300?text=No+Image";


    const title =
        volumeInfo.title ||
        "Unknown Title";


    const author =
        volumeInfo.authors?.join(", ") ||
        "Unknown Author";


    const rating =
        volumeInfo.averageRating ||
        0;



    return (

        <Link

            to={`/book/${book.id}`}

            className="book-card"

        >


            <img

                src={image}

                alt={title}

                onError={(e)=>{

                    e.target.src =
                    "https://placehold.co/200x300?text=No+Image";

                }}

            />



            <h3>
                {title}
            </h3>



            <p>
                {author}
            </p>



            {
                rating > 0 &&
                <span>
                    ⭐ {rating}
                </span>
            }



        </Link>

    );

}


export default BookCard;