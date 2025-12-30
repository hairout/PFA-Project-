// import { Navigate } from "react-router-dom";
//
// export default function ProtectedRoute({ children }) {
//     const etudiant = localStorage.getItem("etudiant");
//
//     if (!etudiant) {
//         return <Navigate to="/" replace />;
//     }
//
//     return children;
// }
// import { Navigate } from "react-router-dom";
// import { isAuthenticated } from "../auth/authService";
//
// export default function ProtectedRoute({ children }) {
//     return isAuthenticated() ? children : <Navigate to="/login" />;
// }
import { Navigate } from "react-router-dom";
import { getToken } from "../auth/authService";

export default function ProtectedRoute({ children }) {
    return getToken() ? children : <Navigate to="/login" />;
}
