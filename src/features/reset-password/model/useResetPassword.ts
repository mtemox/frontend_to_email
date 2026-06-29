import { useEffect, useState } from "react";

type Status = "loading" | "ready" | "updating" | "success" | "error";

export const useResetPassword = () => {
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('token');
    
    if (t) {
      setToken(t);
      setStatus("ready");
    } else {
      setStatus("error");
      setError("El enlace no contiene un token válido.");
    }
  }, []);


  const updatePassword = async (newPassword: string) => {
    if (!token) return;

    setStatus("updating");
    setError(null);
 
    try {
      const baseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
      const response = await fetch(`${baseUrl}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password: newPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
      } else {
        throw new Error(data.error || 'Error al actualizar contraseña');
      }
    } catch (err: any) {
      setStatus("ready");
      setError(err.message || "Hubo un problema de conexión.");
    }
  };

  return { status, error, updatePassword };
};
