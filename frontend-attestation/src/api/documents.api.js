import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8083/api/documents",
});

export const getDocumentsByRapport = (rapportId) =>
    API.get(`/rapport/${rapportId}`);

export const verifierDelaiDocument = (id) =>
    API.get(`/${id}/delai`);

export const getDocumentsInvalides = () =>
    API.get(`/invalides`);

export const uploadDocument = (data) => {
    const formData = new FormData();

    Object.entries(data).forEach(([k, v]) => {
        if (v !== null && v !== undefined) {
            formData.append(k, v);
        }
    });

    return API.post(`/upload`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};
