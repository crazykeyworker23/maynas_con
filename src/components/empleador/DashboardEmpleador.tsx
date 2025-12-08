import { useState, useEffect } from "react";
import { PanelEmpleador } from "./PanelEmpleador";
import { MisOfertas } from "./MisOfertas";
import GestionCandidatos from "./GestionCandidatos";
import { PerfilEmpresa } from "./PerfilEmpresa";
import { listarPostulantesConvocatoria, getConvocatorias } from "../../api/api";
import { CrearConvocatoria, ConvocatoriaDetalle, PostulantesConvocatoria } from "./index";

interface Job {
  id: number;
  title: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string;
  posted: string;
  applicants: number;
  views: number;
  status: "Activa" | "Pausada" | "Cerrada";
}

interface Candidate {
  id: number;
  name: string;
  email: string;
  phone: string;
  jobId: number;
  position: string;
  experience: string;
  location: string;
  skills: string[];
  status: "Nuevo" | "En revisión" | "Entrevista" | "Preseleccionado" | "Rechazado" | "Contratado";
  appliedDate: string;
  rating: number;
}

interface DashboardEmpleadorProps {
  currentView: "dashboard" | "publicar" | "candidatos" | "empresa";
}

export function DashboardEmpleador({ currentView, convocatoriaId }: DashboardEmpleadorProps) {
  const [view, setView] = useState<string>(currentView || "dashboard");
    // Sincronizar el estado interno con la prop currentView
    useEffect(() => {
      if (currentView && currentView !== view) {
        setView(currentView);
      }
    }, [currentView]);
  const [selectedConvocatoriaId, setSelectedConvocatoriaId] = useState<number | undefined>(convocatoriaId);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleNavigate = (nextView: string, convocatoriaId?: number) => {
    if (nextView === "crear-convocatoria") {
      setModalOpen(true);
      return;
    }
    setView(nextView);
    setSelectedConvocatoriaId(convocatoriaId);
  };

  useEffect(() => {
    setLoading(true);
    setError(null);
    getConvocatorias()
      .then((data) => {
        const convocatorias = Array.isArray(data) ? data : [];
        setJobs(convocatorias);
        if (convocatorias.length > 0) {
          const firstId = convocatorias[0].id;
          listarPostulantesConvocatoria(firstId)
            .then((data) => {
              setCandidates(Array.isArray(data) ? data : []);
            })
            .catch(() => setError("Error al cargar postulantes"))
            .finally(() => setLoading(false));
        } else {
          setCandidates([]);
          setLoading(false);
        }
      })
      .catch(() => {
        setError("Error al cargar convocatorias");
        setLoading(false);
      });
  }, []);

  // Renderizar el modal siempre, pero abierto solo si modalOpen
  return (
    <>
      <CrearConvocatoria open={modalOpen} onClose={() => setModalOpen(false)} onSuccess={() => setModalOpen(false)} />
      {loading && <div>Cargando...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}
      {jobs.length === 0 && !loading && <div>No hay convocatorias disponibles.</div>}
      {view === "dashboard" && <PanelEmpleador jobs={jobs} candidates={candidates} onNavigate={handleNavigate} />}
      {view === "publicar" && <MisOfertas jobs={jobs} setJobs={setJobs} />}
      {view === "candidatos" && <GestionCandidatos candidates={candidates} setCandidates={setCandidates} />}
      {view === "empresa" && <PerfilEmpresa />}
      {view === "detalle-convocatoria" && selectedConvocatoriaId && <ConvocatoriaDetalle id={selectedConvocatoriaId} />}
      {view === "postulantes-convocatoria" && selectedConvocatoriaId && <PostulantesConvocatoria convocatoriaId={selectedConvocatoriaId} />}
      {view === "notificaciones" && <NotificacionesEmpleador />}
    </>
  );
}
