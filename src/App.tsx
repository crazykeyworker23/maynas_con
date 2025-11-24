import { useState } from "react";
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
        onPublicPageChange={handlePublicPageChange}
        currentView={
          currentRole === null ? currentPublicPage :
          currentRole === "postulante" ? postulanteView :
          currentRole === "empleador" ? empleadorView :
          currentRole === "administrador" ? adminView : undefined
        }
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
