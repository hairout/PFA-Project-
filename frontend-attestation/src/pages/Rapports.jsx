import {  useState } from "react";
import {
    Container,
    Typography,
    Card,
    CardContent,
    Grid,
    Button,
    TextField,
    MenuItem,
    Alert,
} from "@mui/material";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

import {
    getRapportsByEtudiant,
    searchRapportsByTitre,
    searchRapportsBySujet,
    searchRapportsByRealisateur,
    uploadRapport,
} from "../api/rapports.api";

/* ENUM BACKEND */
const TYPES_PROJET = ["ACADEMIQUE", "PROFESSIONNEL"];

/* COULEURS */
const GREEN = "#2e7d32";
const GREEN_HOVER = "#1b5e20";

export default function Rapports() {

    /* =========================
       ÉTUDIANT (SAISIE MANUELLE)
    ========================= */
    const [etudiantId, setEtudiantId] = useState("");
    const [matricule, setMatricule] = useState("");

    const [rapports, setRapports] = useState([]);
    const [error, setError] = useState("");

    /* =========================
       RECHERCHE
    ========================= */
    const [titre, setTitre] = useState("");
    const [sujet, setSujet] = useState("");
    const [realisateur, setRealisateur] = useState("");

    /* =========================
       UPLOAD
    ========================= */
    const [uploadData, setUploadData] = useState({
        titre: "",
        sujet: "",
        anneeDepot: new Date().getFullYear(),
        typeProjet: "ACADEMIQUE",
        realisateurs: "",
        fichier: null,
    });

    /* =========================
       CHARGEMENT RAPPORTS
    ========================= */
    const chargerRapports = async () => {
        if (!etudiantId) {
            setError("Veuillez saisir l'ID étudiant");
            return;
        }

        try {
            const res = await getRapportsByEtudiant(etudiantId);
            setRapports(res.data || []);
            setError("");
        } catch {
            setRapports([]);
            setError("Impossible de charger les rapports");
        }
    };

    /* =========================
       RECHERCHE
    ========================= */
    const handleSearch = async (type) => {
        try {
            let res = { data: [] };

            if (type === "titre" && titre.trim()) {
                res = await searchRapportsByTitre(titre.trim());
            }

            if (type === "sujet" && sujet.trim()) {
                res = await searchRapportsBySujet(sujet.trim());
            }

            if (type === "realisateur" && realisateur.trim()) {
                res = await searchRapportsByRealisateur(realisateur.trim());
            }

            setRapports(res.data || []);
            setError("");
        } catch {
            setRapports([]);
            setError("Aucun résultat trouvé");
        }
    };

    /* =========================
       UPLOAD RAPPORT
    ========================= */
    const handleUpload = async () => {
        if (!etudiantId || !matricule) {
            alert("Veuillez saisir l'ID et le matricule de l'étudiant");
            return;
        }

        if (!uploadData.fichier) {
            alert("Veuillez sélectionner un fichier PDF");
            return;
        }

        try {
            await uploadRapport({
                matricule,
                etudiantId,
                ...uploadData,
            });

            alert("✅ Rapport déposé avec succès");

            chargerRapports();

            setUploadData({
                ...uploadData,
                titre: "",
                sujet: "",
                realisateurs: "",
                fichier: null,
            });
        } catch {
            alert("❌ Erreur lors du dépôt du rapport");
        }
    };

    return (
        <>
            <Navbar />

            <Container sx={{ mt: 5, mb: 6 }}>
                <Typography
                    variant="h4"
                    fontWeight="bold"
                    gutterBottom
                    sx={{ color: GREEN }}
                >
                    📚 Bibliothèque des rapports
                </Typography>

                {/* =========================
                    ÉTUDIANT
                ========================= */}
                <Card sx={{ mb: 4 }}>
                    <CardContent>
                        <Typography fontWeight="bold">
                            👤 Informations étudiant
                        </Typography>

                        <Grid container spacing={2} sx={{ mt: 2 }}>
                            <Grid item xs={12} md={4}>
                                <TextField
                                    label="ID Étudiant"
                                    type="number"
                                    fullWidth
                                    value={etudiantId}
                                    onChange={e => setEtudiantId(e.target.value)}
                                />
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <TextField
                                    label="Matricule"
                                    fullWidth
                                    value={matricule}
                                    onChange={e => setMatricule(e.target.value)}
                                />
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    sx={{
                                        backgroundColor: GREEN,
                                        "&:hover": { backgroundColor: GREEN_HOVER },
                                    }}
                                    onClick={chargerRapports}
                                >
                                    Charger mes rapports
                                </Button>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                {error && <Alert severity="warning">{error}</Alert>}

                {/* =========================
                    🔍 RECHERCHE
                ========================= */}
                <Card sx={{ mb: 4 }}>
                    <CardContent>
                        <Typography fontWeight="bold">🔍 Recherche</Typography>

                        <Grid container spacing={2} sx={{ mt: 2 }}>
                            <Grid item xs={12} md={3}>
                                <TextField
                                    label="Titre"
                                    fullWidth
                                    value={titre}
                                    onChange={e => setTitre(e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12} md={1}>
                                <Button onClick={() => handleSearch("titre")}>OK</Button>
                            </Grid>

                            <Grid item xs={12} md={3}>
                                <TextField
                                    label="Sujet"
                                    fullWidth
                                    value={sujet}
                                    onChange={e => setSujet(e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12} md={1}>
                                <Button onClick={() => handleSearch("sujet")}>OK</Button>
                            </Grid>

                            <Grid item xs={12} md={3}>
                                <TextField
                                    label="Réalisateur"
                                    fullWidth
                                    value={realisateur}
                                    onChange={e => setRealisateur(e.target.value)}
                                />
                            </Grid>
                            <Grid item xs={12} md={1}>
                                <Button onClick={() => handleSearch("realisateur")}>OK</Button>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                {/* =========================
                    ⬆️ UPLOAD RAPPORT
                ========================= */}
                <Card sx={{ mb: 4 }}>
                    <CardContent>
                        <Typography fontWeight="bold">⬆️ Déposer un rapport</Typography>

                        <Grid container spacing={2} sx={{ mt: 2 }}>
                            <Grid item xs={12} md={4}>
                                <TextField
                                    label="Titre"
                                    fullWidth
                                    value={uploadData.titre}
                                    onChange={e =>
                                        setUploadData({ ...uploadData, titre: e.target.value })
                                    }
                                />
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <TextField
                                    label="Sujet"
                                    fullWidth
                                    value={uploadData.sujet}
                                    onChange={e =>
                                        setUploadData({ ...uploadData, sujet: e.target.value })
                                    }
                                />
                            </Grid>

                            <Grid item xs={12} md={2}>
                                <TextField
                                    label="Année"
                                    type="number"
                                    fullWidth
                                    value={uploadData.anneeDepot}
                                    onChange={e =>
                                        setUploadData({ ...uploadData, anneeDepot: e.target.value })
                                    }
                                />
                            </Grid>

                            <Grid item xs={12} md={2}>
                                <TextField
                                    select
                                    label="Type"
                                    fullWidth
                                    value={uploadData.typeProjet}
                                    onChange={e =>
                                        setUploadData({ ...uploadData, typeProjet: e.target.value })
                                    }
                                >
                                    {TYPES_PROJET.map(t => (
                                        <MenuItem key={t} value={t}>{t}</MenuItem>
                                    ))}
                                </TextField>
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <TextField
                                    label="Réalisateurs"
                                    fullWidth
                                    value={uploadData.realisateurs}
                                    onChange={e =>
                                        setUploadData({ ...uploadData, realisateurs: e.target.value })
                                    }
                                />
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <input
                                    type="file"
                                    accept="application/pdf"
                                    onChange={e =>
                                        setUploadData({ ...uploadData, fichier: e.target.files[0] })
                                    }
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    sx={{
                                        backgroundColor: GREEN,
                                        "&:hover": { backgroundColor: GREEN_HOVER },
                                    }}
                                    onClick={handleUpload}
                                >
                                    Déposer le rapport
                                </Button>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                {/* =========================
                    📄 LISTE RAPPORTS
                ========================= */}
                <Grid container spacing={3}>
                    {rapports.map(r => (
                        <Grid item xs={12} md={4} key={r.id}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6">{r.titre}</Typography>
                                    <Typography>Sujet : {r.sujet}</Typography>
                                    <Typography>Année : {r.anneeDepot}</Typography>
                                    <Typography>Type : {r.typeProjet}</Typography>

                                    <Button
                                        component={Link}
                                        to="/documents"
                                        state={{ rapportId: r.id }}
                                        fullWidth
                                        variant="contained"
                                        sx={{ mt: 2, backgroundColor: GREEN }}
                                    >
                                        📎 Documents
                                    </Button>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {rapports.length === 0 && !error && (
                    <Typography sx={{ mt: 3 }} color="text.secondary">
                        Aucun rapport trouvé
                    </Typography>
                )}
            </Container>
        </>
    );
}
