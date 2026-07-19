import axiosInstance from "../api/axiosConfig";

const signup = async (userData) => {
    const response = await axiosInstance.post("/api/auth/signup", userData);
    return response.data;
};

const login = async (loginData) => {

    const response = await axiosInstance.post("/api/auth/login", loginData);

    if (response.data.token) {
        localStorage.setItem("token", response.data.token);
    }

    localStorage.setItem("userId", response.data.userId);

    return response.data;
};

const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
};

const authService = {
    signup,
    login,
    logout,
};

export default authService;