import api from "./api";

export const getMyProfile = () => {
    return api.get("/users/me");
};
