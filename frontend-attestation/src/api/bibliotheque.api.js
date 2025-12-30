import axios from "axios";

// Microservice Bibliothèque
const bibliothequeApi = axios.create({
    baseURL: "http://localhost:8083/api",
});

// Interceptor global (très bien)
bibliothequeApi.interceptors.response.use(
    response => response,
    error => {
        console.error("Erreur API Bibliothèque:", error?.response || error);
        return Promise.reject(error);
    }
);

export default bibliothequeApi;
