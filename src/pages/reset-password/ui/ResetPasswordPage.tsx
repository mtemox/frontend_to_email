import { ResetPasswordForm } from "@/features/reset-password/ui/ResetPasswordForm";
import type { CSSProperties } from "react";
 
export const ResetPasswordPage = () => (
  <main style={layout}>
    <div style={card}>
      <div style={header}>
        <span style={{ fontSize:"42px" }}>🔑</span>
        <h1 style={{ color:"#0f172a", margin:"12px 0 4px", fontSize:"24px", fontWeight: 700, letterSpacing: "-0.5px" }}>
          Nueva contraseña
        </h1>
        <p style={{ color:"#64748b", margin:0, fontSize:"14px" }}>
          ESFOT Auth — Recuperación de acceso
        </p>
      </div>
      <div style={{ padding:"36px 32px" }}>
        <ResetPasswordForm />
      </div>
    </div>
  </main>
);
 
const layout: CSSProperties = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #FFD100 0%, #FFD100 33.3%, #005293 33.3%, #005293 66.6%, #CE1126 66.6%, #CE1126 100%)",
  display: "flex", alignItems: "center", justifyContent: "center",
  padding: "24px",
};
const card: CSSProperties = {
  background: "#ffffff",
  borderRadius: "12px",
  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  width: "100%", maxWidth: "420px", overflow: "hidden",
  border: "1px solid #e2e8f0"
};
const header: CSSProperties = {
  background: "#fafafa",
  borderBottom: "1px solid #e2e8f0",
  padding: "32px 32px 24px", textAlign: "center",
};
