import api from "./api";
import { getMatricule } from "../auth/authService";

// 📄 Télécharger attestation PDF
export const downloadAttestationScolarite = () => {
    return api.get(
        "/attestations/scolarite/pdf/my",
        { responseType: "blob" }
    );
};



export const getHistoriqueAttestations = () => {
    return api.get("/attestations/historique/my");
};

