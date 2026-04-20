import axios from "axios"
import baseUrl from "../apiUrl/apiUrl"

const axiosInstance = axios.create({
    baseURL: baseUrl
});

axiosInstance.interceptors.request.use(
    async (connection) => {
        const token = sessionStorage.getItem("bearer_token");
        if (token) {
            connection.headers.Authorization = `Bearer ${token}`;
        }
        return connection;
    },
    (err) => {
        return Promise.reject(err);
    }
)

export default axiosInstance;