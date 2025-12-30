// import api from "./api";
// import { getMatricule } from "../auth/authService";
//
// export const getCurrentEtudiant = () => {
//     const matricule = getMatricule();
//     if (!matricule) throw new Error("Matricule manquant");
//
//     return api.get(`/etudiants/matricule/${matricule}`);
// };
import api from "./api";
import { getMatricule } from "../auth/authService";

export const getCurrentEtudiant = () => {
    const matricule = getMatricule();
    return api.get(`/etudiants/matricule/${matricule}`);
};
