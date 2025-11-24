import { useState } from "react";
import { PanelEmpleador } from "./PanelEmpleador";
import { MisOfertas } from "./MisOfertas";
import { GestionCandidatos } from "./GestionCandidatos";
import { PerfilEmpresa } from "./PerfilEmpresa";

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

export function DashboardEmpleador({ currentView }: DashboardEmpleadorProps) {
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: 1,
      title: "Desarrollador Full Stack",
      location: "Iquitos, Loreto",
      type: "Tiempo Completo",
      salary: "S/. 4,000 - 6,000",
      description: "Buscamos un desarrollador full stack con experiencia en React y Node.js.",
      requirements: "- 3+ años de experiencia\n- React y Node.js\n- Bases de datos SQL/NoSQL",
      posted: "Hace 5 días",
      applicants: 15,
      views: 342,
      status: "Activa"
    },
    {
      id: 2,
      title: "Contador Senior",
      location: "Iquitos, Loreto",
      type: "Tiempo Completo",
      salary: "S/. 3,500 - 5,000",
      description: "Contador senior para gestión contable integral.",
      requirements: "- Título profesional\n- 5+ años de experiencia\n- SUNAT",
      posted: "Hace 12 días",
      applicants: 8,
      views: 198,
      status: "Activa"
    },
    {
      id: 3,
      title: "Diseñador UX/UI",
      location: "Remoto",
      type: "Medio Tiempo",
      salary: "S/. 2,500 - 3,500",
      description: "Diseñador UX/UI para proyectos digitales.",
      requirements: "- Portafolio\n- Figma y Adobe XD\n- Principios de diseño",
      posted: "Hace 20 días",
      applicants: 23,
      views: 456,
      status: "Cerrada"
    }
  ]);

  const [candidates, setCandidates] = useState<Candidate[]>([
    {
      id: 1,
      name: "María García",
      email: "maria@email.com",
      phone: "+51 965 123 456",
      jobId: 1,
      position: "Desarrollador Full Stack",
      experience: "5 años",
      location: "Iquitos, Loreto",
      skills: ["React", "Node.js", "MongoDB"],
      status: "En revisión",
      appliedDate: "20 Oct 2025",
      rating: 4
    },
    {
      id: 2,
      name: "Carlos Mendoza",
      email: "carlos@email.com",
      phone: "+51 965 234 567",
      jobId: 1,
      position: "Desarrollador Full Stack",
      experience: "3 años",
      location: "Iquitos, Loreto",
      skills: ["React", "Python", "PostgreSQL"],
      status: "Entrevista",
      appliedDate: "22 Oct 2025",
      rating: 5
    },
    {
      id: 3,
      name: "Ana Torres",
      email: "ana@email.com",
      phone: "+51 965 345 678",
      jobId: 2,
      position: "Contador Senior",
      experience: "7 años",
      location: "Iquitos, Loreto",
      skills: ["Contabilidad", "SUNAT", "SAP"],
      status: "Preseleccionado",
      appliedDate: "25 Oct 2025",
      rating: 5
    },
    {
      id: 4,
      name: "Luis Ramírez",
      email: "luis@email.com",
      phone: "+51 965 456 789",
      jobId: 1,
      position: "Desarrollador Full Stack",
      experience: "4 años",
      location: "Iquitos, Loreto",
      skills: ["Vue.js", "Node.js", "MySQL"],
      status: "Nuevo",
      appliedDate: "28 Oct 2025",
      rating: 3
    }
  ]);

  if (currentView === "dashboard") {
    return <PanelEmpleador jobs={jobs} candidates={candidates} />;
  }

  if (currentView === "publicar") {
    return <MisOfertas jobs={jobs} setJobs={setJobs} />;
  }

  if (currentView === "candidatos") {
    return <GestionCandidatos candidates={candidates} setCandidates={setCandidates} />;
  }

  if (currentView === "empresa") {
    return <PerfilEmpresa />;
  }

  return null;
}
