import { useState } from "react";
import { Search, MapPin, Briefcase, Building2, Clock, Heart, User, Download, Eye, X, Bookmark, ExternalLink, DollarSign, TrendingUp, CheckCircle2, Trash2, Edit, FileText, Mail, Phone, MapPinIcon, GraduationCap, Award } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Progress } from "./ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { CVBuilder } from "./CVBuilder";
import { toast } from "sonner@2.0.3";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  tags: string[];
  posted: string;
  applicants: number;
  description?: string;
}

interface Application {
  id: number;
  jobId: number;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: "En revisión" | "Entrevista programada" | "Rechazado" | "Aceptado";
  statusColor: string;
}

interface PostulanteDashboardProps {
  currentView: "busqueda" | "postulaciones" | "perfil" | "cv";
}

export function PostulanteDashboard({ currentView }: PostulanteDashboardProps) {
  // Estados para búsqueda y filtros
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [savedJobs, setSavedJobs] = useState<number[]>([2, 5]);

  // Estados para postulaciones
  const [applications, setApplications] = useState<Application[]>([
    { id: 1, jobId: 1, jobTitle: "Desarrollador Full Stack", company: "Tech Solutions SAC", appliedDate: "15 Oct 2025", status: "En revisión", statusColor: "bg-yellow-100 text-yellow-800" },
    { id: 2, jobId: 2, jobTitle: "Contador Senior", company: "Consultoría Amazónica", appliedDate: "20 Oct 2025", status: "Entrevista programada", statusColor: "bg-green-100 text-green-800" },
    { id: 3, jobId: 3, jobTitle: "Gerente de Ventas", company: "Comercial del Oriente", appliedDate: "10 Oct 2025", status: "Rechazado", statusColor: "bg-red-100 text-red-800" },
  ]);

  // Estados para perfil
  const [profileData, setProfileData] = useState({
    name: "Juan Pérez",
    email: "juan.perez@email.com",
    phone: "+51 965 123 456",
    location: "Iquitos, Loreto",
    about: "Profesional con más de 5 años de experiencia en desarrollo de software y tecnologías web. Apasionado por crear soluciones innovadoras que generen impacto positivo.",
    skills: ["JavaScript", "React", "Node.js", "Python", "SQL"],
    experience: "5 años",
    education: "Ingeniería de Sistemas - UNAP"
  });

  // Estados para diálogos
  const [applyDialog, setApplyDialog] = useState(false);
  const [withdrawDialog, setWithdrawDialog] = useState(false);
  const [editProfileDialog, setEditProfileDialog] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [applicationMessage, setApplicationMessage] = useState("");

  // Datos de trabajos
  const allJobs: Job[] = [
    {
      id: 1,
      title: "Desarrollador Full Stack",
      company: "Tech Solutions SAC",
      location: "Iquitos, Loreto",
      salary: "S/. 4,000 - 6,000",
      type: "Tiempo Completo",
      tags: ["React", "Node.js", "MongoDB"],
      posted: "Hace 2 días",
      applicants: 15,
      description: "Buscamos un desarrollador full stack con experiencia en tecnologías modernas para unirse a nuestro equipo de desarrollo."
    },
    {
      id: 2,
      title: "Contador Senior",
      company: "Consultoría Amazónica",
      location: "Iquitos, Loreto",
      salary: "S/. 3,500 - 5,000",
      type: "Tiempo Completo",
      tags: ["Contabilidad", "SUNAT", "Excel"],
      posted: "Hace 1 día",
      applicants: 8,
      description: "Contador senior para gestión contable integral y asesoría tributaria."
    },
    {
      id: 3,
      title: "Gerente de Ventas",
      company: "Comercial del Oriente",
      location: "Iquitos, Loreto",
      salary: "S/. 5,000 - 7,500",
      type: "Tiempo Completo",
      tags: ["Ventas", "Liderazgo", "B2B"],
      posted: "Hace 3 días",
      applicants: 23,
      description: "Gerente de ventas con experiencia en liderazgo de equipos y ventas B2B."
    },
    {
      id: 4,
      title: "Diseñador UX/UI",
      company: "Digital Amazonia",
      location: "Iquitos, Loreto",
      salary: "S/. 3,000 - 4,500",
      type: "Medio Tiempo",
      tags: ["Figma", "Adobe XD", "UI Design"],
      posted: "Hace 5 días",
      applicants: 12,
      description: "Diseñador UX/UI creativo para proyectos digitales innovadores."
    },
    {
      id: 5,
      title: "Asistente Administrativo",
      company: "Grupo Empresarial Norte",
      location: "Iquitos, Loreto",
      salary: "S/. 1,500 - 2,000",
      type: "Tiempo Completo",
      tags: ["Office", "Atención", "Organización"],
      posted: "Hace 1 semana",
      applicants: 34,
      description: "Asistente administrativo para apoyo en gestión documental y atención al cliente."
    },
    {
      id: 6,
      title: "Ingeniero de Software",
      company: "Innovation Labs",
      location: "Iquitos, Loreto",
      salary: "S/. 5,000 - 8,000",
      type: "Tiempo Completo",
      tags: ["Python", "AWS", "Docker"],
      posted: "Hace 2 días",
      applicants: 19,
      description: "Ingeniero de software con experiencia en cloud computing y containerización."
    },
    {
      id: 7,
      title: "Marketing Digital Specialist",
      company: "Agencia Creativa Perú",
      location: "Iquitos, Loreto",
      salary: "S/. 2,500 - 4,000",
      type: "Tiempo Completo",
      tags: ["SEO", "Google Ads", "Redes Sociales"],
      posted: "Hace 4 días",
      applicants: 21,
      description: "Especialista en marketing digital para gestión de campañas y redes sociales."
    }
  ];

  // Funciones de postulación
  const handleApply = (job: Job) => {
    // Verificar si ya se postuló
    if (applications.some(app => app.jobId === job.id)) {
      toast.error("Ya te has postulado a esta oferta", {
        description: "Puedes ver el estado de tu postulación en 'Mis Postulaciones'"
      });
      return;
    }
    setSelectedJob(job);
    setApplicationMessage("");
    setApplyDialog(true);
  };

  const confirmApply = () => {
    if (!selectedJob) return;

    const newApplication: Application = {
      id: applications.length + 1,
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      company: selectedJob.company,
      appliedDate: new Date().toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: "En revisión",
      statusColor: "bg-yellow-100 text-yellow-800"
    };

    setApplications([newApplication, ...applications]);
    toast.success("¡Postulación enviada exitosamente!", {
      description: `Tu postulación a ${selectedJob.title} ha sido enviada correctamente.`
    });
    setApplyDialog(false);
    setSelectedJob(null);
    setApplicationMessage("");
  };

  const handleWithdraw = (application: Application) => {
    setSelectedApplication(application);
    setWithdrawDialog(true);
  };

  const confirmWithdraw = () => {
    if (!selectedApplication) return;

    setApplications(applications.filter(app => app.id !== selectedApplication.id));
    toast.success("Postulación retirada", {
      description: `Has retirado tu postulación a ${selectedApplication.jobTitle}`
    });
    setWithdrawDialog(false);
    setSelectedApplication(null);
  };

  // Funciones de trabajos guardados
  const toggleSaveJob = (jobId: number) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
      toast.success("Trabajo removido de guardados");
    } else {
      setSavedJobs([...savedJobs, jobId]);
      toast.success("Trabajo guardado exitosamente");
    }
  };

  // Funciones de perfil
  const handleEditProfile = () => {
    setEditProfileDialog(true);
  };

  const handleSaveProfile = () => {
    toast.success("Perfil actualizado", {
      description: "Tus datos han sido actualizados correctamente"
    });
    setEditProfileDialog(false);
  };

  const handleAddSkill = (skill: string) => {
    if (skill && !profileData.skills.includes(skill)) {
      setProfileData({
        ...profileData,
        skills: [...profileData.skills, skill]
      });
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setProfileData({
      ...profileData,
      skills: profileData.skills.filter(s => s !== skill)
    });
  };

  // Filtros
  const filteredJobs = allJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLocation = locationFilter === "" || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType = typeFilter === "all" || job.type === typeFilter;
    
    return matchesSearch && matchesLocation && matchesType;
  });

  const clearFilters = () => {
    setSearchQuery("");
    setLocationFilter("");
    setTypeFilter("all");
  };

  const hasActiveFilters = searchQuery !== "" || locationFilter !== "" || typeFilter !== "all";

  // Vista de Búsqueda
  if (currentView === "busqueda") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Hero Section */}
          <div className="mb-8">
            <h1 className="text-3xl mb-2">Encuentra Tu Próximo Empleo</h1>
            <p className="text-gray-600">
              Explora {filteredJobs.length} oportunidades laborales en la región amazónica
            </p>
          </div>

          {/* Search Section */}
          <Card className="mb-6 shadow-lg">
            <CardHeader className="pb-4">
              <CardTitle>Buscar Ofertas de Trabajo</CardTitle>
              <CardDescription>Utiliza los filtros para refinar tu búsqueda</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <Label htmlFor="search">Puesto, empresa o palabra clave</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="search"
                      placeholder="Ej: Desarrollador, Marketing..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
                <div className="md:col-span-1">
                  <Label htmlFor="location">Ubicación</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="location"
                      placeholder="Ciudad o región"
                      className="pl-10"
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                    />
                  </div>
                </div>
                <div className="md:col-span-1">
                  <Label htmlFor="type">Tipo de empleo</Label>
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger id="type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="Tiempo Completo">Tiempo Completo</SelectItem>
                      <SelectItem value="Medio Tiempo">Medio Tiempo</SelectItem>
                      <SelectItem value="Por Contrato">Por Contrato</SelectItem>
                      <SelectItem value="Prácticas">Prácticas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {hasActiveFilters && (
                <div className="flex items-center justify-between pt-2">
                  <p className="text-sm text-gray-600">
                    Se encontraron {filteredJobs.length} {filteredJobs.length === 1 ? 'resultado' : 'resultados'}
                  </p>
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="w-4 h-4 mr-2" />
                    Limpiar filtros
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <Briefcase className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl">{filteredJobs.length}</p>
                <p className="text-sm text-gray-600">Ofertas Disponibles</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <Bookmark className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl">{savedJobs.length}</p>
                <p className="text-sm text-gray-600">Guardadas</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl">{allJobs.length}</p>
                <p className="text-sm text-gray-600">Total Ofertas</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <CheckCircle2 className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <p className="text-2xl">{applications.length}</p>
                <p className="text-sm text-gray-600">Postulaciones</p>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <Card key={job.id} className="hover:shadow-lg transition-all hover:border-blue-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center flex-shrink-0 group-hover:from-blue-200 group-hover:to-blue-100 transition-all">
                            <Building2 className="w-7 h-7 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start gap-2 mb-1">
                              <h3 className="text-lg group-hover:text-blue-600 transition-colors">{job.title}</h3>
                              <Badge variant="outline" className="ml-auto">{job.type}</Badge>
                            </div>
                            <p className="text-gray-600 mb-3 flex items-center gap-2">
                              <Building2 className="w-4 h-4" />
                              {job.company}
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {job.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <DollarSign className="w-4 h-4" />
                                {job.salary}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {job.posted}
                              </span>
                              <span className="flex items-center gap-1">
                                <User className="w-4 h-4" />
                                {job.applicants} postulantes
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {job.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 ml-4">
                        <Button 
                          className="bg-blue-600 hover:bg-blue-700"
                          onClick={() => handleApply(job)}
                          disabled={applications.some(app => app.jobId === job.id)}
                        >
                          {applications.some(app => app.jobId === job.id) ? "Ya Postulaste" : "Postular Ahora"}
                        </Button>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => toggleSaveJob(job.id)}
                          >
                            <Heart className={`w-4 h-4 ${savedJobs.includes(job.id) ? 'fill-red-500 text-red-500' : ''}`} />
                          </Button>
                          <Button variant="outline" size="icon">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg mb-2">No se encontraron resultados</h3>
                  <p className="text-gray-600 mb-4">
                    Intenta ajustar tus filtros de búsqueda
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Limpiar filtros
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Apply Dialog */}
        <Dialog open={applyDialog} onOpenChange={setApplyDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Postular a {selectedJob?.title}</DialogTitle>
              <DialogDescription>
                Completa tu postulación para {selectedJob?.company}
              </DialogDescription>
            </DialogHeader>
            {selectedJob && (
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1">{selectedJob.title}</h3>
                      <p className="text-sm text-gray-600">{selectedJob.company}</p>
                      <p className="text-sm text-gray-600">{selectedJob.location}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="cover-letter">Carta de Presentación (Opcional)</Label>
                  <Textarea
                    id="cover-letter"
                    placeholder="Explica por qué eres el candidato ideal para este puesto..."
                    className="min-h-32 mt-2"
                    value={applicationMessage}
                    onChange={(e) => setApplicationMessage(e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Una buena carta de presentación aumenta tus posibilidades de ser seleccionado
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-sm mb-2">Tu información de contacto:</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>📧 {profileData.email}</p>
                    <p>📱 {profileData.phone}</p>
                    <p>📍 {profileData.location}</p>
                  </div>
                  <Button variant="link" size="sm" className="mt-2 p-0" onClick={() => setApplyDialog(false)}>
                    Editar mi perfil →
                  </Button>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setApplyDialog(false)}>
                Cancelar
              </Button>
              <Button onClick={confirmApply} className="bg-blue-600 hover:bg-blue-700">
                Enviar Postulación
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Vista de Postulaciones
  if (currentView === "postulaciones") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <h1 className="text-3xl mb-2">Mis Postulaciones</h1>
            <p className="text-gray-600">Gestiona y da seguimiento a tus postulaciones</p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-2">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-2xl">{applications.length}</p>
                <p className="text-sm text-gray-600">Total Postulaciones</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
                <p className="text-2xl">{applications.filter(a => a.status === "En revisión").length}</p>
                <p className="text-sm text-gray-600">En Revisión</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-2xl">{applications.filter(a => a.status === "Entrevista programada").length}</p>
                <p className="text-sm text-gray-600">Entrevistas</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-2">
                  <X className="w-6 h-6 text-red-600" />
                </div>
                <p className="text-2xl">{applications.filter(a => a.status === "Rechazado").length}</p>
                <p className="text-sm text-gray-600">Rechazadas</p>
              </CardContent>
            </Card>
          </div>

          {/* Applications List */}
          <div className="space-y-4">
            {applications.length > 0 ? (
              applications.map((application) => (
                <Card key={application.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center flex-shrink-0">
                            <Building2 className="w-7 h-7 text-purple-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-lg">{application.jobTitle}</h3>
                              <Badge className={application.statusColor}>
                                {application.status}
                              </Badge>
                            </div>
                            <p className="text-gray-600 mb-2">{application.company}</p>
                            <p className="text-sm text-gray-500">
                              Postulado el {application.appliedDate}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          Ver Detalles
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleWithdraw(application)}
                          disabled={application.status === "Rechazado"}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Retirar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="py-16 text-center">
                  <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg mb-2">No tienes postulaciones</h3>
                  <p className="text-gray-600 mb-4">
                    Comienza a buscar ofertas de trabajo y postúlate
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Withdraw Dialog */}
        <Dialog open={withdrawDialog} onOpenChange={setWithdrawDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Retirar Postulación</DialogTitle>
              <DialogDescription>
                ¿Estás seguro de que deseas retirar esta postulación?
              </DialogDescription>
            </DialogHeader>
            {selectedApplication && (
              <div className="py-4">
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm mb-1">{selectedApplication.jobTitle}</p>
                  <p className="text-xs text-gray-500">{selectedApplication.company}</p>
                  <p className="text-xs text-gray-500 mt-2">Postulado: {selectedApplication.appliedDate}</p>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setWithdrawDialog(false)}>
                Cancelar
              </Button>
              <Button variant="destructive" onClick={confirmWithdraw}>
                Retirar Postulación
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Vista de Perfil
  if (currentView === "perfil") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-4xl">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2">Mi Perfil</h1>
              <p className="text-gray-600">Administra tu información personal y profesional</p>
            </div>
            <Button onClick={handleEditProfile}>
              <Edit className="w-4 h-4 mr-2" />
              Editar Perfil
            </Button>
          </div>

          {/* Profile Card */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-3xl flex-shrink-0">
                  {profileData.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl mb-2">{profileData.name}</h2>
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {profileData.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {profileData.phone}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPinIcon className="w-4 h-4" />
                      {profileData.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      {profileData.experience} de experiencia
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* About */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Sobre Mí</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{profileData.about}</p>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Habilidades</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm">
                    <Award className="w-3 h-3 mr-1" />
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card>
            <CardHeader>
              <CardTitle>Educación</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm">{profileData.education}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Edit Profile Dialog */}
        <Dialog open={editProfileDialog} onOpenChange={setEditProfileDialog}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Editar Perfil</DialogTitle>
              <DialogDescription>
                Actualiza tu información personal y profesional
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-name">Nombre Completo</Label>
                <Input
                  id="edit-name"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-email">Email</Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-phone">Teléfono</Label>
                  <Input
                    id="edit-phone"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit-location">Ubicación</Label>
                <Input
                  id="edit-location"
                  value={profileData.location}
                  onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-experience">Años de Experiencia</Label>
                <Input
                  id="edit-experience"
                  value={profileData.experience}
                  onChange={(e) => setProfileData({ ...profileData, experience: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-education">Educación</Label>
                <Input
                  id="edit-education"
                  value={profileData.education}
                  onChange={(e) => setProfileData({ ...profileData, education: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-about">Sobre Mí</Label>
                <Textarea
                  id="edit-about"
                  className="min-h-32"
                  value={profileData.about}
                  onChange={(e) => setProfileData({ ...profileData, about: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditProfileDialog(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSaveProfile}>
                Guardar Cambios
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Vista de CV
  if (currentView === "cv") {
    return <CVBuilder />;
  }

  return null;
}
