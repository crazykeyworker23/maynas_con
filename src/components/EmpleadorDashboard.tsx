import { useState } from "react";
import { Plus, Users, Eye, MapPin, Briefcase, TrendingUp, Clock, Search, MoreVertical, CheckCircle, XCircle, Building2, Mail, Phone, Download, Activity, BarChart3, Calendar, Target, Edit, Trash2, FileText, DollarSign, Star, X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { toast } from "sonner@2.0.3";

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

interface CompanyProfile {
  name: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  email: string;
  phone: string;
  description: string;
}

interface EmpleadorDashboardProps {
  currentView: "dashboard" | "publicar" | "candidatos" | "empresa";
}

export function EmpleadorDashboard({ currentView }: EmpleadorDashboardProps) {
  // Estados para trabajos
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: 1,
      title: "Desarrollador Full Stack",
      location: "Iquitos, Loreto",
      type: "Tiempo Completo",
      salary: "S/. 4,000 - 6,000",
      description: "Buscamos un desarrollador full stack con experiencia en React y Node.js para proyectos web innovadores.",
      requirements: "- 3+ años de experiencia\n- Conocimiento en React y Node.js\n- Experiencia con bases de datos SQL y NoSQL",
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
      description: "Contador senior para gestión contable integral de la empresa.",
      requirements: "- Título profesional en Contabilidad\n- 5+ años de experiencia\n- Conocimiento de normativa SUNAT",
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
      description: "Diseñador UX/UI para proyectos digitales con enfoque en experiencia de usuario.",
      requirements: "- Portafolio demostrable\n- Experiencia con Figma y Adobe XD\n- Conocimiento de principios de diseño",
      posted: "Hace 20 días",
      applicants: 23,
      views: 456,
      status: "Cerrada"
    }
  ]);

  // Estados para candidatos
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

  // Estado para perfil de empresa
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile>({
    name: "Tech Solutions SAC",
    industry: "Tecnología",
    size: "11-50 empleados",
    location: "Iquitos, Loreto, Perú",
    website: "www.techsolutions.pe",
    email: "contacto@techsolutions.pe",
    phone: "+51 965 111 222",
    description: "Empresa líder en soluciones tecnológicas para la Amazonía peruana. Nos especializamos en desarrollo de software, consultoría TI y transformación digital."
  });

  // Estados para diálogos
  const [createJobDialog, setCreateJobDialog] = useState(false);
  const [editJobDialog, setEditJobDialog] = useState(false);
  const [deleteJobDialog, setDeleteJobDialog] = useState(false);
  const [viewCandidateDialog, setViewCandidateDialog] = useState(false);
  const [editCompanyDialog, setEditCompanyDialog] = useState(false);
  
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  // Estado para nuevo trabajo
  const [newJob, setNewJob] = useState<Partial<Job>>({
    title: "",
    location: "",
    type: "Tiempo Completo",
    salary: "",
    description: "",
    requirements: "",
    status: "Activa"
  });

  // Estados para filtros
  const [candidateFilter, setCandidateFilter] = useState("all");
  const [jobFilter, setJobFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // CRUD para Trabajos
  const handleCreateJob = () => {
    if (!newJob.title || !newJob.location || !newJob.salary || !newJob.description) {
      toast.error("Campos incompletos", {
        description: "Por favor completa todos los campos obligatorios"
      });
      return;
    }

    const job: Job = {
      id: jobs.length + 1,
      title: newJob.title,
      location: newJob.location,
      type: newJob.type || "Tiempo Completo",
      salary: newJob.salary,
      description: newJob.description,
      requirements: newJob.requirements || "",
      posted: "Hace 1 minuto",
      applicants: 0,
      views: 0,
      status: "Activa"
    };

    setJobs([job, ...jobs]);
    toast.success("Oferta creada exitosamente", {
      description: `La oferta "${job.title}" ha sido publicada`
    });
    
    setCreateJobDialog(false);
    setNewJob({
      title: "",
      location: "",
      type: "Tiempo Completo",
      salary: "",
      description: "",
      requirements: "",
      status: "Activa"
    });
  };

  const handleEditJob = (job: Job) => {
    setSelectedJob(job);
    setEditJobDialog(true);
  };

  const handleSaveJob = () => {
    if (!selectedJob) return;

    setJobs(jobs.map(j => j.id === selectedJob.id ? selectedJob : j));
    toast.success("Oferta actualizada", {
      description: `Los cambios en "${selectedJob.title}" han sido guardados`
    });
    setEditJobDialog(false);
    setSelectedJob(null);
  };

  const handleDeleteJob = (job: Job) => {
    setSelectedJob(job);
    setDeleteJobDialog(true);
  };

  const confirmDeleteJob = () => {
    if (!selectedJob) return;

    setJobs(jobs.filter(j => j.id !== selectedJob.id));
    toast.success("Oferta eliminada", {
      description: `La oferta "${selectedJob.title}" ha sido eliminada`
    });
    setDeleteJobDialog(false);
    setSelectedJob(null);
  };

  const handleChangeJobStatus = (jobId: number, newStatus: Job["status"]) => {
    setJobs(jobs.map(j => j.id === jobId ? { ...j, status: newStatus } : j));
    const statusMessages = {
      "Activa": "activada",
      "Pausada": "pausada",
      "Cerrada": "cerrada"
    };
    toast.success(`Oferta ${statusMessages[newStatus]}`, {
      description: "El estado de la oferta ha sido actualizado"
    });
  };

  // CRUD para Candidatos
  const handleViewCandidate = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setViewCandidateDialog(true);
  };

  const handleChangeCandidateStatus = (candidateId: number, newStatus: Candidate["status"]) => {
    setCandidates(candidates.map(c => c.id === candidateId ? { ...c, status: newStatus } : c));
    toast.success("Estado actualizado", {
      description: `El candidato ha sido marcado como ${newStatus.toLowerCase()}`
    });
  };

  const handleDeleteCandidate = (candidateId: number) => {
    setCandidates(candidates.filter(c => c.id !== candidateId));
    toast.success("Candidato eliminado", {
      description: "El candidato ha sido eliminado de la lista"
    });
    setViewCandidateDialog(false);
  };

  // Función para perfil de empresa
  const handleSaveCompany = () => {
    toast.success("Perfil actualizado", {
      description: "Los datos de tu empresa han sido actualizados"
    });
    setEditCompanyDialog(false);
  };

  // Filtros
  const filteredCandidates = candidates.filter(candidate => {
    const matchesStatus = candidateFilter === "all" || candidate.status === candidateFilter;
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.position.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const filteredJobs = jobs.filter(job => {
    const matchesStatus = jobFilter === "all" || job.status === jobFilter;
    return matchesStatus;
  });

  // Estadísticas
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

  // Vista Dashboard
  if (currentView === "dashboard") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <h1 className="text-3xl mb-2">Panel de Empleador</h1>
            <p className="text-gray-600">Gestiona tus ofertas de trabajo y candidatos</p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-6">
            {stats.map((stat, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow relative overflow-hidden">
                <div className={`absolute inset-0 opacity-5 ${stat.color.replace('text-', 'bg-').split(' ')[0]}`}></div>
                <CardContent className="pt-6 relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-14 h-14 rounded-xl ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-7 h-7" />
                    </div>
                  </div>
                  <p className="text-3xl mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600 mb-2">{stat.label}</p>
                  <p className="text-xs text-gray-500">{stat.change}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Recent Jobs */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Mis Ofertas Activas</CardTitle>
                    <CardDescription>Ofertas de trabajo publicadas</CardDescription>
                  </div>
                  <Button size="sm" onClick={() => setCreateJobDialog(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Nueva
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {jobs.filter(j => j.status === "Activa").slice(0, 3).map((job) => (
                    <div key={job.id} className="flex items-start justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex-1">
                        <h4 className="text-sm mb-1">{job.title}</h4>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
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
                      <Badge variant="default">Activa</Badge>
                    </div>
                  ))}
                  {jobs.filter(j => j.status === "Activa").length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No tienes ofertas activas
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Recent Candidates */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Candidatos Recientes</CardTitle>
                    <CardDescription>Últimas postulaciones</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {candidates.slice(0, 3).map((candidate) => (
                    <div key={candidate.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{candidate.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm">{candidate.name}</p>
                          <p className="text-xs text-gray-500">{candidate.position}</p>
                        </div>
                      </div>
                      <Badge 
                        variant={
                          candidate.status === "Nuevo" ? "default" : 
                          candidate.status === "Preseleccionado" ? "default" : 
                          "secondary"
                        }
                        className="text-xs"
                      >
                        {candidate.status}
                      </Badge>
                    </div>
                  ))}
                  {candidates.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No hay candidatos aún
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Vista Publicar/Mis Ofertas
  if (currentView === "publicar") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2">Mis Ofertas de Trabajo</h1>
              <p className="text-gray-600">Gestiona tus ofertas laborales publicadas</p>
            </div>
            <Button onClick={() => setCreateJobDialog(true)} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Publicar Nueva Oferta
            </Button>
          </div>

          {/* Filter */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <Label htmlFor="job-filter">Filtrar por estado:</Label>
                <Select value={jobFilter} onValueChange={setJobFilter}>
                  <SelectTrigger id="job-filter" className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="Activa">Activas</SelectItem>
                    <SelectItem value="Pausada">Pausadas</SelectItem>
                    <SelectItem value="Cerrada">Cerradas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Jobs List */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg">{job.title}</h3>
                        <Badge 
                          variant={
                            job.status === "Activa" ? "default" : 
                            job.status === "Pausada" ? "secondary" : 
                            "outline"
                          }
                        >
                          {job.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {job.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {job.salary}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {job.posted}
                        </span>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <span className="flex items-center gap-1 text-blue-600">
                          <Users className="w-4 h-4" />
                          {job.applicants} postulantes
                        </span>
                        <span className="flex items-center gap-1 text-purple-600">
                          <Eye className="w-4 h-4" />
                          {job.views} visualizaciones
                        </span>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditJob(job)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleChangeJobStatus(job.id, "Activa")}
                          disabled={job.status === "Activa"}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Activar
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleChangeJobStatus(job.id, "Pausada")}
                          disabled={job.status === "Pausada"}
                        >
                          <Clock className="w-4 h-4 mr-2" />
                          Pausar
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleChangeJobStatus(job.id, "Cerrada")}
                          disabled={job.status === "Cerrada"}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Cerrar
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDeleteJob(job)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredJobs.length === 0 && (
              <Card>
                <CardContent className="py-16 text-center">
                  <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg mb-2">No hay ofertas publicadas</h3>
                  <p className="text-gray-600 mb-4">
                    Comienza a publicar ofertas de trabajo para atraer talento
                  </p>
                  <Button onClick={() => setCreateJobDialog(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Publicar Primera Oferta
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Create Job Dialog */}
        <Dialog open={createJobDialog} onOpenChange={setCreateJobDialog}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Publicar Nueva Oferta de Trabajo</DialogTitle>
              <DialogDescription>
                Completa la información de la oferta laboral
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="new-title">Título del Puesto *</Label>
                <Input
                  id="new-title"
                  placeholder="Ej: Desarrollador Full Stack"
                  value={newJob.title}
                  onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="new-location">Ubicación *</Label>
                  <Input
                    id="new-location"
                    placeholder="Ej: Iquitos, Loreto"
                    value={newJob.location}
                    onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="new-type">Tipo de Empleo *</Label>
                  <Select value={newJob.type} onValueChange={(value) => setNewJob({ ...newJob, type: value })}>
                    <SelectTrigger id="new-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Tiempo Completo">Tiempo Completo</SelectItem>
                      <SelectItem value="Medio Tiempo">Medio Tiempo</SelectItem>
                      <SelectItem value="Por Contrato">Por Contrato</SelectItem>
                      <SelectItem value="Prácticas">Prácticas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="new-salary">Rango Salarial *</Label>
                <Input
                  id="new-salary"
                  placeholder="Ej: S/. 3,000 - 5,000"
                  value={newJob.salary}
                  onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="new-description">Descripción del Puesto *</Label>
                <Textarea
                  id="new-description"
                  placeholder="Describe las responsabilidades y objetivos del puesto..."
                  className="min-h-32"
                  value={newJob.description}
                  onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="new-requirements">Requisitos</Label>
                <Textarea
                  id="new-requirements"
                  placeholder="Lista los requisitos y habilidades necesarias..."
                  className="min-h-32"
                  value={newJob.requirements}
                  onChange={(e) => setNewJob({ ...newJob, requirements: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateJobDialog(false)}>
                Cancelar
              </Button>
              <Button onClick={handleCreateJob} className="bg-blue-600 hover:bg-blue-700">
                Publicar Oferta
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Job Dialog */}
        <Dialog open={editJobDialog} onOpenChange={setEditJobDialog}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Editar Oferta de Trabajo</DialogTitle>
              <DialogDescription>
                Modifica la información de la oferta laboral
              </DialogDescription>
            </DialogHeader>
            {selectedJob && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="edit-title">Título del Puesto</Label>
                  <Input
                    id="edit-title"
                    value={selectedJob.title}
                    onChange={(e) => setSelectedJob({ ...selectedJob, title: e.target.value })}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-location">Ubicación</Label>
                    <Input
                      id="edit-location"
                      value={selectedJob.location}
                      onChange={(e) => setSelectedJob({ ...selectedJob, location: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-type">Tipo de Empleo</Label>
                    <Select value={selectedJob.type} onValueChange={(value) => setSelectedJob({ ...selectedJob, type: value })}>
                      <SelectTrigger id="edit-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Tiempo Completo">Tiempo Completo</SelectItem>
                        <SelectItem value="Medio Tiempo">Medio Tiempo</SelectItem>
                        <SelectItem value="Por Contrato">Por Contrato</SelectItem>
                        <SelectItem value="Prácticas">Prácticas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="edit-salary">Rango Salarial</Label>
                  <Input
                    id="edit-salary"
                    value={selectedJob.salary}
                    onChange={(e) => setSelectedJob({ ...selectedJob, salary: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-description">Descripción del Puesto</Label>
                  <Textarea
                    id="edit-description"
                    className="min-h-32"
                    value={selectedJob.description}
                    onChange={(e) => setSelectedJob({ ...selectedJob, description: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-requirements">Requisitos</Label>
                  <Textarea
                    id="edit-requirements"
                    className="min-h-32"
                    value={selectedJob.requirements}
                    onChange={(e) => setSelectedJob({ ...selectedJob, requirements: e.target.value })}
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditJobDialog(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSaveJob}>
                Guardar Cambios
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Job Dialog */}
        <Dialog open={deleteJobDialog} onOpenChange={setDeleteJobDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Eliminar Oferta</DialogTitle>
              <DialogDescription>
                ¿Estás seguro de que deseas eliminar esta oferta de trabajo?
              </DialogDescription>
            </DialogHeader>
            {selectedJob && (
              <div className="py-4">
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm mb-1">{selectedJob.title}</p>
                  <p className="text-xs text-gray-500">{selectedJob.location}</p>
                  <p className="text-xs text-gray-500 mt-2">{selectedJob.applicants} candidatos serán notificados</p>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteJobDialog(false)}>
                Cancelar
              </Button>
              <Button variant="destructive" onClick={confirmDeleteJob}>
                Eliminar Oferta
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Vista Candidatos
  if (currentView === "candidatos") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <h1 className="text-3xl mb-2">Gestión de Candidatos</h1>
            <p className="text-gray-600">Revisa y gestiona las postulaciones recibidas</p>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="candidate-search">Buscar candidato</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="candidate-search"
                      placeholder="Nombre o puesto..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="candidate-filter">Filtrar por estado</Label>
                  <Select value={candidateFilter} onValueChange={setCandidateFilter}>
                    <SelectTrigger id="candidate-filter">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="Nuevo">Nuevos</SelectItem>
                      <SelectItem value="En revisión">En Revisión</SelectItem>
                      <SelectItem value="Entrevista">Entrevista</SelectItem>
                      <SelectItem value="Preseleccionado">Preseleccionados</SelectItem>
                      <SelectItem value="Rechazado">Rechazados</SelectItem>
                      <SelectItem value="Contratado">Contratados</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Candidates List */}
          <div className="space-y-4">
            {filteredCandidates.map((candidate) => (
              <Card key={candidate.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <Avatar className="w-14 h-14">
                        <AvatarFallback className="text-lg">{candidate.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg">{candidate.name}</h3>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: candidate.rating }).map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <Badge 
                            variant={
                              candidate.status === "Nuevo" ? "default" : 
                              candidate.status === "Preseleccionado" ? "default" : 
                              candidate.status === "Rechazado" ? "destructive" :
                              "secondary"
                            }
                          >
                            {candidate.status}
                          </Badge>
                        </div>
                        <p className="text-gray-600 mb-2">{candidate.position}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-4 h-4" />
                            {candidate.experience}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {candidate.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {candidate.appliedDate}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {candidate.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 ml-4">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleViewCandidate(candidate)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Ver Perfil
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm">
                            Cambiar Estado
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleChangeCandidateStatus(candidate.id, "En revisión")}>
                            En Revisión
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleChangeCandidateStatus(candidate.id, "Entrevista")}>
                            Programar Entrevista
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleChangeCandidateStatus(candidate.id, "Preseleccionado")}>
                            Preseleccionar
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleChangeCandidateStatus(candidate.id, "Contratado")}>
                            Contratar
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleChangeCandidateStatus(candidate.id, "Rechazado")}
                            className="text-red-600"
                          >
                            Rechazar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredCandidates.length === 0 && (
              <Card>
                <CardContent className="py-16 text-center">
                  <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg mb-2">No se encontraron candidatos</h3>
                  <p className="text-gray-600">
                    Ajusta los filtros o espera a que lleguen nuevas postulaciones
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* View Candidate Dialog */}
        <Dialog open={viewCandidateDialog} onOpenChange={setViewCandidateDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Perfil del Candidato</DialogTitle>
              <DialogDescription>
                Información completa del postulante
              </DialogDescription>
            </DialogHeader>
            {selectedCandidate && (
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className="text-xl">{selectedCandidate.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg">{selectedCandidate.name}</h3>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: selectedCandidate.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 mb-2">{selectedCandidate.position}</p>
                    <Badge>{selectedCandidate.status}</Badge>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Email</Label>
                    <p className="text-sm mt-1 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      {selectedCandidate.email}
                    </p>
                  </div>
                  <div>
                    <Label>Teléfono</Label>
                    <p className="text-sm mt-1 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      {selectedCandidate.phone}
                    </p>
                  </div>
                  <div>
                    <Label>Ubicación</Label>
                    <p className="text-sm mt-1 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      {selectedCandidate.location}
                    </p>
                  </div>
                  <div>
                    <Label>Experiencia</Label>
                    <p className="text-sm mt-1 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-gray-400" />
                      {selectedCandidate.experience}
                    </p>
                  </div>
                </div>

                <div>
                  <Label>Habilidades</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedCandidate.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Fecha de Postulación</Label>
                  <p className="text-sm mt-1">{selectedCandidate.appliedDate}</p>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => {
                  if (selectedCandidate) handleDeleteCandidate(selectedCandidate.id);
                }}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Eliminar
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Descargar CV
              </Button>
              <Button onClick={() => setViewCandidateDialog(false)}>
                Cerrar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Vista Empresa
  if (currentView === "empresa") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-4xl">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2">Perfil de Empresa</h1>
              <p className="text-gray-600">Administra la información de tu empresa</p>
            </div>
            <Button onClick={() => setEditCompanyDialog(true)}>
              <Edit className="w-4 h-4 mr-2" />
              Editar Perfil
            </Button>
          </div>

          {/* Company Header */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-3xl flex-shrink-0">
                  {companyProfile.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl mb-2">{companyProfile.name}</h2>
                  <div className="grid md:grid-cols-2 gap-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      {companyProfile.industry}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      {companyProfile.size}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {companyProfile.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {companyProfile.email}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Company Description */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Sobre la Empresa</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{companyProfile.description}</p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>Información de Contacto</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Sitio Web</Label>
                  <p className="text-sm mt-1">{companyProfile.website}</p>
                </div>
                <div>
                  <Label>Teléfono</Label>
                  <p className="text-sm mt-1">{companyProfile.phone}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Edit Company Dialog */}
        <Dialog open={editCompanyDialog} onOpenChange={setEditCompanyDialog}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Editar Perfil de Empresa</DialogTitle>
              <DialogDescription>
                Actualiza la información de tu empresa
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="company-name">Nombre de la Empresa</Label>
                <Input
                  id="company-name"
                  value={companyProfile.name}
                  onChange={(e) => setCompanyProfile({ ...companyProfile, name: e.target.value })}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company-industry">Industria</Label>
                  <Input
                    id="company-industry"
                    value={companyProfile.industry}
                    onChange={(e) => setCompanyProfile({ ...companyProfile, industry: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="company-size">Tamaño</Label>
                  <Select value={companyProfile.size} onValueChange={(value) => setCompanyProfile({ ...companyProfile, size: value })}>
                    <SelectTrigger id="company-size">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10 empleados">1-10 empleados</SelectItem>
                      <SelectItem value="11-50 empleados">11-50 empleados</SelectItem>
                      <SelectItem value="51-200 empleados">51-200 empleados</SelectItem>
                      <SelectItem value="201-500 empleados">201-500 empleados</SelectItem>
                      <SelectItem value="500+ empleados">500+ empleados</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="company-location">Ubicación</Label>
                <Input
                  id="company-location"
                  value={companyProfile.location}
                  onChange={(e) => setCompanyProfile({ ...companyProfile, location: e.target.value })}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company-website">Sitio Web</Label>
                  <Input
                    id="company-website"
                    value={companyProfile.website}
                    onChange={(e) => setCompanyProfile({ ...companyProfile, website: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="company-phone">Teléfono</Label>
                  <Input
                    id="company-phone"
                    value={companyProfile.phone}
                    onChange={(e) => setCompanyProfile({ ...companyProfile, phone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="company-email">Email</Label>
                <Input
                  id="company-email"
                  type="email"
                  value={companyProfile.email}
                  onChange={(e) => setCompanyProfile({ ...companyProfile, email: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="company-description">Descripción</Label>
                <Textarea
                  id="company-description"
                  className="min-h-32"
                  value={companyProfile.description}
                  onChange={(e) => setCompanyProfile({ ...companyProfile, description: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditCompanyDialog(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSaveCompany}>
                Guardar Cambios
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return null;
}
