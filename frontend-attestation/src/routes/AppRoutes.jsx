// // import { Routes, Route } from "react-router-dom";
// //
// // // 🔓 PUBLIC
// // import Login from "../pages/Login";
// //
// // // 🔐 PAGES PROTÉGÉES
// // import Dashboard from "../pages/Dashboard";
// // import Attestations from "../pages/Attestations";
// // import HistoriqueAttestations from "../pages/HistoriqueAttestations";
// // import ChatPage from "../pages/ChatPage";
// //
// // // 📚 BIBLIOTHÈQUE
// // import Rapports from "../pages/Rapports";
// // import Documents from "../pages/Documents";
// //
// // // 🔐 PROTECTION
// // import ProtectedRoute from "./ProtectedRoute";
// //
// // export default function AppRoutes() {
// //     return (
// //         <Routes>
// //             {/* =========================
// //                🔓 PUBLIC
// //             ========================= */}
// //             <Route path="/" element={<Login />} />
// //
// //             {/* =========================
// //                🔐 ESPACE ÉTUDIANT
// //             ========================= */}
// //             <Route
// //                 path="/dashboard"
// //                 element={
// //                     <ProtectedRoute>
// //                         <Dashboard />
// //                     </ProtectedRoute>
// //                 }
// //             />
// //
// //             <Route
// //                 path="/attestations"
// //                 element={
// //                     <ProtectedRoute>
// //                         <Attestations />
// //                     </ProtectedRoute>
// //                 }
// //             />
// //
// //             <Route
// //                 path="/historique"
// //                 element={
// //                     <ProtectedRoute>
// //                         <HistoriqueAttestations />
// //                     </ProtectedRoute>
// //                 }
// //             />
// //
// //             <Route
// //                 path="/chat"
// //                 element={
// //                     <ProtectedRoute>
// //                         <ChatPage />
// //                     </ProtectedRoute>
// //                 }
// //             />
// //
// //             {/* =========================
// //                📚 BIBLIOTHÈQUE DES RAPPORTS
// //             ========================= */}
// //             <Route
// //                 path="/rapports"
// //                 element={
// //                     <ProtectedRoute>
// //                         <Rapports />
// //                     </ProtectedRoute>
// //                 }
// //             />
// //
// //             {/* 📎 DOCUMENTS D’UN RAPPORT */}
// //             <Route
// //                 path="/rapports/:rapportId/documents"
// //                 element={
// //                     <ProtectedRoute>
// //                         <Documents />
// //                     </ProtectedRoute>
// //                 }
// //             />
// //
// //             {/* 📎 PAGE DOCUMENTS (ACCÈS DIRECT) */}
// //             <Route
// //                 path="/documents"
// //                 element={
// //                     <ProtectedRoute>
// //                         <Documents />
// //                     </ProtectedRoute>
// //                 }
// //             />
// //         </Routes>
// //     );
// // }
// // import { Routes, Route, Navigate } from "react-router-dom";
// // import Login from "../pages/Login";
// // import Dashboard from "../pages/Dashboard";
// // import ProtectedRoute from "./ProtectedRoute";
// //
// // export default function AppRoutes() {
// //     return (
// //         <Routes>
// //             {/* 🔁 Redirection par défaut */}
// //             <Route path="/" element={<Navigate to="/login" replace />} />
// //
// //             <Route path="/login" element={<Login />} />
// //
// //             <Route
// //                 path="/dashboard"
// //                 element={
// //                     <ProtectedRoute>
// //                         <Dashboard />
// //                     </ProtectedRoute>
// //                 }
// //             />
// //
// //             {/* ❌ route inconnue */}
// //             <Route path="*" element={<Navigate to="/login" />} />
// //         </Routes>
// //     );
// // }
// import { Routes, Route, Navigate } from "react-router-dom";
// import Login from "../pages/Login";
// import Dashboard from "../pages/Dashboard";
// import ProtectedRoute from "./ProtectedRoute";
//
// export default function AppRoutes() {
//     return (
//         <Routes>
//             {/* REDIRECTION PAR DÉFAUT */}
//             <Route path="/" element={<Navigate to="/login" />} />
//
//             {/* LOGIN */}
//             <Route path="/login" element={<Login />} />
//
//             {/* DASHBOARD PROTÉGÉ */}
//             <Route
//                 path="/dashboard"
//                 element={
//                     <ProtectedRoute>
//                         <Dashboard />
//                     </ProtectedRoute>
//                 }
//             />
//         </Routes>
//     );
// }
//
import { Routes, Route } from "react-router-dom";

// 🔓 Public
import Login from "../pages/Login";

// 🔐 Protégées
import Dashboard from "../pages/Dashboard";
import HistoriqueAttestations from "../pages/HistoriqueAttestations";
import Rapports from "../pages/Rapports";
import Documents from "../pages/Documents";
import ChatPage from "../pages/ChatPage";
import Attestations from "../pages/Attestations";


import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
    return (
        <Routes>
            {/* 🔓 PUBLIC */}
            <Route path="/login" element={<Login />} />
            <Route path="/attestations" element={
                <ProtectedRoute><Attestations /></ProtectedRoute>
            }/>

            <Route path="/historique" element={
                <ProtectedRoute><HistoriqueAttestations /></ProtectedRoute>
            }/>

            {/* 🔐 PROTÉGÉES */}
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/historique"
                element={
                    <ProtectedRoute>
                        <HistoriqueAttestations />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/rapports"
                element={
                    <ProtectedRoute>
                        <Rapports />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/documents"
                element={
                    <ProtectedRoute>
                        <Documents />
                    </ProtectedRoute>
                }
            />



            <Route
                path="/chat"
                element={
                    <ProtectedRoute>
                        <ChatPage />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
}
