import axiosInstance from "../api/axiosConfig";

const getTrendingBooks = async () => {
    const response = await axiosInstance.get("/api/books/trending");
    return response.data;
};

const searchBooks = async (query) => {
    const response = await axiosInstance.get(
        `/api/books/search?query=${query}`
    );
    return response.data;
};

const getBookDetails = async (bookId) => {
    const response = await axiosInstance.get(
        `/api/books/${bookId}`
    );
    return response.data;
};

const bookService = {
    getTrendingBooks,
    searchBooks,
    getBookDetails,
};

export default bookService;