import bibliothequeApi from "./bibliotheque.api";

/* ==============================
   GET
================================ */

// Rapports d’un étudiant
export const getRapportsByEtudiant = (etudiantId) =>
    bibliothequeApi.get(`/rapports/etudiant/${etudiantId}`);

// Recherche par titre
export const searchRapportsByTitre = (titre) =>
    bibliothequeApi.get("/rapports/search-by-titre", {
        params: { titre },
    });

// Recherche par sujet
export const searchRapportsBySujet = (sujet) =>
    bibliothequeApi.get("/rapports/search", {
        params: { sujet },
    });

// Recherche par réalisateur
export const searchRapportsByRealisateur = (realisateur) =>
    bibliothequeApi.get("/rapports/search-by-realisateur", {
        params: { realisateur },
    });

/* ==============================
   UPLOAD RAPPORT
================================ */

export const uploadRapport = ({
                                  matricule,
                                  titre,
                                  sujet,
                                  anneeDepot,
                                  typeProjet,
                                  etudiantId,
                                  realisateurs,
                                  fichier,
                              }) => {
    const formData = new FormData();

    // ⚠️ clés EXACTES attendues par le backend
    formData.append("matricule", matricule);
    formData.append("titre", titre);
    formData.append("sujet", sujet);
    formData.append("anneeDepot", anneeDepot);
    formData.append("typeProjet", typeProjet);
    formData.append("etudiantId", etudiantId);
    formData.append("realisateurs", realisateurs);
    formData.append("fichier", fichier);

    return bibliothequeApi.post("/rapports/upload", formData);
};
