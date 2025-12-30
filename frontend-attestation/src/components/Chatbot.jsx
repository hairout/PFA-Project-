import { useState } from "react";
import {
    Box,
    Paper,
    TextField,
    Button,
    Typography,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { sendChatMessage } from "../api/chatApi";

export default function Chatbot() {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const etudiant = JSON.parse(localStorage.getItem("etudiant"));

    const handleSend = async () => {
        if (!message.trim()) return;

        setLoading(true);

        try {
            const res = await sendChatMessage(
                message,
                "JWT_TEST", // ou vrai JWT plus tard
                etudiant.matricule
            );

            // 📄 Télécharger le PDF
            const blob = new Blob([res.data], {
                type: "application/pdf",
            });

            const url = window.URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = "attestation_scolarite.pdf";
            a.click();

            window.URL.revokeObjectURL(url);
            setMessage("");
        } catch (error) {
            alert("❌ Impossible de générer l'attestation");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" gutterBottom>
                🤖 Chat Administratif
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 2 }}>
                Posez votre demande
            </Typography>

            <Box display="flex" gap={2}>
                <TextField
                    fullWidth
                    placeholder="Écrivez votre message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />

                <Button
                    variant="contained"
                    onClick={handleSend}
                    disabled={loading}
                    endIcon={<SendIcon />}
                    sx={{
                        backgroundColor: "#2e7d32",
                        "&:hover": {
                            backgroundColor: "#1b5e20",
                        },
                    }}
                >
                    Envoyer
                </Button>
            </Box>
        </Paper>
    );
}
