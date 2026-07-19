import axiosInstance from "../api/axiosConfig";


const getReviewsByBook = async (bookId) => {

    const response = await axiosInstance.get(
        `/api/reviews/${bookId}`
    );

    return response.data;

};



const addReview = async (reviewData) => {

    const response = await axiosInstance.post(
        "/api/reviews",
        reviewData
    );

    return response.data;

};



const updateReview = async (reviewId, reviewData) => {

    const response = await axiosInstance.put(
        `/api/reviews/${reviewId}`,
        reviewData
    );

    return response.data;

};



const deleteReview = async (reviewId) => {

    const response = await axiosInstance.delete(
        `/api/reviews/${reviewId}`
    );

    return response.data;

};



const getAverageRating = async (bookId) => {

    const response = await axiosInstance.get(
        `/api/reviews/average/${bookId}`
    );

    return response.data;

};



const reviewService = {

    getReviewsByBook,

    addReview,

    updateReview,

    deleteReview,

    getAverageRating

};



export default reviewService;