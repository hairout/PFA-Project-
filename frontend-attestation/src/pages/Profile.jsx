import { getCurrentEtudiant } from "../auth/authService";
import ProfileInfo from "../components/ProfileInfo";

export default function Profile() {
    const etudiant = getCurrentEtudiant();
    return <ProfileInfo etudiant={etudiant} />;
}
