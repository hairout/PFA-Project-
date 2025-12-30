// import { useEffect, useState } from "react";
// import {
//     Container,
//     Card,
//     CardContent,
//     Typography,
//     Grid,
//     Button,
//     Divider,
// } from "@mui/material";
// import { Link } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import { getHistoriqueAttestations } from "../api/attestation.api";
// import { getMatricule } from "../auth/authService";
//
// export default function Dashboard() {
//     const [historique, setHistorique] = useState([]);
//     const [loading, setLoading] = useState(true);
//
//     useEffect(() => {
//         const matricule = getMatricule();
//         if (!matricule) return;
//
//         getHistoriqueAttestations(matricule)
//             .then(res => setHistorique(res.data || []))
//             .catch(console.error)
//             .finally(() => setLoading(false));
//     }, []);
//
//     return (
//         <>
//             <Navbar />
//
//             <Container sx={{ mt: 5 }}>
//                 <Typography variant="h4" gutterBottom>
//                     📊 Dashboard Étudiant
//                 </Typography>
//
//                 {loading ? (
//                     <Typography>Chargement...</Typography>
//                 ) : (
//                     <Card>
//                         <CardContent>
//                             <Typography>
//                                 📄 Nombre d’attestations : {historique.length}
//                             </Typography>
//
//                             <Button
//                                 component={Link}
//                                 to="/historique"
//                                 sx={{ mt: 2 }}
//                                 variant="contained"
//                             >
//                                 Voir l’historique
//                             </Button>
//                         </CardContent>
//                     </Card>
//                 )}
//             </Container>
//         </>
//     );
// }
// import { useEffect, useState } from "react";
// import { Container, Card, CardContent, Typography } from "@mui/material";
// import Navbar from "../components/Navbar";
// import { getMyProfile } from "../api/student.api";
//
// export default function Dashboard() {
//
//     const [user, setUser] = useState(null);
//     const [error, setError] = useState("");
//
//     useEffect(() => {
//         const loadProfile = async () => {
//             try {
//                 const res = await getMyProfile();
//                 setUser(res.data);
//             } catch (e) {
//                 console.error(e);
//                 setError("Impossible de charger le profil");
//             }
//         };
//
//         loadProfile();
//     }, []);
//
//     return (
//         <>
//             <Navbar />
//
//             <Container sx={{ mt: 5 }}>
//                 {error && (
//                     <Typography color="error">{error}</Typography>
//                 )}
//
//                 {user && (
//                     <Card>
//                         <CardContent>
//                             <Typography variant="h5">
//                                 👋 Bienvenue {user.fullName}
//                             </Typography>
//
//                             <Typography>Email : {user.email}</Typography>
//                             <Typography>Matricule : {user.matricule}</Typography>
//                             <Typography>Rôle : {user.role}</Typography>
//                             <Typography>Campus : {user.campus}</Typography>
//                             <Typography>Programme : {user.program}</Typography>
//                         </CardContent>
//                     </Card>
//                 )}
//             </Container>
//         </>
//     );
// }
import { useEffect, useState } from "react";
import {
    Container,
    Card,
    CardContent,
    Typography,
    Grid,
    Divider,
} from "@mui/material";
import Navbar from "../components/Navbar";

// 🔐 PROFIL
import { getMyProfile } from "../api/student.api";

// 📘 RAPPORTS & 📎 DOCUMENTS
import { getRapportsByEtudiant } from "../api/rapports.api";
import { getDocumentsByRapport } from "../api/documents.api";

export default function Dashboard() {
    const [user, setUser] = useState(null);
    const [rapports, setRapports] = useState([]);
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                // 1️⃣ Profil étudiant
                const userRes = await getMyProfile();
                const u = userRes.data;
                setUser(u);

                // 2️⃣ Rapports
                const rapRes = await getRapportsByEtudiant(u.id);
                const rapList = rapRes.data || [];
                setRapports(rapList);

                // 3️⃣ Documents
                const docsResponses = await Promise.all(
                    rapList.map(r => getDocumentsByRapport(r.id))
                );

                const allDocs = docsResponses.flatMap(res => res.data || []);
                setDocuments(allDocs);

            } catch (e) {
                console.error(e);
                setError("Impossible de charger le dashboard");
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    if (loading) {
        return (
            <>
                <Navbar />
                <Container sx={{ mt: 5 }}>
                    <Typography>Chargement...</Typography>
                </Container>
            </>
        );
    }

    const invalides = documents.filter(d => d.statut === "INVALIDE").length;

    return (
        <>
            <Navbar />

            <Container sx={{ mt: 5 }}>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                    📊 Dashboard Étudiant
                </Typography>

                {error && (
                    <Typography color="error" sx={{ mb: 2 }}>
                        {error}
                    </Typography>
                )}

                {/* =====================
                    PROFIL ÉTUDIANT
                ===================== */}
                {user && (
                    <Card sx={{ mb: 4 }}>
                        <CardContent>
                            <Typography variant="h6">
                                👋 Bienvenue {user.fullName}
                            </Typography>

                            <Divider sx={{ my: 1 }} />

                            <Grid container spacing={2}>
                                <Grid item xs={12} md={6}>
                                    <Typography>📧 Email : {user.email}</Typography>
                                    <Typography>🎓 Matricule : {user.matricule}</Typography>
                                    <Typography>🏫 Campus : {user.campus || "—"}</Typography>
                                </Grid>

                                <Grid item xs={12} md={6}>
                                    <Typography>📘 Programme : {user.program || "—"}</Typography>
                                    <Typography>🔐 Rôle : {user.role}</Typography>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                )}

                {/* =====================
                    STATISTIQUES
                ===================== */}
                <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                        <Card>
                            <CardContent>
                                <Typography>📘 Rapports</Typography>
                                <Typography variant="h3">
                                    {rapports.length}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} md={4}>
                        <Card>
                            <CardContent>
                                <Typography>📎 Documents</Typography>
                                <Typography variant="h3">
                                    {documents.length}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} md={4}>
                        <Card>
                            <CardContent>
                                <Typography>❌ Documents invalides</Typography>
                                <Typography variant="h3" color="error.main">
                                    {invalides}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Container>
        </>
    );
}
