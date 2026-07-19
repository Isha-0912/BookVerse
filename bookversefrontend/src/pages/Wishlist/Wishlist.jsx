import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import BookCard from "../../components/BookCard/BookCard";
import Footer from "../../components/Footer/Footer";
import "./Wishlist.css";

function Wishlist() {

    const books=[

        {

            id:1,

            title:"Atomic Habits",

            author:"James Clear",

            image:"https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",

            rating:4.8

        }

    ];

    return(

        <>

            <Navbar/>

            <div className="wishlist">

                <h1>My Wishlist</h1>

                <div className="book-grid">

                    {

                        books.map(book=>(

                            <BookCard
                                key={book.id}
                                book={book}
                            />

                        ))

                    }

                </div>

            </div>

            <Footer/>

        </>

    );

}

export default Wishlist;