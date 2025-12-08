import { Plus, Users, Eye, Briefcase, TrendingUp, Bell } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import React from "react";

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

interface PanelEmpleadorProps {
  jobs: Job[];
  candidates: Candidate[];
  onNavigate?: (view: string, convocatoriaId?: number) => void;
}

export function PanelEmpleador({ jobs, candidates = [], onNavigate }: PanelEmpleadorProps) {
  // Log para depuración
  console.log("Convocatorias:", jobs);
  console.log("Postulantes:", candidates);
  const stats = [
    { 
      icon: Briefcase, 
      label: "Ofertas Activas", 
      value: jobs.filter(j => j.status === "Activa").length.toString(), 
      change: `${jobs.length} ofertas totales`, 
      color: "text-blue-600 bg-blue-100" 
    },
    { 
      icon: Users, 
      label: "Total Candidatos", 
      value: candidates.length.toString(), 
      change: `${candidates.filter(c => c.status === "Nuevo").length} nuevos`, 
      color: "text-green-600 bg-green-100" 
    },
    { 
      icon: Eye, 
      label: "Visualizaciones", 
      value: jobs.reduce((acc, job) => acc + job.views, 0).toString(), 
      change: "Total acumulado", 
      color: "text-purple-600 bg-purple-100" 
    },
    { 
      icon: TrendingUp, 
      label: "Tasa Conversión", 
      value: jobs.length > 0 ? `${Math.round((candidates.length / jobs.reduce((acc, j) => acc + j.views, 1)) * 100)}%` : "0%", 
      change: "Candidatos/Vistas", 
      color: "text-orange-600 bg-orange-100" 
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2">Panel de Empleador</h1>
            <p className="text-gray-600 text-sm sm:text-base">Gestiona tus ofertas de trabajo y candidatos</p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={() => onNavigate && onNavigate("crear-convocatoria")}> <Plus className="w-4 h-4 mr-2" /> Nueva Convocatoria </Button>
            <Button size="sm" variant="outline" onClick={() => onNavigate && onNavigate("notificaciones")}> <Bell className="w-4 h-4 mr-2" /> Notificaciones </Button>
          </div>
        </div>

        {/* Stats Grid - Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 relative overflow-hidden border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <div className={`absolute inset-0 opacity-5 ${stat.color.replace('text-', 'bg-').split(' ')[0]}`}></div>
              <CardContent className="pt-6 relative">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${stat.color} flex items-center justify-center shadow-lg`}>
                    <stat.icon className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl mb-1">{stat.value}</p>
                <p className="text-xs sm:text-sm text-gray-600 mb-2">{stat.label}</p>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Content Grid - Responsive */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Jobs */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg sm:text-xl">Mis Ofertas Activas</CardTitle>
                  <CardDescription className="text-sm">Ofertas de trabajo publicadas</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {jobs.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No hay convocatorias disponibles.
                  </p>
                )}
                {jobs.slice(0, 3).map((job) => (
                  <div key={job.id} className="flex items-start justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onNavigate && onNavigate("detalle-convocatoria", job.id)}>
                      <h4 className="text-sm mb-1 truncate">{job.title}</h4>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {job.applicants} candidatos
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {job.views} vistas
                        </span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => onNavigate && onNavigate("postulantes-convocatoria", job.id)}>Ver postulantes</Button>
                    <Badge variant="default" className="ml-2 flex-shrink-0">{job.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Candidates */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg sm:text-xl">Candidatos Recientes</CardTitle>
                  <CardDescription className="text-sm">Últimas postulaciones</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(!candidates || candidates.length === 0) && (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No hay postulantes disponibles.
                  </p>
                )}
                {(candidates && candidates.length > 0) && candidates.slice(0, 3).map((candidate) => (
                  <div key={candidate.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <Avatar className="flex-shrink-0">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                          {candidate.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm truncate">{candidate.name}</p>
                        <p className="text-xs text-gray-500 truncate">{candidate.position}</p>
                      </div>
                    </div>
                    <Badge 
                      variant={
                        candidate.status === "Nuevo" ? "default" : 
                        candidate.status === "Preseleccionado" ? "default" : 
                        "secondary"
                      }
                      className="text-xs ml-2 flex-shrink-0"
                    >
                      {candidate.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
