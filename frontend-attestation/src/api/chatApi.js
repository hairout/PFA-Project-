import axios from "axios";

const CHAT_API_URL = "http://127.0.0.1:8000";

export const sendChatMessage = (message, token, matricule) => {
    return axios.post(
        `${CHAT_API_URL}/chat`,
        {
            message,
            token,
            matricule,
        },
        {
            responseType: "blob", // 🔴 IMPORTANT POUR PDF
        }
    );
};
