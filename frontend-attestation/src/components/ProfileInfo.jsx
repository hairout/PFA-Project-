export default function ProfileInfo({ etudiant }) {
    if (!etudiant) return null;

    return (
        <div>
            <p><b>Nom :</b> {etudiant.nom}</p>
            <p><b>Prénom :</b> {etudiant.prenom}</p>
            <p><b>Matricule :</b> {etudiant.matricule}</p>
            <p><b>Campus :</b> {etudiant.campus}</p>
        </div>
    );
}
