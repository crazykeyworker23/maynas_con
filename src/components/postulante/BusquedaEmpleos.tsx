import { useState } from "react";
import { Search, MapPin, Building2, Clock, Heart, DollarSign, User, ExternalLink, Bookmark, TrendingUp, CheckCircle2, Briefcase, X } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Textarea } from "../ui/textarea";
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

interface BusquedaEmpleosProps {
  onApply: (jobId: number, message: string) => void;
  appliedJobs: number[];
  savedJobs: number[];
  onToggleSave: (jobId: number) => void;
}

export function BusquedaEmpleos({ onApply, appliedJobs, savedJobs, onToggleSave }: BusquedaEmpleosProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [applyDialog, setApplyDialog] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [applicationMessage, setApplicationMessage] = useState("");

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
      description: "Buscamos un desarrollador full stack con experiencia en tecnologías modernas."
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
      description: "Gerente de ventas con experiencia en liderazgo de equipos."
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
      description: "Asistente administrativo para apoyo en gestión documental."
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
      description: "Ingeniero de software con experiencia en cloud computing."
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
      description: "Especialista en marketing digital para gestión de campañas."
    }
  ];

  const handleApply = (job: Job) => {
    if (appliedJobs.includes(job.id)) {
      toast.error("Ya te has postulado a esta oferta");
      return;
    }
    setSelectedJob(job);
    setApplicationMessage("");
    setApplyDialog(true);
  };

  const confirmApply = () => {
    if (!selectedJob) return;
    onApply(selectedJob.id, applicationMessage);
    toast.success("¡Postulación enviada!", {
      description: `Tu postulación a ${selectedJob.title} ha sido enviada.`
    });
    setApplyDialog(false);
    setSelectedJob(null);
    setApplicationMessage("");
  };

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Hero Section */}
        <div className="mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2">Encuentra Tu Próximo Empleo</h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Explora {filteredJobs.length} oportunidades laborales en la región amazónica
          </p>
        </div>

        {/* Search Section - Responsive */}
        <Card className="mb-6 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg sm:text-xl">Buscar Ofertas de Trabajo</CardTitle>
            <CardDescription className="text-sm">Utiliza los filtros para refinar tu búsqueda</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="sm:col-span-2 lg:col-span-1">
                <Label htmlFor="search" className="text-sm">Puesto o palabra clave</Label>
                <div className="relative mt-1.5">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    placeholder="Ej: Desarrollador..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="location" className="text-sm">Ubicación</Label>
                <div className="relative mt-1.5">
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
              <div>
                <Label htmlFor="type" className="text-sm">Tipo de empleo</Label>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger id="type" className="mt-1.5">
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
                  {filteredJobs.length} {filteredJobs.length === 1 ? 'resultado' : 'resultados'}
                </p>
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  <X className="w-4 h-4 mr-2" />
                  Limpiar
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Stats - Responsive Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="pt-4 sm:pt-6 text-center">
              <Briefcase className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-xl sm:text-2xl">{filteredJobs.length}</p>
              <p className="text-xs sm:text-sm text-gray-600">Disponibles</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="pt-4 sm:pt-6 text-center">
              <Bookmark className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 mx-auto mb-2" />
              <p className="text-xl sm:text-2xl">{savedJobs.length}</p>
              <p className="text-xs sm:text-sm text-gray-600">Guardadas</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="pt-4 sm:pt-6 text-center">
              <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-xl sm:text-2xl">{allJobs.length}</p>
              <p className="text-xs sm:text-sm text-gray-600">Total</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="pt-4 sm:pt-6 text-center">
              <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-xl sm:text-2xl">{appliedJobs.length}</p>
              <p className="text-xs sm:text-sm text-gray-600">Aplicadas</p>
            </CardContent>
          </Card>
        </div>

        {/* Results - Responsive Cards */}
        <div className="space-y-4">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white/80 backdrop-blur-sm group">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                    {/* Icon and Content */}
                    <div className="flex gap-3 sm:gap-4 flex-1 min-w-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center flex-shrink-0 group-hover:from-blue-200 group-hover:to-blue-100 transition-all">
                        <Building2 className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-start gap-2 mb-2">
                          <h3 className="text-base sm:text-lg group-hover:text-blue-600 transition-colors">{job.title}</h3>
                          <Badge variant="outline" className="text-xs">{job.type}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3 flex items-center gap-2">
                          <Building2 className="w-4 h-4 flex-shrink-0" />
                          <span className="truncate">{job.company}</span>
                        </p>
                        <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-3">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                            <span className="truncate">{job.location}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                            <span className="truncate">{job.salary}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                            {job.posted}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                            {job.applicants} postulantes
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {job.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions - Responsive */}
                    <div className="flex lg:flex-col gap-2 w-full lg:w-auto">
                      <Button 
                        className="flex-1 lg:flex-none bg-blue-600 hover:bg-blue-700"
                        onClick={() => handleApply(job)}
                        disabled={appliedJobs.includes(job.id)}
                        size="sm"
                      >
                        {appliedJobs.includes(job.id) ? "Ya Postulaste" : "Postular"}
                      </Button>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="icon"
                          className="h-9 w-9"
                          onClick={() => onToggleSave(job.id)}
                        >
                          <Heart className={`w-4 h-4 ${savedJobs.includes(job.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        </Button>
                        <Button variant="outline" size="icon" className="h-9 w-9">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="shadow-lg border-0">
              <CardContent className="py-16 text-center">
                <Search className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg sm:text-xl mb-2">No se encontraron resultados</h3>
                <p className="text-sm text-gray-600 mb-4">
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

      {/* Apply Dialog - Responsive */}
      <Dialog open={applyDialog} onOpenChange={setApplyDialog}>
        <DialogContent className="max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Postular a {selectedJob?.title}</DialogTitle>
            <DialogDescription className="text-sm">
              Completa tu postulación para {selectedJob?.company}
            </DialogDescription>
          </DialogHeader>
          {selectedJob && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base mb-1 truncate">{selectedJob.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">{selectedJob.company}</p>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">{selectedJob.location}</p>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="cover-letter" className="text-sm">Carta de Presentación (Opcional)</Label>
                <Textarea
                  id="cover-letter"
                  placeholder="Explica por qué eres el candidato ideal..."
                  className="min-h-24 sm:min-h-32 mt-2 text-sm"
                  value={applicationMessage}
                  onChange={(e) => setApplicationMessage(e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Una buena carta aumenta tus posibilidades
                </p>
              </div>
            </div>
          )}
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setApplyDialog(false)} className="w-full sm:w-auto">
              Cancelar
            </Button>
            <Button onClick={confirmApply} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">
              Enviar Postulación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
