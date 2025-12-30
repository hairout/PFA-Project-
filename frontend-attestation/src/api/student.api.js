import axios from "axios";

export const getMyProfile = () => {
    const token = localStorage.getItem("token");

    return axios.get(
        "http://localhost:8081/api/users/me",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
};
