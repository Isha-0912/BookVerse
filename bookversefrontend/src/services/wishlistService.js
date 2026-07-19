import axiosInstance from "../api/axiosConfig";

const addToWishlist = async (wishlistData) => {

    const response = await axiosInstance.post(
        "/api/wishlist",
        wishlistData
    );

    return response.data;

};

const getWishlist = async (userId) => {

    const response = await axiosInstance.get(
        `/api/wishlist/${userId}`
    );

    return response.data;

};

const updateStatus = async (statusData) => {

    const response = await axiosInstance.put(
        "/api/wishlist/status",
        statusData
    );

    return response.data;

};

const removeFromWishlist = async (id) => {

    await axiosInstance.delete(
        `/api/wishlist/${id}`
    );

};

const wishlistService = {

    addToWishlist,
    getWishlist,
    updateStatus,
    removeFromWishlist

};

export default wishlistService;