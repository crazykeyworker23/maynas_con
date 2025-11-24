import { useState } from "react";
import { Search, MapPin, Briefcase, Building2, Clock, Heart, DollarSign, User, ExternalLink, Filter, X, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { RequireLoginDialog } from "./RequireLoginDialog";
import { LoginDialog } from "./LoginDialog";
import { RegisterDialog } from "./RegisterDialog";
import { toast } from "sonner@2.0.3";

interface BuscarEmpleoPageProps {
  onRegisterClick: (role: "postulante" | "empleador") => void;
  onLoginClick: (role: "postulante" | "empleador") => void;
  currentRole?: "postulante" | "empleador" | "administrador" | null;
  initialSearchTerm?: string;
  initialLocation?: string;
}

export function BuscarEmpleoPage({ 
  onRegisterClick, 
  onLoginClick,
  currentRole,
  initialSearchTerm = "", 
  initialLocation = "" 
}: BuscarEmpleoPageProps) {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [location, setLocation] = useState(initialLocation);
  const [showFilters, setShowFilters] = useState(false);
  const [requireLoginOpen, setRequireLoginOpen] = useState(false);
  const [selectedJobTitle, setSelectedJobTitle] = useState<string>("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  const allJobs = [
    {
      id: 1,
      title: "Desarrollador Full Stack",
      company: "Tech Solutions SAC",
      location: "Iquitos, Loreto",
      salary: "S/. 4,000 - 6,000",
      type: "Tiempo Completo",
      tags: ["React", "Node.js", "MongoDB"],
      posted: "Hace 2 días",
      applicants: 45,
      featured: true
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
      applicants: 32,
      featured: true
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
      applicants: 28,
      featured: false
    },
    {
      id: 4,
      title: "Diseñador Gráfico",
      company: "Agencia Creativa Maynas",
      location: "Iquitos, Loreto",
      salary: "S/. 2,500 - 3,500",
      type: "Medio Tiempo",
      tags: ["Adobe", "UI/UX", "Branding"],
      posted: "Hace 5 días",
      applicants: 18,
      featured: false
    },
    {
      id: 5,
      title: "Enfermera Profesional",
      company: "Clínica Amazónica",
      location: "Iquitos, Loreto",
      salary: "S/. 3,000 - 4,000",
      type: "Tiempo Completo",
      tags: ["Salud", "Enfermería", "Urgencias"],
      posted: "Hace 1 semana",
      applicants: 52,
      featured: false
    },
    {
      id: 6,
      title: "Ingeniero Civil",
      company: "Constructora Loreto SAC",
      location: "Iquitos, Loreto",
      salary: "S/. 4,500 - 6,500",
      type: "Tiempo Completo",
      tags: ["Construcción", "AutoCAD", "Supervisión"],
      posted: "Hace 4 días",
      applicants: 23,
      featured: true
    },
    {
      id: 7,
      title: "Profesor de Inglés",
      company: "Instituto Bilingüe Amazonas",
      location: "Iquitos, Loreto",
      salary: "S/. 2,000 - 3,000",
      type: "Medio Tiempo",
      tags: ["Educación", "Inglés", "Cambridge"],
      posted: "Hace 2 días",
      applicants: 15,
      featured: false
    },
    {
      id: 8,
      title: "Analista de Marketing Digital",
      company: "Marketing Pro Selva",
      location: "Iquitos, Loreto",
      salary: "S/. 3,000 - 4,500",
      type: "Tiempo Completo",
      tags: ["SEO", "Google Ads", "Redes Sociales"],
      posted: "Hace 6 días",
      applicants: 38,
      featured: false
    }
  ];

  const filteredJobs = allJobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    job.location.toLowerCase().includes(location.toLowerCase())
  );

  const categories = [
    { name: "Tecnología", count: 12 },
    { name: "Contabilidad", count: 8 },
    { name: "Ventas", count: 15 },
    { name: "Salud", count: 10 },
    { name: "Ingeniería", count: 7 },
    { name: "Educación", count: 9 },
    { name: "Marketing", count: 11 },
    { name: "Administración", count: 14 }
  ];

  const handleApply = (jobTitle: string) => {
    // Si el usuario no ha iniciado sesión como postulante
    if (currentRole !== "postulante") {
      setSelectedJobTitle(jobTitle);
      setRequireLoginOpen(true);
      return;
    }
    
    // Si ya es postulante, procesar la postulación
    toast.success("Postulación enviada", {
      description: `Has postulado exitosamente a ${jobTitle}`
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl mb-4">
              Encuentra Tu Próximo Empleo
            </h1>
            <p className="text-lg text-blue-100 mb-8">
              Explora {filteredJobs.length} oportunidades laborales en la Amazonía Peruana
            </p>

            {/* Search Bar */}
            <Card className="shadow-xl">
              <CardContent className="p-4">
                <div className="grid md:grid-cols-[1fr_auto_auto] gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input 
                      placeholder="Cargo, empresa o palabra clave" 
                      className="pl-10 border-0 focus-visible:ring-1"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input 
                      placeholder="Ciudad o región" 
                      className="pl-10 border-0 focus-visible:ring-1"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Buscar
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-wrap gap-2 justify-center mt-6">
              <span className="text-sm text-blue-100">Búsquedas populares:</span>
              {["Vendedor", "Contador", "Desarrollador", "Enfermera", "Ingeniero"].map((tag) => (
                <button 
                  key={tag} 
                  className="text-sm text-white hover:text-blue-200 underline underline-offset-2 transition-colors"
                  onClick={() => setSearchTerm(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-6">
          {/* Sidebar Filters */}
          <aside className="hidden lg:block">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Filtros</span>
                  <Button variant="ghost" size="sm" onClick={() => setShowFilters(!showFilters)}>
                    <X className="w-4 h-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Tipo de Empleo */}
                <div>
                  <h3 className="text-sm mb-3">Tipo de Empleo</h3>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <Checkbox id="fulltime" />
                      <Label htmlFor="fulltime" className="ml-2 text-sm">
                        Tiempo Completo
                      </Label>
                    </div>
                    <div className="flex items-center">
                      <Checkbox id="parttime" />
                      <Label htmlFor="parttime" className="ml-2 text-sm">
                        Medio Tiempo
                      </Label>
                    </div>
                    <div className="flex items-center">
                      <Checkbox id="freelance" />
                      <Label htmlFor="freelance" className="ml-2 text-sm">
                        Freelance
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Categorías */}
                <div>
                  <h3 className="text-sm mb-3">Categorías</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {categories.map((category) => (
                      <div key={category.name} className="flex items-center justify-between py-1">
                        <div className="flex items-center">
                          <Checkbox id={category.name} />
                          <Label htmlFor={category.name} className="ml-2 text-sm">
                            {category.name}
                          </Label>
                        </div>
                        <span className="text-xs text-gray-500">({category.count})</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rango Salarial */}
                <div>
                  <h3 className="text-sm mb-3">Rango Salarial</h3>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">S/. 1,000 - 2,000</SelectItem>
                      <SelectItem value="2">S/. 2,000 - 3,500</SelectItem>
                      <SelectItem value="3">S/. 3,500 - 5,000</SelectItem>
                      <SelectItem value="4">S/. 5,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Job Listings */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl mb-1">Ofertas de Trabajo</h2>
                <p className="text-gray-600">{filteredJobs.length} oportunidades encontradas</p>
              </div>
              <Button variant="outline" className="lg:hidden" onClick={() => setShowFilters(!showFilters)}>
                <Filter className="w-4 h-4 mr-2" />
                Filtros
              </Button>
            </div>

            {/* Featured Jobs */}
            {filteredJobs.some(j => j.featured) && (
              <div className="mb-8">
                <h3 className="text-lg mb-4 flex items-center gap-2">
                  <Badge className="bg-yellow-100 text-yellow-800">Destacadas</Badge>
                  Ofertas Recomendadas
                </h3>
                <div className="space-y-4">
                  {filteredJobs.filter(j => j.featured).map((job) => (
                    <Card key={job.id} className="hover:shadow-lg transition-all hover:border-blue-300 cursor-pointer group border-2 border-yellow-200 bg-yellow-50/30">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-start gap-4">
                              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center flex-shrink-0">
                                <Building2 className="w-7 h-7 text-blue-600" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-start gap-2 mb-1">
                                  <h3 className="text-lg group-hover:text-blue-600 transition-colors">{job.title}</h3>
                                  <Badge variant="outline">{job.type}</Badge>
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
                                    <Badge key={tag} variant="secondary" className="bg-blue-50 text-blue-700">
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
                              onClick={() => handleApply(job.title)}
                            >
                              Postular
                            </Button>
                            <div className="flex gap-2">
                              <Button variant="outline" size="icon">
                                <Heart className="w-4 h-4" />
                              </Button>
                              <Button variant="outline" size="icon">
                                <ExternalLink className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* All Jobs */}
            <div className="space-y-4">
              {filteredJobs.filter(j => !j.featured).map((job) => (
                <Card key={job.id} className="hover:shadow-lg transition-all hover:border-blue-300 cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center flex-shrink-0">
                            <Building2 className="w-7 h-7 text-gray-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start gap-2 mb-1">
                              <h3 className="text-lg group-hover:text-blue-600 transition-colors">{job.title}</h3>
                              <Badge variant="outline">{job.type}</Badge>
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
                                <Badge key={tag} variant="secondary">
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
                          onClick={() => handleApply(job.title)}
                        >
                          Postular
                        </Button>
                        <div className="flex gap-2">
                          <Button variant="outline" size="icon">
                            <Heart className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="icon">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl mb-2">No se encontraron ofertas</h3>
                  <p className="text-gray-600 mb-6">
                    Intenta ajustar tus filtros de búsqueda
                  </p>
                  <Button variant="outline" onClick={() => {
                    setSearchTerm("");
                    setLocation("");
                  }}>
                    Limpiar Filtros
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">¿Listo para Postular?</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Crea tu cuenta gratuita y accede a todas las funciones de la plataforma
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-blue-50" 
            onClick={() => setRegisterOpen(true)}
          >
            Crear Cuenta Gratis
          </Button>
        </div>
      </section>

      {/* Require Login Dialog */}
      <RequireLoginDialog
        open={requireLoginOpen}
        onOpenChange={setRequireLoginOpen}
        onLogin={() => setLoginOpen(true)}
        onRegister={() => setRegisterOpen(true)}
        jobTitle={selectedJobTitle}
      />

      {/* Login Dialog */}
      <LoginDialog
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onLogin={(role) => {
          setLoginOpen(false);
          onLoginClick(role);
        }}
        onSwitchToRegister={() => {
          setLoginOpen(false);
          setRegisterOpen(true);
        }}
      />

      {/* Register Dialog */}
      <RegisterDialog
        open={registerOpen}
        onOpenChange={setRegisterOpen}
        onRegister={(role) => {
          setRegisterOpen(false);
          onRegisterClick(role);
        }}
        onSwitchToLogin={() => {
          setRegisterOpen(false);
          setLoginOpen(true);
        }}
        preselectedRole="postulante"
      />
    </div>
  );
}
