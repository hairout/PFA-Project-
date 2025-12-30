import api from "./api";

export const getHistoriqueAttestations = (matricule) => {
    return api.get(`/attestations/historique/${matricule}`);
};
