import { useEffect, useState } from "react";
import {
    Container,
    Typography,
    Card,
    CardContent,
    Grid,
    Button,
    TextField,
    MenuItem,
    Chip,
    Alert,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

import {
    getDocumentsByRapport,
    uploadDocument,
    verifierDelaiDocument,
} from "../api/documents.api";

/* ENUM BACKEND */
const TYPES_DOCUMENT = ["FICHE_APPRECIATION", "CONVENTION"];

/* COULEURS */
const GREEN = "#2e7d32";
const GREEN_HOVER = "#1b5e20";

export default function Documents() {
    const location = useLocation();
    const rapportId = location.state?.rapportId;

    const [documents, setDocuments] = useState([]);
    const [error, setError] = useState("");

    const [uploadData, setUploadData] = useState({
        type: "FICHE_APPRECIATION",
        dateLimiteDepot: "",
        fichier: null,
    });

    /* =========================
       SÉCURITÉ
    ========================= */
    if (!rapportId) {
        return (
            <>
                <Navbar />
                <Container sx={{ mt: 5 }}>
                    <Alert severity="error">
                        Rapport non sélectionné. Veuillez revenir à la liste des rapports.
                    </Alert>
                </Container>
            </>
        );
    }

    /* =========================
       CHARGEMENT
    ========================= */
    useEffect(() => {
        getDocumentsByRapport(rapportId)
            .then(res => setDocuments(res.data || []))
            .catch(() => {
                setDocuments([]);
                setError("Impossible de charger les documents");
            });
    }, [rapportId]);

    /* =========================
       UPLOAD
    ========================= */
    const handleUpload = async () => {
        try {
            if (!uploadData.fichier) {
                alert("Veuillez sélectionner un fichier PDF");
                return;
            }

            await uploadDocument({
                rapportId,
                type: uploadData.type,
                dateLimiteDepot: uploadData.dateLimiteDepot || null,
                fichier: uploadData.fichier,
            });

            alert("✅ Document ajouté");

            const res = await getDocumentsByRapport(rapportId);
            setDocuments(res.data || []);

            setUploadData({
                type: "FICHE_APPRECIATION",
                dateLimiteDepot: "",
                fichier: null,
            });
        } catch {
            alert("❌ Erreur lors de l’upload");
        }
    };

    /* =========================
       STATUT DOCUMENT
    ========================= */
    const getStatut = (doc) =>
        doc.signatureValide && doc.cachetValide
            ? "VALIDE"
            : "INVALIDE";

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
                    📎 Documents du rapport #{rapportId}
                </Typography>

                {error && <Alert severity="warning">{error}</Alert>}

                {/* ⬆️ UPLOAD */}
                <Card sx={{ mb: 4 }}>
                    <CardContent>
                        <Typography fontWeight="bold">
                            ⬆️ Ajouter un document complémentaire
                        </Typography>

                        <Grid container spacing={2} sx={{ mt: 2 }}>
                            <Grid item xs={12} md={4}>
                                <TextField
                                    select
                                    label="Type de document"
                                    fullWidth
                                    value={uploadData.type}
                                    onChange={e =>
                                        setUploadData({
                                            ...uploadData,
                                            type: e.target.value,
                                        })
                                    }
                                >
                                    {TYPES_DOCUMENT.map(t => (
                                        <MenuItem key={t} value={t}>
                                            {t.replace("_", " ")}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <TextField
                                    type="date"
                                    label="Date limite"
                                    InputLabelProps={{ shrink: true }}
                                    fullWidth
                                    value={uploadData.dateLimiteDepot}
                                    onChange={e =>
                                        setUploadData({
                                            ...uploadData,
                                            dateLimiteDepot: e.target.value,
                                        })
                                    }
                                />
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <input
                                    type="file"
                                    accept="application/pdf"
                                    onChange={e =>
                                        setUploadData({
                                            ...uploadData,
                                            fichier: e.target.files[0],
                                        })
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
                                    Ajouter le document
                                </Button>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                {/* 📄 LISTE */}
                <Grid container spacing={3}>
                    {documents.map(d => (
                        <Grid item xs={12} md={4} key={d.id}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6">
                                        {d.type.replace("_", " ")}
                                    </Typography>

                                    <Typography>
                                        Déposé le : {d.dateDepot}
                                    </Typography>

                                    <Chip
                                        label={getStatut(d)}
                                        color={
                                            getStatut(d) === "INVALIDE"
                                                ? "error"
                                                : "success"
                                        }
                                        sx={{ mt: 1 }}
                                    />

                                    <Button
                                        fullWidth
                                        variant="outlined"
                                        sx={{ mt: 2 }}
                                        onClick={async () => {
                                            const res = await verifierDelaiDocument(d.id);
                                            alert(
                                                res.data
                                                    ? "⏰ Document hors délai"
                                                    : "✅ Document dans les délais"
                                            );
                                        }}
                                    >
                                        ⏱ Vérifier délai
                                    </Button>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {documents.length === 0 && (
                    <Typography sx={{ mt: 3 }} color="text.secondary">
                        Aucun document complémentaire trouvé
                    </Typography>
                )}
            </Container>
        </>
    );
}
