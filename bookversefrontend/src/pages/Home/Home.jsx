import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import SearchBar from "../../components/SearchBar/SearchBar";
import BookCard from "../../components/BookCard/BookCard";
import Footer from "../../components/Footer/Footer";
import bookService from "../../services/bookService";
import "./Home.css";

function Home() {

    const [searchTerm, setSearchTerm] = useState("");
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTrendingBooks();
    }, []);

    const loadTrendingBooks = async () => {

        try {

            const data = await bookService.getTrendingBooks();

            setBooks(data.items || []);

        } catch (error) {

            console.error(error);
            alert("Unable to load books.");

        } finally {

            setLoading(false);

        }

    };

    const handleSearch = async () => {

        if (searchTerm.trim() === "") {

            loadTrendingBooks();
            return;

        }

        try {

            setLoading(true);

            const data = await bookService.searchBooks(searchTerm);

            setBooks(data.items || []);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    return (

        <>

            <Navbar />

            <div className="home">

                <SearchBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    handleSearch={handleSearch}
                />

                <h2>🔥 Trending Books</h2>

                {loading ? (

                    <h3>Loading books...</h3>

                ) : (

                    <div className="book-grid">

                        {books.map(book => (

                            <BookCard
                                key={book.id}
                                book={book}
                            />

                        ))}

                    </div>

                )}

            </div>

            <Footer />

        </>

    );

}

export default Home;