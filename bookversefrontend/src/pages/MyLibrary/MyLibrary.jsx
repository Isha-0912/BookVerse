import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import BookCard from "../../components/BookCard/BookCard";
import wishlistService from "../../services/wishlistService";
import bookService from "../../services/bookService";
import "./MyLibrary.css";

function MyLibrary() {

    const [wishlistBooks, setWishlistBooks] = useState([]);
    const [readingBooks, setReadingBooks] = useState([]);
    const [finishedBooks, setFinishedBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadLibrary();
    }, []);

    const loadLibrary = async () => {

        try {

            const userId = Number(localStorage.getItem("userId"));

            const library = await wishlistService.getWishlist(userId);

            const books = await Promise.all(

                library.map(async (item) => {

                    const data = await bookService.getBookDetails(item.bookId);

                    return {

                        id: data.id,
                        title: data.volumeInfo.title,
                        author:
                            data.volumeInfo.authors?.join(", ") ||
                            "Unknown Author",

                        image:
                            data.volumeInfo.imageLinks?.thumbnail ||
                            "https://via.placeholder.com/150x220?text=No+Image",

                        rating:
                            data.volumeInfo.averageRating || 0,

                        status: item.status

                    };

                })

            );

            setWishlistBooks(
                books.filter(book => book.status === "WISHLIST")
            );

            setReadingBooks(
                books.filter(book => book.status === "READING")
            );

            setFinishedBooks(
                books.filter(book => book.status === "FINISHED")
            );

        } catch (error) {

            console.error(error);
            alert("Unable to load books.");

        } finally {

            setLoading(false);

        }

    };

    return (

        <>

            <Navbar />

            <div className="my-library">

                <h1>📚 My Library</h1>

                {/* Wishlist */}

                <section>

                    <h2>❤️ Wishlist</h2>

                    {loading ? (

                        <p>Loading...</p>

                    ) : wishlistBooks.length === 0 ? (

                        <p>No books in Wishlist.</p>

                    ) : (

                        <div className="book-grid">

                            {wishlistBooks.map(book => (

                                <BookCard
                                    key={book.id}
                                    book={book}
                                />

                            ))}

                        </div>

                    )}

                </section>

                {/* Reading */}

                <section>

                    <h2>📖 Currently Reading</h2>

                    {loading ? (

                        <p>Loading...</p>

                    ) : readingBooks.length === 0 ? (

                        <p>No books currently being read.</p>

                    ) : (

                        <div className="book-grid">

                            {readingBooks.map(book => (

                                <BookCard
                                    key={book.id}
                                    book={book}
                                />

                            ))}

                        </div>

                    )}

                </section>

                {/* Finished */}

                <section>

                    <h2>✅ Finished Reading</h2>

                    {loading ? (

                        <p>Loading...</p>

                    ) : finishedBooks.length === 0 ? (

                        <p>No finished books.</p>

                    ) : (

                        <div className="book-grid">

                            {finishedBooks.map(book => (

                                <BookCard
                                    key={book.id}
                                    book={book}
                                />

                            ))}

                        </div>

                    )}

                </section>

            </div>

            <Footer />

        </>

    );

}

export default MyLibrary;