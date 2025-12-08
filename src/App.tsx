import React, { useState } from "react";
import { Header } from "./components/Header";
import { LandingPage } from "./components/LandingPage";
import { DashboardPostulante } from "./components/postulante/DashboardPostulante";
import { DashboardEmpleador } from "./components/empleador/DashboardEmpleador";
import { DashboardAdmin } from "./components/administrador/DashboardAdmin";
import { BuscarEmpleoPage } from "./components/BuscarEmpleoPage";
import { RecursosPage } from "./components/RecursosPage";
import { NosotrosPage } from "./components/NosotrosPage";
import { Toaster } from "./components/ui/sonner";

type UserRole = "postulante" | "empleador" | "administrador" | null;
type PublicPage = "landing" | "buscar-empleo" | "recursos" | "nosotros";

export type PostulanteView = "busqueda" | "postulaciones" | "perfil" | "cv";
export type EmpleadorView = "dashboard" | "publicar" | "candidatos" | "empresa";
export type AdminView = "panel" | "usuarios" | "ofertas" | "reportes";

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>(null);
  const [currentPublicPage, setCurrentPublicPage] = useState<PublicPage>("landing");
  const [postulanteView, setPostulanteView] = useState<PostulanteView>("busqueda");
  const [empleadorView, setEmpleadorView] = useState<EmpleadorView>("dashboard");
  const [adminView, setAdminView] = useState<AdminView>("panel");
  const [triggerRegister, setTriggerRegister] = useState(false);
  const [searchParams, setSearchParams] = useState<{ term: string; location: string }>({ term: "", location: "" });

  // Restaurar sesión al cargar la app
  React.useEffect(() => {
    const userStr = localStorage.getItem("user");
    const token = localStorage.getItem("authToken");
    // Solo restaurar si ambos existen y no están vacíos
    if (userStr && token && userStr !== "" && token !== "") {
      try {
        const user = JSON.parse(userStr);
        let role: UserRole = null;
        if (user.groups && user.groups.length > 0) {
          if (user.groups.includes("administrator")) role = "administrador";
          else if (user.groups.includes("employers")) role = "empleador";
          else if (user.groups.includes("applicants")) role = "postulante";
        } else if (user.role) {
          if (user.role === "administrator") role = "administrador";
          else if (user.role === "employers") role = "empleador";
          else if (user.role === "applicants") role = "postulante";
        }
        if (role) setCurrentRole(role);
      } catch {}
    }
  }, []);

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    // Reset views when changing roles
    if (role === "postulante") setPostulanteView("busqueda");
    if (role === "empleador") setEmpleadorView("dashboard");
    if (role === "administrador") setAdminView("panel");
    if (role === null) setCurrentPublicPage("landing");
  };

  const handleViewChange = (view: string) => {
    if (currentRole === "postulante") {
      setPostulanteView(view as PostulanteView);
    } else if (currentRole === "empleador") {
      setEmpleadorView(view as EmpleadorView);
    } else if (currentRole === "administrador") {
      setAdminView(view as AdminView);
    }
  };

  const handlePublicPageChange = (page: string, params?: { term?: string; location?: string }) => {
    setCurrentPublicPage(page as PublicPage);
    if (params) {
      setSearchParams({ term: params.term || "", location: params.location || "" });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegisterClick = (role?: "postulante" | "empleador") => {
    if (role) {
      // Direct registration with role
      handleRoleChange(role);
    } else {
      // Navigate back to landing and trigger register
      setCurrentPublicPage("landing");
      setTriggerRegister(true);
      setTimeout(() => setTriggerRegister(false), 100);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        onViewChange={handleViewChange}
        currentView={empleadorView}
        onPublicPageChange={handlePublicPageChange}
      />
      <Toaster />
      
      {/* Public Pages (No Role) */}
      {currentRole === null && currentPublicPage === "landing" && (
        <LandingPage 
          onRoleSelect={handleRoleChange} 
          onNavigate={handlePublicPageChange}
          currentRole={currentRole}
        />
      )}

      {currentRole === null && currentPublicPage === "buscar-empleo" && (
        <BuscarEmpleoPage 
          onRegisterClick={handleRegisterClick}
          onLoginClick={handleRegisterClick}
          currentRole={currentRole}
          initialSearchTerm={searchParams.term}
          initialLocation={searchParams.location}
        />
      )}

      {currentRole === null && currentPublicPage === "recursos" && (
        <RecursosPage />
      )}

      {currentRole === null && currentPublicPage === "nosotros" && (
        <NosotrosPage />
      )}

      {/* Authenticated Pages */}
      {currentRole === "postulante" && (
        <DashboardPostulante currentView={postulanteView} />
      )}

      {currentRole === "empleador" && (
        <DashboardEmpleador currentView={empleadorView} />
      )}

      {currentRole === "administrador" && (
        <DashboardAdmin currentView={adminView} />
      )}
    </div>
  );
}
