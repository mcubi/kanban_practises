import { useEffect } from "react";
import jwtDecode from "jwt-decode";
import { useAuth } from "../context/AuthContext";

const useGoogleOneTap = (clientId) => {
  const { login } = useAuth();

  useEffect(() => {
    if (!clientId) return;
    if (!window.google) return; // Aseguramos que el script se haya cargado

    /* Inicializamos One Tap */
    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: (response) => {
        const userData = jwtDecode(response.credential);
        login({
          name: userData.name,
          email: userData.email,
          picture: userData.picture,
        });
      },
    });

    // Mostramos One Tap
    window.google.accounts.id.prompt();

    // Limpieza opcional
    return () => {
      window.google.accounts.id.cancel();
    };
  }, [clientId, login]);
};

export default useGoogleOneTap;
