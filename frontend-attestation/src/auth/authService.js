import axios from "axios";

const AUTH_URL = "http://localhost:8081/api/auth";

export const login = async (email, password) => {
    const res = await axios.post(`${AUTH_URL}/login`, {
        email,
        password
    });

    // 🔐 stockage minimal et clair
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("matricule", res.data.matricule);
    localStorage.setItem("role", res.data.role);

    return res.data;
};

export const logout = () => {
    localStorage.clear();
};

export const getToken = () => localStorage.getItem("token");
export const getMatricule = () => localStorage.getItem("matricule");
export const isAuthenticated = () => !!getToken();
