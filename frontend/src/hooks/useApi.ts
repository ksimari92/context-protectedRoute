import { useAuth } from "../context/AuthContext";

/**
 * Hook personalizado para hacer fetch a rutas protegidas
 * Agrega automáticamente el token Bearer al header
 */
export function useApi() {
  const { token, logout } = useAuth();

  const authFetch = async (url: string, options: RequestInit = {}) => {
    //headers por defecto
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers
    };

    const response = await fetch(url, { ...options, headers });

    if (response.status === 401 || response.status === 403) {
      logout();
      throw new Error('Token expirado');
    }

    return response;
  };

  return { authFetch };
}
