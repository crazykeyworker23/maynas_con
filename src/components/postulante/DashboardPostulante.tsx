import { useState } from "react";
import { BusquedaEmpleos } from "./BusquedaEmpleos";
import { MisPostulaciones } from "./MisPostulaciones";
import { MiPerfil } from "./MiPerfil";
import { CVBuilder } from "../CVBuilder";

interface Application {
  id: number;
  jobId: number;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: "En revisión" | "Entrevista programada" | "Rechazado" | "Aceptado";
  message?: string;
}

interface DashboardPostulanteProps {
  currentView: "busqueda" | "postulaciones" | "perfil" | "cv";
}

export function DashboardPostulante({ currentView }: DashboardPostulanteProps) {
  const [applications, setApplications] = useState<Application[]>([
    { id: 1, jobId: 1, jobTitle: "Desarrollador Full Stack", company: "Tech Solutions SAC", appliedDate: "15 Oct 2025", status: "En revisión" },
    { id: 2, jobId: 2, jobTitle: "Contador Senior", company: "Consultoría Amazónica", appliedDate: "20 Oct 2025", status: "Entrevista programada" },
    { id: 3, jobId: 3, jobTitle: "Gerente de Ventas", company: "Comercial del Oriente", appliedDate: "10 Oct 2025", status: "Rechazado" },
  ]);

  const [savedJobs, setSavedJobs] = useState<number[]>([2, 5]);

  const handleApply = (jobId: number, message: string) => {
    const jobTitles: {[key: number]: {title: string, company: string}} = {
      1: { title: "Desarrollador Full Stack", company: "Tech Solutions SAC" },
      2: { title: "Contador Senior", company: "Consultoría Amazónica" },
      3: { title: "Gerente de Ventas", company: "Comercial del Oriente" },
      4: { title: "Diseñador UX/UI", company: "Digital Amazonia" },
      5: { title: "Asistente Administrativo", company: "Grupo Empresarial Norte" },
      6: { title: "Ingeniero de Software", company: "Innovation Labs" },
      7: { title: "Marketing Digital Specialist", company: "Agencia Creativa Perú" },
    };

    const job = jobTitles[jobId];
    if (!job) return;

    const newApplication: Application = {
      id: applications.length + 1,
      jobId: jobId,
      jobTitle: job.title,
      company: job.company,
      appliedDate: new Date().toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: "En revisión",
      message: message
    };

    setApplications([newApplication, ...applications]);
  };

  const handleWithdrawApplication = (applicationId: number) => {
    setApplications(applications.filter(app => app.id !== applicationId));
  };

  const handleToggleSave = (jobId: number) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
    } else {
      setSavedJobs([...savedJobs, jobId]);
    }
  };

  const appliedJobIds = applications.map(app => app.jobId);

  if (currentView === "busqueda") {
    return (
      <BusquedaEmpleos 
        onApply={handleApply}
        appliedJobs={appliedJobIds}
        savedJobs={savedJobs}
        onToggleSave={handleToggleSave}
      />
    );
  }

  if (currentView === "postulaciones") {
    return (
      <MisPostulaciones 
        applications={applications}
        onWithdraw={handleWithdrawApplication}
      />
    );
  }

  if (currentView === "perfil") {
    return <MiPerfil />;
  }

  if (currentView === "cv") {
    return <CVBuilder />;
  }

  return null;
}
