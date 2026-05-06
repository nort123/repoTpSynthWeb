import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

export default function LoginForm() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.isLoggedIn) {
      navigate("/");
    }
  });

  function connect(event) {
    event.preventDefault();

    const fd = new FormData(event.target);
    const data = Object.fromEntries(fd.entries());

    console.log("Connexion :", data);

    auth.login();

    navigate("/client/homeClient");
  }

  return (
    <>
      <h1>Connexion</h1>

      <form onSubmit={connect}>
        <div className="control">
          <label htmlFor="nomUtil">Nom d'utilisateur</label>
          <input type="text" id="userName" name="userName" required />
        </div>

        <div className="control">
          <label htmlFor="mdp">Mot de passe</label>
          <input type="password" id="password" name="password" required />
        </div>

        <div className="control">
          <div className="btnConnect">
            <button>Se connecter</button>
          </div>
        </div>
      </form>
    </>
  );
}
