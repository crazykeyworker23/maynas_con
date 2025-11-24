import { useState } from "react";
import { Search, MapPin, Briefcase, Users, TrendingUp, Shield, Award, Building2, Star, Quote } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { RegisterDialog } from "./RegisterDialog";
import { LoginDialog } from "./LoginDialog";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { RequireLoginDialog } from "./RequireLoginDialog";
import { toast } from "sonner@2.0.3";

interface LandingPageProps {
  onRoleSelect: (role: "postulante" | "empleador") => void;
  onNavigate?: (page: string, params?: { term?: string; location?: string }) => void;
  currentRole?: "postulante" | "empleador" | "administrador" | null;
}

export function LandingPage({ onRoleSelect, onNavigate, currentRole }: LandingPageProps) {
  const [registerOpen, setRegisterOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [preselectedRole, setPreselectedRole] = useState<"postulante" | "empleador">("postulante");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [requireLoginOpen, setRequireLoginOpen] = useState(false);
  const [selectedJobTitle, setSelectedJobTitle] = useState<string>("");

  const handleRoleCardClick = (role: "postulante" | "empleador") => {
    setPreselectedRole(role);
    setRegisterOpen(true);
  };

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

  const featuredJobs = [
    {
      id: 1,
      title: "Desarrollador Full Stack",
      company: "Tech Solutions SAC",
      location: "Iquitos, Loreto",
      salary: "S/. 4,000 - 6,000",
      type: "Tiempo Completo",
      tags: ["React", "Node.js", "MongoDB"],
      posted: "Hace 2 días"
    },
    {
      id: 2,
      title: "Contador Senior",
      company: "Consultoría Amazónica",
      location: "Iquitos, Loreto",
      salary: "S/. 3,500 - 5,000",
      type: "Tiempo Completo",
      tags: ["Contabilidad", "SUNAT", "Excel"],
      posted: "Hace 1 día"
    },
    {
      id: 3,
      title: "Gerente de Ventas",
      company: "Comercial del Oriente",
      location: "Iquitos, Loreto",
      salary: "S/. 5,000 - 7,500",
      type: "Tiempo Completo",
      tags: ["Ventas", "Liderazgo", "B2B"],
      posted: "Hace 3 días"
    },
    {
      id: 4,
      title: "Diseñador Gráfico",
      company: "Agencia Creativa Maynas",
      location: "Iquitos, Loreto",
      salary: "S/. 2,500 - 3,500",
      type: "Medio Tiempo",
      tags: ["Adobe", "UI/UX", "Branding"],
      posted: "Hace 5 días"
    }
  ];

  const stats = [
    { icon: Briefcase, value: "2,500+", label: "Ofertas Activas" },
    { icon: Users, value: "15,000+", label: "Profesionales" },
    { icon: Building2, value: "800+", label: "Empresas" },
    { icon: TrendingUp, value: "92%", label: "Tasa de Éxito" }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <Badge className="bg-blue-500/20 text-white border-white/20 px-4 py-1">
                  La Plataforma de Empleo de la Amazonía
                </Badge>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl">
                Conectando <span className="text-blue-200">Talento</span> con <span className="text-blue-200">Oportunidades</span>
              </h1>
              <p className="text-lg text-blue-100">
                Encuentra tu próximo empleo o contrata al mejor talento de la región amazónica. 
                Más de 2,500 ofertas esperando por ti.
              </p>
              
              {/* Buscador de Empleos */}
              <div className="bg-white rounded-xl p-5 shadow-2xl border border-gray-100">
                <div className="space-y-3">
                  {/* Campo de búsqueda principal */}
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none z-10" />
                    <Input 
                      placeholder="Cargo, empresa o palabra clave" 
                      className="pl-12 h-12 border border-gray-200 focus-visible:ring-2 focus-visible:ring-blue-500 text-gray-900 placeholder:text-gray-500 bg-gray-50 hover:bg-white transition-colors"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          onNavigate?.("buscar-empleo", { term: searchTerm, location: searchLocation });
                        }
                      }}
                    />
                  </div>

                  {/* Selector de ubicación y botón de búsqueda */}
                  <div className="grid sm:grid-cols-[1fr_auto] gap-3">
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none z-10" />
                      <select
                        className="w-full h-12 pl-12 pr-4 border border-gray-200 rounded-md focus-visible:ring-2 focus-visible:ring-blue-500 text-gray-900 bg-gray-50 hover:bg-white cursor-pointer appearance-none transition-colors"
                        value={searchLocation}
                        onChange={(e) => setSearchLocation(e.target.value)}
                      >
                        <option value="">Todas las ubicaciones</option>
                        <option value="Iquitos">Iquitos</option>
                        <option value="Yurimaguas">Yurimaguas</option>
                        <option value="Nauta">Nauta</option>
                        <option value="Requena">Requena</option>
                        <option value="Contamana">Contamana</option>
                        <option value="Caballococha">Caballococha</option>
                        <option value="Pucallpa">Pucallpa</option>
                        <option value="Tarapoto">Tarapoto</option>
                      </select>
                      {/* Flecha del select */}
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                    
                    <Button 
                      size="lg" 
                      className="bg-blue-600 hover:bg-blue-700 h-12 px-8 shadow-md hover:shadow-lg transition-all whitespace-nowrap"
                      onClick={() => onNavigate?.("buscar-empleo", { term: searchTerm, location: searchLocation })}
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Buscar Empleo
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-blue-100">Búsquedas populares:</span>
                {["Vendedor", "Contador", "Desarrollador", "Administrador", "Enfermera"].map((tag) => (
                  <button 
                    key={tag} 
                    className="text-sm text-white hover:text-blue-200 underline underline-offset-2 transition-colors"
                    onClick={() => {
                      onNavigate?.("buscar-empleo", { term: tag, location: "" });
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden md:block relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1683770997177-0603bd44d070?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBvZmZpY2UlMjB0ZWFtfGVufDF8fHx8MTc2MTg1ODYxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Professional team"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-b bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 mb-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl">Ofertas Destacadas</h2>
              <p className="text-gray-600 mt-2">Descubre las mejores oportunidades laborales</p>
            </div>
            <Button variant="outline" onClick={() => onNavigate?.("buscar-empleo")}>
              Ver Todas
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featuredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1">{job.title}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        {job.company}
                      </CardDescription>
                    </div>
                    <Badge variant="secondary">{job.type}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="text-gray-900">{job.salary}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm text-gray-500">{job.posted}</span>
                      <Button 
                        variant="ghost"
                        onClick={() => handleApply(job.title)}
                      >
                        Postular
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Role Selection CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-3">¿Cómo Quieres Usar Maynas Conecta?</h2>
            <p className="text-gray-600">Selecciona la opción que mejor se adapte a tus necesidades</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-xl transition-shadow border-2 hover:border-blue-500">
              <CardHeader className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mx-auto mb-4">
                  <Users className="w-8 h-8" />
                </div>
                <CardTitle>👤 Postulante</CardTitle>
                <CardDescription>Busca empleo y desarrolla tu carrera</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  El postulante es la persona que busca empleo y desea formar parte de una organización. 
                  Dentro de la plataforma, puede crear su perfil profesional, registrar su información académica y laboral, 
                  y mostrar sus habilidades más destacadas.
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  Además, tiene la posibilidad de explorar las ofertas publicadas por las empresas, postular a las que se 
                  ajusten a su perfil y hacer seguimiento al estado de cada solicitud. Así, el postulante accede a un proceso 
                  de búsqueda laboral más organizado, accesible y enfocado en sus objetivos profesionales.
                </p>
                <Button className="w-full mt-2" onClick={() => handleRoleCardClick("postulante")}>Comenzar</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-2 hover:border-green-500">
              <CardHeader className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mx-auto mb-4">
                  <Building2 className="w-8 h-8" />
                </div>
                <CardTitle>💼 Empleador</CardTitle>
                <CardDescription>Encuentra el talento ideal para tu empresa</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  El empleador es la entidad o negocio encargado de ofrecer oportunidades laborales dentro de la plataforma. 
                  Su función principal es conectar con personas calificadas que puedan cubrir los puestos que la organización necesita.
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  A través de su perfil empresarial, puede publicar vacantes, definir requisitos, revisar postulaciones y llevar 
                  un control ordenado de los procesos de selección. De esta manera, mantiene una gestión eficiente y transparente 
                  de su talento humano dentro del sistema.
                </p>
                <Button className="w-full mt-2 bg-green-600 hover:bg-green-700" onClick={() => handleRoleCardClick("empleador")}>Comenzar</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-3">¿Por Qué Elegir Maynas Conecta?</h2>
            <p className="text-gray-600">La mejor plataforma de empleo de la región</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl mb-2">Seguro y Confiable</h3>
              <p className="text-gray-600">
                Todas las ofertas y empresas son verificadas por nuestro equipo
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl mb-2">Oportunidades de Calidad</h3>
              <p className="text-gray-600">
                Trabajamos con las mejores empresas de la región amazónica
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 text-purple-600 mb-4">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-xl mb-2">Fácil de Usar</h3>
              <p className="text-gray-600">
                Interfaz intuitiva que te ayuda a encontrar empleo rápidamente
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-3">Lo Que Dicen Nuestros Usuarios</h2>
            <p className="text-gray-600">Historias de éxito de nuestra comunidad</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="relative">
              <CardContent className="pt-6">
                <Quote className="w-10 h-10 text-blue-200 mb-4" />
                <p className="text-gray-600 mb-6">
                  "Encontré mi trabajo ideal en menos de una semana. La plataforma es muy fácil de usar y las ofertas son de calidad."
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-blue-100 text-blue-600">MG</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm">María García</p>
                    <p className="text-xs text-gray-500">Desarrolladora Full Stack</p>
                  </div>
                </div>
                <div className="flex gap-1 mt-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="relative">
              <CardContent className="pt-6">
                <Quote className="w-10 h-10 text-green-200 mb-4" />
                <p className="text-gray-600 mb-6">
                  "Como empleador, he encontrado candidatos excelentes. El sistema de filtrado es muy eficiente y ahorra tiempo."
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-green-100 text-green-600">TS</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm">Tech Solutions SAC</p>
                    <p className="text-xs text-gray-500">Empresa de Tecnología</p>
                  </div>
                </div>
                <div className="flex gap-1 mt-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="relative">
              <CardContent className="pt-6">
                <Quote className="w-10 h-10 text-purple-200 mb-4" />
                <p className="text-gray-600 mb-6">
                  "Excelente plataforma regional. Me ayudó a conectar con empresas locales que valoran el talento amazónico."
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-purple-100 text-purple-600">CM</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm">Carlos Mendoza</p>
                    <p className="text-xs text-gray-500">Contador Senior</p>
                  </div>
                </div>
                <div className="flex gap-1 mt-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">
            ¿Listo Para Dar el Siguiente Paso?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Únete a miles de profesionales y empresas que ya están usando Maynas Conecta
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-blue-50"
              onClick={() => {
                setPreselectedRole("postulante");
                setRegisterOpen(true);
              }}
            >
              Buscar Empleo
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10"
              onClick={() => {
                setPreselectedRole("empleador");
                setRegisterOpen(true);
              }}
            >
              Publicar Oferta
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg">Maynas Conecta</span>
              </div>
              <p className="text-gray-400 text-sm">
                Conectando talento con oportunidades en la Amazonía Peruana
              </p>
            </div>

            <div>
              <h4 className="mb-4">Para Postulantes</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a 
                    href="#" 
                    className="hover:text-white transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.("buscar-empleo");
                    }}
                  >
                    Buscar Empleo
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:text-white transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.("recursos");
                    }}
                  >
                    Crear CV
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:text-white transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.("recursos");
                    }}
                  >
                    Consejos de Carrera
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Recursos</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a 
                    href="#" 
                    className="hover:text-white transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.("recursos");
                    }}
                  >
                    Artículos de Carrera
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:text-white transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.("recursos");
                    }}
                  >
                    Videos Educativos
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:text-white transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.("recursos");
                    }}
                  >
                    Guías y Plantillas
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Acerca de</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a 
                    href="#" 
                    className="hover:text-white transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.("nosotros");
                    }}
                  >
                    Nosotros
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:text-white transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.("nosotros");
                    }}
                  >
                    Contacto
                  </a>
                </li>
                <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Maynas Conecta. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <RegisterDialog
        open={registerOpen}
        onOpenChange={setRegisterOpen}
        onRegister={onRoleSelect}
        onSwitchToLogin={() => {
          setRegisterOpen(false);
          setLoginOpen(true);
        }}
        preselectedRole={preselectedRole}
      />

      <LoginDialog
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onLogin={onRoleSelect}
        onSwitchToRegister={() => {
          setLoginOpen(false);
          setRegisterOpen(true);
        }}
      />

      <RequireLoginDialog
        open={requireLoginOpen}
        onOpenChange={setRequireLoginOpen}
        onLogin={() => {
          setPreselectedRole("postulante");
          setLoginOpen(true);
        }}
        onRegister={() => {
          setPreselectedRole("postulante");
          setRegisterOpen(true);
        }}
        jobTitle={selectedJobTitle}
      />
    </div>
  );
}
