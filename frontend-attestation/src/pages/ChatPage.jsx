// import { Container, Typography } from "@mui/material";
// import Navbar from "../components/Navbar";
// import Chatbot from "../components/Chatbot";
//
// export default function ChatPage() {
//     return (
//         <>
//             <Navbar />
//             <Container sx={{ mt: 5 }}>
//                 <Typography variant="h4" fontWeight="bold" gutterBottom>
//                     💬 Assistant Administratif
//                 </Typography>
//
//                 <Chatbot />
//             </Container>
//         </>
//     );
// }
import { Container, Typography, Box } from "@mui/material";
import Navbar from "../components/Navbar";
import Chatbot from "../components/Chatbot";

const GREEN = "#2e7d32";

export default function ChatPage() {
    return (
        <>
            <Navbar />

            <Container sx={{ mt: 5 }}>
                {/* TITRE EN VERT */}
                <Typography
                    variant="h4"
                    fontWeight="bold"
                    gutterBottom
                    sx={{ color: GREEN }}
                >
                    💬 Assistant Administratif
                </Typography>

                {/* CONTENEUR CHAT */}
                <Box
                    sx={{
                        mt: 3,
                        p: 2,
                        border: `1px solid ${GREEN}`,
                        borderRadius: 2,
                    }}
                >
                    <Chatbot />
                </Box>
            </Container>
        </>
    );
}
