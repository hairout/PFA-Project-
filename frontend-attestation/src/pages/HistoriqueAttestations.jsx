// // // // import { useEffect, useState } from "react";
// // // // import {
// // // //     Container,
// // // //     Typography,
// // // //     Table,
// // // //     TableBody,
// // // //     TableCell,
// // // //     TableHead,
// // // //     TableRow,
// // // //     Paper,
// // // // } from "@mui/material";
// // // // import Navbar from "../components/Navbar";
// // // // import { getHistoriqueAttestations } from "../api/api";
// // // //
// // // // export default function HistoriqueAttestations() {
// // // //     const [historique, setHistorique] = useState([]);
// // // //     const etudiant = JSON.parse(localStorage.getItem("etudiant"));
// // // //
// // // //     useEffect(() => {
// // // //         if (!etudiant) return;
// // // //
// // // //         getHistoriqueAttestations(etudiant.matricule)
// // // //             .then((res) => setHistorique(res.data))
// // // //             .catch((err) => console.error(err));
// // // //     }, []);
// // // //
// // // //     return (
// // // //         <>
// // // //             <Navbar />
// // // //             <Container sx={{ mt: 4 }}>
// // // //                 <Typography variant="h4" gutterBottom>
// // // //                     📜 Historique des attestations
// // // //                 </Typography>
// // // //
// // // //                 <Paper>
// // // //                     <Table>
// // // //                         <TableHead>
// // // //                             <TableRow>
// // // //                                 <TableCell><b>Type</b></TableCell>
// // // //                                 <TableCell><b>Date de génération</b></TableCell>
// // // //                             </TableRow>
// // // //                         </TableHead>
// // // //
// // // //                         <TableBody>
// // // //                             {historique.length === 0 ? (
// // // //                                 <TableRow>
// // // //                                     <TableCell colSpan={2} align="center">
// // // //                                         Aucun historique disponible
// // // //                                     </TableCell>
// // // //                                 </TableRow>
// // // //                             ) : (
// // // //                                 historique.map((h) => (
// // // //                                     <TableRow key={h.id}>
// // // //                                         <TableCell>{h.type}</TableCell>
// // // //                                         <TableCell>
// // // //                                             {new Date(h.dateGeneration).toLocaleString()}
// // // //                                         </TableCell>
// // // //                                     </TableRow>
// // // //                                 ))
// // // //                             )}
// // // //                         </TableBody>
// // // //                     </Table>
// // // //                 </Paper>
// // // //             </Container>
// // // //         </>
// // // //     );
// // // // }
// // // import { useEffect, useState } from "react";
// // // import {
// // //     Container,
// // //     Typography,
// // //     Paper,
// // //     Table,
// // //     TableBody,
// // //     TableCell,
// // //     TableContainer,
// // //     TableHead,
// // //     TableRow,
// // //     Chip,
// // //     Box,
// // // } from "@mui/material";
// // // import DescriptionIcon from "@mui/icons-material/Description";
// // // import Navbar from "../components/Navbar";
// // // import { getHistoriqueAttestations } from "../api/api";
// // //
// // // export default function HistoriqueAttestations() {
// // //     const [data, setData] = useState([]);
// // //     const etudiant = JSON.parse(localStorage.getItem("etudiant"));
// // //
// // //     useEffect(() => {
// // //         if (!etudiant) return;
// // //
// // //         getHistoriqueAttestations(etudiant.matricule)
// // //             .then((res) => setData(res.data))
// // //             .catch(console.error);
// // //     }, []);
// // //
// // //     return (
// // //         <>
// // //             <Navbar />
// // //             <Container maxWidth="md" sx={{ mt: 5 }}>
// // //                 <Typography variant="h4" fontWeight="bold" gutterBottom>
// // //                     📜 Historique des attestations
// // //                 </Typography>
// // //
// // //                 <Paper elevation={4} sx={{ borderRadius: 3 }}>
// // //                     <TableContainer>
// // //                         <Table>
// // //                             <TableHead>
// // //                                 <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
// // //                                     <TableCell><b>Type</b></TableCell>
// // //                                     <TableCell><b>Date</b></TableCell>
// // //                                     <TableCell align="center"><b>Document</b></TableCell>
// // //                                 </TableRow>
// // //                             </TableHead>
// // //
// // //                             <TableBody>
// // //                                 {data.length === 0 ? (
// // //                                     <TableRow>
// // //                                         <TableCell colSpan={3} align="center" sx={{ py: 4 }}>
// // //                                             Aucun historique disponible
// // //                                         </TableCell>
// // //                                     </TableRow>
// // //                                 ) : (
// // //                                     data.map((row) => (
// // //                                         <TableRow
// // //                                             key={row.id}
// // //                                             hover
// // //                                             sx={{ transition: "0.2s" }}
// // //                                         >
// // //                                             <TableCell>
// // //                                                 <Chip
// // //                                                     label={row.type}
// // //                                                     color="primary"
// // //                                                     size="small"
// // //                                                 />
// // //                                             </TableCell>
// // //
// // //                                             <TableCell>
// // //                                                 {new Date(row.dateGeneration).toLocaleString()}
// // //                                             </TableCell>
// // //
// // //                                             <TableCell align="center">
// // //                                                 <DescriptionIcon color="action" />
// // //                                             </TableCell>
// // //                                         </TableRow>
// // //                                     ))
// // //                                 )}
// // //                             </TableBody>
// // //                         </Table>
// // //                     </TableContainer>
// // //                 </Paper>
// // //             </Container>
// // //         </>
// // //     );
// // // }
// // import Navbar from "../components/Navbar";
// //
// // export default function HistoriqueAttestations() {
// //     return (
// //         <>
// //             <Navbar />
// //             <h2>📜 Historique des attestations</h2>
// //         </>
// //     );
// // }
// import { useEffect, useState } from "react";
// import { Container, Typography, List, ListItem, ListItemText } from "@mui/material";
// import Navbar from "../components/Navbar";
// import { getHistoriqueAttestations } from "../api/attestations.api";
//
// export default function HistoriqueAttestations() {
//     const [historique, setHistorique] = useState([]);
//
//     useEffect(() => {
//         getHistoriqueAttestations()
//             .then(res => setHistorique(res.data || []))
//             .catch(console.error);
//     }, []);
//
//     return (
//         <>
//             <Navbar />
//
//             <Container sx={{ mt: 5 }}>
//                 <Typography variant="h4" gutterBottom>
//                     📜 Historique des attestations
//                 </Typography>
//
//                 {historique.length === 0 ? (
//                     <Typography>Aucune attestation trouvée</Typography>
//                 ) : (
//                     <List>
//                         {historique.map((h, index) => (
//                             <ListItem key={index} divider>
//                                 <ListItemText
//                                     primary={h.type}
//                                     secondary={`Date : ${h.dateGeneration?.split("T")[0]}`}
//                                 />
//                             </ListItem>
//                         ))}
//                     </List>
//                 )}
//             </Container>
//         </>
//     );
// }
import { useEffect, useState } from "react";
import {
    Container,
    Typography,
    Card,
    CardContent,
    Divider,
} from "@mui/material";
import Navbar from "../components/Navbar";
import { getHistoriqueAttestations } from "../api/api";

export default function Historique() {
    const [attestations, setAttestations] = useState([]);
    const [loading, setLoading] = useState(true);

    // 🔧 format date + heure
    const formatDateTime = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleString("fr-FR", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    useEffect(() => {
        getHistoriqueAttestations()
            .then((res) => {
                setAttestations(res.data || []);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    return (
        <>
            <Navbar />

            <Container sx={{ mt: 5 }}>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                    📜 Historique des attestations
                </Typography>

                {loading ? (
                    <Typography>Chargement...</Typography>
                ) : attestations.length === 0 ? (
                    <Typography>Aucune attestation trouvée</Typography>
                ) : (
                    attestations.map((a, index) => (
                        <Card key={index} sx={{ mb: 2 }}>
                            <CardContent>
                                <Typography variant="h6">
                                    {a.type}
                                </Typography>

                                <Divider sx={{ my: 1 }} />

                                <Typography color="text.secondary">
                                    ⏰ {formatDateTime(a.dateGeneration)}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))
                )}
            </Container>
        </>
    );
}
