import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./components/RootLayout/RootLayout";
import AuthProvider from "./context/AuthProvider";

//importation des pages
import ConnexionPage from "./pages/ConnexionPage";
import AjouterEquip from "./pages/AjouterEquip";
import ErrorPage from "./pages/ErrorPage";
import HomeAdmin from "./pages/HomeAdmin";
import HomeClient from "./pages/HomeClient";
import MessagerieAdmin from "./pages/MessagerieAdmin";
import MessagerieClient from "./pages/MessagerieClient";
import ReservationClient from "./pages/ReservationClient";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <ConnexionPage /> },
      { path: "/admin/ajouterEquip", element: <AjouterEquip /> },
      { path: "/client/homeClient", element: <HomeClient /> },
      { path: "/client/messagerieClient", element: <MessagerieClient /> },
      { path: "/client/reservationClient", element: <ReservationClient /> },
      { path: "/admin/messagerieAdmin", element: <MessagerieAdmin /> },
      { path: "/admin/homeAdmin", element: <HomeAdmin /> }
    ],
  },
]);

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
