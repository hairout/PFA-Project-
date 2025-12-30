// // // import { useState } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import { getEtudiantByMatricule } from "../api/api";
// // //
// // // export default function Login() {
// // //     const [matricule, setMatricule] = useState("");
// // //     const [error, setError] = useState("");
// // //     const navigate = useNavigate();
// // //
// // //     const handleLogin = async () => {
// // //         try {
// // //             const etudiant = await getEtudiantByMatricule(matricule);
// // //             localStorage.setItem("etudiant", JSON.stringify(etudiant));
// // //             navigate("/dashboard");
// // //         } catch {
// // //             setError("❌ Matricule introuvable");
// // //         }
// // //     };
// // //
// // //     return (
// // //         <div style={{ maxWidth: 400, margin: "120px auto", textAlign: "center" }}>
// // //             <h2>Connexion Étudiant</h2>
// // //
// // //             <input
// // //                 placeholder="R-2024-000265"
// // //                 value={matricule}
// // //                 onChange={(e) => setMatricule(e.target.value)}
// // //                 style={{ width: "100%", padding: 12, marginBottom: 10 }}
// // //             />
// // //
// // //             <button
// // //                 onClick={handleLogin}
// // //                 style={{
// // //                     width: "100%",
// // //                     padding: 12,
// // //                     background: "#2563eb",
// // //                     color: "white",
// // //                     border: "none",
// // //                 }}
// // //             >
// // //                 Se connecter
// // //             </button>
// // //
// // //             {error && <p style={{ color: "red" }}>{error}</p>}
// // //         </div>
// // //     );
// // // }
// // import { Container, TextField, Button, Typography, Alert } from "@mui/material";
// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { getEtudiantByMatricule } from "../api/api";
// //
// // export default function Login() {
// //     const [matricule, setMatricule] = useState("");
// //     const [error, setError] = useState("");
// //     const navigate = useNavigate();
// //
// //     const handleLogin = async () => {
// //         try {
// //             const res = await getEtudiantByMatricule(matricule);
// //             localStorage.setItem("etudiant", JSON.stringify(res.data));
// //             navigate("/dashboard");
// //         } catch {
// //             setError("❌ Matricule introuvable");
// //         }
// //     };
// //
// //     return (
// //         <Container sx={{ mt: 10, maxWidth: 400 }}>
// //             <Typography variant="h4" gutterBottom>
// //                 Connexion Étudiant
// //             </Typography>
// //
// //             <TextField
// //                 fullWidth
// //                 label="Matricule"
// //                 value={matricule}
// //                 onChange={(e) => setMatricule(e.target.value)}
// //             />
// //
// //             <Button
// //                 fullWidth
// //                 sx={{ mt: 2 }}
// //                 variant="contained"
// //                 onClick={handleLogin}
// //             >
// //                 Se connecter
// //             </Button>
// //
// //             {error && <Alert sx={{ mt: 2 }} severity="error">{error}</Alert>}
// //         </Container>
// //     );
// // }
// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { login } from "../auth/authService";
// //
// // export default function Login() {
// //     const [email, setEmail] = useState("");
// //     const [password, setPassword] = useState("");
// //     const [error, setError] = useState("");
// //     const navigate = useNavigate();
// //
// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         setError("");
// //
// //         try {
// //             await login(email, password);
// //             navigate("/dashboard"); // 🔥 OBLIGATOIRE
// //         } catch (err) {
// //             setError("Email ou mot de passe incorrect");
// //         }
// //     };
// //
// //     return (
// //         <form onSubmit={handleSubmit}>
// //             <h2>Connexion Étudiant</h2>
// //
// //             {error && <p style={{ color: "red" }}>{error}</p>}
// //
// //             <input
// //                 value={email}
// //                 onChange={e => setEmail(e.target.value)}
// //                 placeholder="Email"
// //             />
// //             <input
// //                 type="password"
// //                 value={password}
// //                 onChange={e => setPassword(e.target.value)}
// //                 placeholder="Mot de passe"
// //             />
// //
// //             <button type="submit">Se connecter</button>
// //         </form>
// //     );
// // }
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { login } from "../auth/authService";
//
// export default function Login() {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [error, setError] = useState("");
//     const navigate = useNavigate();
//
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError("");
//
//         try {
//             await login(email, password);
//             navigate("/dashboard");
//         } catch (err) {
//             setError("Email ou mot de passe incorrect");
//         }
//     };
//
//     return (
//         <div style={{ padding: "40px" }}>
//             <h2>Connexion Étudiant</h2>
//
//             {error && <p style={{ color: "red" }}>{error}</p>}
//
//             <form onSubmit={handleSubmit}>
//                 <div>
//                     <input
//                         type="email"
//                         placeholder="Email"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         required
//                     />
//                 </div>
//
//                 <div>
//                     <input
//                         type="password"
//                         placeholder="Mot de passe"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                         required
//                     />
//                 </div>
//
//                 <button type="submit">Se connecter</button>
//             </form>
//         </div>
//     );
// }
import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../auth/authService";
export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault(); // 🔥 empêche refresh

        try {
            console.log("Login clické"); // ✅ DEBUG
            const data = await login(email, password);

            console.log("Réponse backend :", data);

            // 🔐 sauvegarde token
            localStorage.setItem("token", data.token);
            localStorage.setItem("etudiant", JSON.stringify(data.etudiant));

            navigate("/dashboard"); // 🚀 redirection
        } catch (err) {
            console.error(err);
            alert("Email ou mot de passe incorrect");
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(135deg, #1b5e20, #4caf50)",
            }}
        >
            <Paper elevation={8} sx={{ p: 4, width: 380, borderRadius: 3 }}>
                <Typography variant="h5" textAlign="center" gutterBottom>
                    🎓 EMSI Student
                </Typography>

                <Typography
                    variant="subtitle2"
                    textAlign="center"
                    color="text.secondary"
                    mb={2}
                >
                    Connexion Étudiant
                </Typography>

                {/* 🔥 FORMULAIRE */}
                <form onSubmit={handleSubmit}>
                    <TextField
                        label="Email"
                        fullWidth
                        margin="normal"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <TextField
                        label="Mot de passe"
                        type="password"
                        fullWidth
                        margin="normal"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <Button
                        type="submit"     // ✅ IMPORTANT
                        fullWidth
                        sx={{
                            mt: 2,
                            backgroundColor: "#2e7d32",
                            "&:hover": { backgroundColor: "#1b5e20" },
                        }}
                        variant="contained"
                    >
                        SE CONNECTER
                    </Button>
                </form>
            </Paper>
        </Box>
    );
}
