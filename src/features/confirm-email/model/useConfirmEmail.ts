import { useState, useEffect } from "react";
 
type Status = "loading" | "success" | "error";
 
export const useConfirmEmail = () => {
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError]   = useState<string | null>(null);
 
  useEffect(() => {
    const confirm = async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const token = params.get('token');
        if (!token) {
          throw new Error('Token no proporcionado');
        }

        const baseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
        const response = await fetch(`${baseUrl}/api/auth/verify-email`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        });

        const data = await response.json();

        if (response.ok) {
          setStatus("success");
        } else {
          throw new Error(data.error || 'Error desconocido');
        }
      } catch (err: any) {
        setStatus("error");
        setError(err.message || "El link de confirmación es inválido o ha expirado.");
      }
    };

    confirm();
  }, []);
 
  return { status, error };
};
