// // import {
// //     Container,
// //     Card,
// //     CardContent,
// //     Typography,
// //     Button,
// // } from "@mui/material";
// // import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
// // import Navbar from "../components/Navbar";
// // import { downloadAttestationScolarite } from "../api/api";
// //
// // export default function Attestations() {
// //     const etudiant = JSON.parse(localStorage.getItem("etudiant"));
// //
// //     const handleDownload = async () => {
// //         try {
// //             const response = await downloadAttestationScolarite(
// //                 etudiant.matricule
// //             );
// //
// //             // 🔽 Création du fichier PDF
// //             const blob = new Blob([response.data], {
// //                 type: "application/pdf",
// //             });
// //
// //             const url = window.URL.createObjectURL(blob);
// //
// //             const a = document.createElement("a");
// //             a.href = url;
// //             a.download = "attestation_scolarite.pdf";
// //             document.body.appendChild(a);
// //             a.click();
// //
// //             a.remove();
// //             window.URL.revokeObjectURL(url);
// //         } catch (error) {
// //             console.error("Erreur PDF :", error);
// //             alert("Erreur téléchargement PDF");
// //         }
// //     };
// //
// //     return (
// //         <>
// //             <Navbar />
// //             <Container sx={{ mt: 4 }}>
// //                 <Typography variant="h4" gutterBottom>
// //                     📄 Mes Attestations
// //                 </Typography>
// //
// //                 <Card sx={{ maxWidth: 420 }}>
// //                     <CardContent>
// //                         <Typography variant="h6">
// //                             Attestation de Scolarité
// //                         </Typography>
// //
// //                         <Typography color="text.secondary" sx={{ mb: 2 }}>
// //                             Document officiel attestant votre inscription
// //                         </Typography>
// //
// //                         <Button
// //                             variant="contained"
// //                             startIcon={<PictureAsPdfIcon />}
// //                             onClick={handleDownload}
// //                         >
// //                             Télécharger
// //                         </Button>
// //                     </CardContent>
// //                 </Card>
// //             </Container>
// //         </>
// //     );
// // }
// import {
//     Container,
//     Typography,
//     Grid,
//     Card,
//     CardContent,
//     Button,
// } from "@mui/material";
// import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
// import Navbar from "../components/Navbar";
// import { downloadAttestationScolarite } from "../api/api";
//
// export default function Attestations() {
//     const etudiant = JSON.parse(localStorage.getItem("etudiant"));
//
//     const handleDownload = async () => {
//         try {
//             const res = await downloadAttestationScolarite(etudiant.matricule);
//
//             const blob = new Blob([res.data], { type: "application/pdf" });
//             const url = window.URL.createObjectURL(blob);
//
//             const a = document.createElement("a");
//             a.href = url;
//             a.download = "attestation_scolarite.pdf";
//             a.click();
//         } catch {
//             alert("Erreur téléchargement PDF");
//         }
//     };
//
//     return (
//         <>
//             <Navbar />
//             <Container sx={{ mt: 5 }}>
//                 <Typography variant="h4" fontWeight="bold" gutterBottom>
//                     📄 Mes attestations
//                 </Typography>
//
//                 <Grid container spacing={3}>
//                     <Grid item xs={12} md={6}>
//                         <Card elevation={4} sx={{ borderRadius: 3 }}>
//                             <CardContent>
//                                 <Typography variant="h6" gutterBottom>
//                                     Attestation de scolarité
//                                 </Typography>
//
//                                 <Typography color="text.secondary" sx={{ mb: 2 }}>
//                                     Document officiel attestant votre inscription
//                                 </Typography>
//
//                                 <Button
//                                     variant="contained"
//                                     startIcon={<PictureAsPdfIcon />}
//                                     onClick={handleDownload}
//                                 >
//                                     Télécharger PDF
//                                 </Button>
//                             </CardContent>
//                         </Card>
//                     </Grid>
//                 </Grid>
//             </Container>
//         </>
//     );
// }
import { Container, Card, CardContent, Typography, Button } from "@mui/material";
import Navbar from "../components/Navbar";
import { downloadAttestationScolarite } from "../api/attestations.api";

export default function Attestations() {

    const handleDownload = async () => {
        try {
            const res = await downloadAttestationScolarite();

            const url = window.URL.createObjectURL(
                new Blob([res.data], { type: "application/pdf" })
            );

            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "attestation_scolarite.pdf");
            document.body.appendChild(link);
            link.click();
            link.remove();

        } catch (err) {
            console.error(err);
            alert("Erreur lors du téléchargement de l'attestation");
        }
    };


    return (
        <>
            <Navbar />

            <Container sx={{ mt: 5 }}>
                <Typography variant="h4" gutterBottom>
                    📄 Attestations
                </Typography>

                <Card sx={{ maxWidth: 500 }}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom>
                            Attestation de scolarité
                        </Typography>

                        <Typography variant="body2" sx={{ mb: 2 }}>
                            Télécharger votre attestation officielle en format PDF.
                        </Typography>

                        <Button
                            variant="contained"
                            color="success"
                            onClick={handleDownload}
                            fullWidth
                        >
                            Télécharger PDF
                        </Button>
                    </CardContent>
                </Card>
            </Container>
        </>
    );
}
