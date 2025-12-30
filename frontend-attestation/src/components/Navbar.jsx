// // import { AppBar, Toolbar, Typography, Button } from "@mui/material";
// // import { Link } from "react-router-dom";
// //
// // export default function Navbar() {
// //     return (
// //         <AppBar position="static">
// //             <Toolbar>
// //                 <Typography sx={{ flexGrow: 1 }} variant="h6">
// //                     🎓 EMSI Student
// //                 </Typography>
// //
// //                 <Button color="inherit" component={Link} to="/dashboard">
// //                     Dashboard
// //                 </Button>
// //
// //                 {/*<Button color="inherit" component={Link} to="/attestations">
// //                 Attestations
// //                 </Button> */}
// //
// //                 {/* 📚 RAPPORTS */}
// //                 <Button color="inherit" component={Link} to="/rapports">
// //                     Rapports
// //                 </Button>
// //
// //                 {/* 📎 DOCUMENTS COMPLÉMENTAIRES */}
// //                 <Button color="inherit" component={Link} to="/documents">
// //                     Documents
// //                 </Button>
// //
// //                 <Button color="inherit" component={Link} to="/historique">
// //                     Historique
// //                 </Button>
// //
// //                 <Button color="inherit" component={Link} to="/chat">
// //                     Chat
// //                 </Button>
// //             </Toolbar>
// //         </AppBar>
// //     );
// // }
// import { AppBar, Toolbar, Typography, Button } from "@mui/material";
// import { Link } from "react-router-dom";
//
// export default function Navbar() {
//     return (
//         <AppBar
//             position="static"
//             sx={{
//                 backgroundColor: "#2e7d32" // ✅ Vert
//             }}
//         >
//             <Toolbar>
//                 <Typography sx={{ flexGrow: 1 }} variant="h6">
//                     🎓 EMSI Student
//                 </Typography>
//
//                 <Button color="inherit" component={Link} to="/dashboard">
//                     Dashboard
//                 </Button>
//
//                 <Button color="inherit" component={Link} to="/rapports">
//                     Rapports
//                 </Button>
//
//                 <Button color="inherit" component={Link} to="/documents">
//                     Documents
//                 </Button>
//
//                 <Button color="inherit" component={Link} to="/historique">
//                     Historique
//                 </Button>
//
//                 <Button color="inherit" component={Link} to="/chat">
//                     Chat
//                 </Button>
//             </Toolbar>
//         </AppBar>
//     );
// }
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <AppBar position="static" sx={{ backgroundColor: "#2e7d32" }}>
            <Toolbar>
                <Typography sx={{ flexGrow: 1 }} variant="h6">
                    🎓 EMSI Student
                </Typography>

                <Button color="inherit" component={Link} to="/dashboard">
                    Dashboard
                </Button>

                {/*<Button color="inherit" component={Link} to="/attestations">*/}
                {/*Attestations*/}
                {/*</Button>*/}


                <Button color="inherit" component={Link} to="/rapports">
                    Rapports
                </Button>

                <Button color="inherit" component={Link} to="/documents">
                    Documents
                </Button>

                {/*<Button color="inherit" component={Link} to="/historique">*/}
                {/*    Historique*/}
                {/*</Button>*/}

                <Button color="inherit" component={Link} to="/chat">
                    Chat
                </Button>
            </Toolbar>
        </AppBar>
    );
}
