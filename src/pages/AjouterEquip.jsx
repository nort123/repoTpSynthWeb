export default function AjouterEquip() {

    function addEquipHandler(event) {
        event.preventDefault();

        // Creation de l'equipement ...


        /*
        Retourner a l'accueil apres
        nav("/");
        */
    }

    return (
        <>
            <h1>Page Ajouter Équipement</h1>


            <form onSubmit={addEquipHandler}>
                <div className="control">
                    <label htmlFor="nomEquipement">Nom de l'équipement</label>
                    <input type="text" id="nomEquip" name="equipement" required />
                </div>

                <div className="control">
                    <label htmlFor="prixJournalier">Prix Journalier</label>
                    <input type="number" id="tauxJournalier" name="prix" required />
                </div>

                <div className = "buttons">
                    <button type = "submit">Création Equipement</button>
                    <button type = "reset">Rénitialiser</button>

                </div>

            </form>

        </>




    )
}