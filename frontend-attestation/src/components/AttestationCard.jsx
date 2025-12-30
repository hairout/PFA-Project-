export default function AttestationCard({ onDownload }) {
    return (
        <div className="card">
            <h3>Attestation de scolarité</h3>
            <button onClick={onDownload}>
                📥 Télécharger le PDF
            </button>
        </div>
    );
}
