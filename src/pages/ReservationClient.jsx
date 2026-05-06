import { useState } from "react";


export default function ReservationClient() {

    // faux data pour l'instant 
    const equipementsMock = [
        { id: "e1", nom: "Camera", prixJournalier: 250 },
        { id: "e2", nom: "Micro", prixJournalier: 60 },
        { id: "e3", nom: "Lumiere", prixJournalier: 35 },
        { id: "e4", nom: "Lentille", prixJournalier: 80 }
    ];

    const [nomClient, setNomClient] = useState("");
    const [selectedEquipIds, setSelectedEquipIds] = useState([]);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");


    // Gestion de la selection multiple
    const handleCheckBoxChange = (id) => {

        //si l'id est deja la on le retire
        if (selectedEquipIds.includes(id)) {
            setSelectedEquipIds(selectedEquipIds.filter(item => item !== id));
        } else {
            setSelectedEquipIds([...selectedEquipIds, id])
        }
    }

    // calcul du prix
    let total = 0;
    if (selectedEquipIds.length > 0 && startDate && endDate) {
        const start = new Date(startDate)
        const end = new Date(endDate);
        const nbJours = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

        if (nbJours > 0) {

            //calcul de chaque equipement a la fois
            const prixTotalParJour = selectedEquipIds.reduce((somme, id) => {
                const equip = equipementsMock.find(e => e.id === id);
                return somme + (equip ? equip.prixJournalier : 0);

            }, 0);
            total = nbJours * prixTotalParJour;

        }
    }





    function reservationSubmitHandler(event) {
        event.preventDefault();
    }
    return (
        <>
            <form onSubmit={reservationSubmitHandler}>
                <h2>Réservation Équipement</h2>

                <div className="control">
                    <label htmlFor="nomClient">Nom du Client</label>
                    <input
                        type="text"
                        id="nomClient"
                        value={nomClient}
                        onChange={(e) => setNomClient(e.target.value)}
                        placeholder="Votre nom complet"
                        required
                    />
                </div>

                <div className="control">
                    <label htmlFor="equipement">Choisir des équipements</label>
                    <br />
                    {equipementsMock.map((equip) => (
                        <div key={equip.id}>
                            <input
                                type="checkbox"
                                id={equip.id}
                                checked={selectedEquipIds.includes(equip.id)}
                                onChange={() => handleCheckBoxChange(equip.id)}
                            />
                            <label htmlFor={equip.id}>
                                {equip.nom} ({equip.prixJournalier}$ / jour)
                            </label>
                        </div>
                    ))}

                    <br />
                </div>

                <div className="control">
                    <label>Date Début</label>
                    <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
                </div>

                <div className="control">
                    <label>Fin</label>
                    <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} min={startDate} required />
                </div>

                <div className="control">
                    <label htmlFor="prix">Prix Total : {total}$ </label>
                </div>

                <div className="buttons">
                    <button type="submit">Ajouter</button>
                    <button type="reset">Renitialiser</button>
                </div>
            </form>

        </>



    )
}