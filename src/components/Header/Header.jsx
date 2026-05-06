import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./Header.css";

export default function Header() {
  const auth = useContext(AuthContext);

  const logoutHandler = () => {
    auth.logout();
  };

  return (
    <header>
      <nav>
        <ul className="nav-list">
          <li className="logo-section">
            <h1>Prisma Renting</h1>
          </li>

          <li>
            <NavLink to="/">Accueil</NavLink>
          </li>


          <li>
            <NavLink to="/client/reservationClient">Faire reservation</NavLink>
          </li>
          

          <li>
            <NavLink to="/admin/ajouterEquip">Ajouter Equipement</NavLink>
          </li>

          <li>
            <NavLink to="/client/messagerieClient">Messagerie Client</NavLink>
          </li>

          <li>
            <NavLink to="/admin/messagerieAdmin">Messagerie Admin</NavLink>
          </li>

          {!auth.isLoggedIn ? (
            <li>
              <NavLink to="/">Se Connecter</NavLink>
            </li>
          ) : (
            <li>
              <button className="btnDeco" onClick={logoutHandler}>
                Déconnexion
              </button>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
