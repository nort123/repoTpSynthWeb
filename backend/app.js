import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import process from "process";

// Importer les modèles
//import User from "./models/user.js";
// import Equipment from "./models/equipement.js";
// import Reservation from "./models/reservation.js";
// import Message from "./models/message.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Servir les fichiers statiques du frontend builté (Vite)
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(__dirname, "../dist")));

//ICI FAUDRA DEFINIR LES ROUTES
//app.use("/api/jeux", jeuxRoutes); exemple

// Pour les routes SPA React - redirige vers index.html
app.get("*", (req, res) => {
  const filePath = path.join(__dirname, "../dist", "index.html");
  res.sendFile(filePath, (err) => {
    if (err) {
      res.status(404).send("Page non trouvée");
    }
  });
});

app.use((req, res, next) => {
  const erreur = new Error("Route Introuvable");
  erreur.code = 404;
  next(erreur);
});
//AFFICHAGE ERREURS EN CAS
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }
  res.status(error.code || 500);
  res.json({ message: error.message || "erreur inconnue" });
});

const uri =
  "mongodb+srv://Vercel-Admin-bddPrismaRenting:aaelVcp8jalHx3aw@bddprismarenting.bslyul0.mongodb.net/?retryWrites=true&w=majority";

const clientOptions = {
  serverApi: { version: "1", strict: true, deprecationErrors: true },
};

async function connectDB() {
  try {
    await mongoose.connect(uri, clientOptions);
    console.log("Connecté à MongoDB avec succès!");

    // Vérifier la connexion
    await mongoose.connection.db.admin().command({ ping: 1 });
    console.log("Base de données opérationnelle!");
  } catch (error) {
    console.error("Erreur de connexion MongoDB:", error);
    process.exit(1);
  }
}

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);

export default app;
