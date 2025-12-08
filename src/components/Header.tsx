import { useState } from "react";
import { Briefcase, User, Building2, Shield, Bell, Menu, LogOut, Settings, HelpCircle, X } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { LoginDialog } from "./LoginDialog";
import { RegisterDialog } from "./RegisterDialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Separator } from "./ui/separator";
import { toast } from "sonner@2.0.3";

interface HeaderProps {
  currentRole?: "postulante" | "empleador" | "administrador";
  onRoleChange?: (role: "postulante" | "empleador" | "administrador" | null) => void;
  onViewChange?: (view: string) => void;
  currentView?: string;
  onPublicPageChange?: (page: string, params?: { term?: string; location?: string }) => void;
}

export function Header({ currentRole, onRoleChange, onViewChange, currentView, onPublicPageChange }: HeaderProps) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogin = (role: "postulante" | "empleador" | "administrador") => {
    onRoleChange?.(role);
  };

  const handleRegister = (role: "postulante" | "empleador") => {
    onRoleChange?.(role);
  };

  const handleNavClick = (view: string, e: React.MouseEvent) => {
    e.preventDefault();
    onViewChange?.(view);
    setMobileMenuOpen(false);
  };

  const handlePublicPageClick = (page: string, e: React.MouseEvent) => {
    e.preventDefault();
    onPublicPageChange?.(page);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    const roleNames = {
      "postulante": "Postulante",
      "empleador": "Empleador",
      "administrador": "Administrador"
    };
    const roleName = currentRole ? roleNames[currentRole] : "";

    // Limpiar datos de sesión del localStorage
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("refreshToken");

    toast.success("Sesión cerrada", {
      description: `Has cerrado sesión como ${roleName}. ¡Hasta pronto!`
    });

    onRoleChange?.(null);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <a 
              href="#" 
              className="flex items-center gap-2" 
              onClick={(e) => {
                e.preventDefault();
                onRoleChange?.(null);
              }}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl">Maynas Conecta</span>
            </a>
          
            {/* Desktop Navigation - No Role */}
            {!currentRole && (
              <nav className="hidden md:flex gap-6">
                <a 
                  href="#" 
                  className={`text-sm transition-colors ${currentView === "buscar-empleo" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                  onClick={(e) => handlePublicPageClick("buscar-empleo", e)}
                >
                  Buscar Empleo
                </a>
                <a 
                  href="#" 
                  className={`text-sm transition-colors ${currentView === "recursos" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                  onClick={(e) => handlePublicPageClick("recursos", e)}
                >
                  Recursos
                </a>
                <a 
                  href="#" 
                  className={`text-sm transition-colors ${currentView === "nosotros" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                  onClick={(e) => handlePublicPageClick("nosotros", e)}
                >
                  Nosotros
                </a>
              </nav>
            )}

            {/* Desktop Navigation - With Role */}
            {currentRole && (
              <nav className="hidden md:flex gap-6">
                {currentRole === "postulante" && (
                  <>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "busqueda" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("busqueda", e)}
                    >
                      Búsqueda
                    </a>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "postulaciones" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("postulaciones", e)}
                    >
                      Mis Postulaciones
                    </a>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "cv" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("cv", e)}
                    >
                      Mi CV
                    </a>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "perfil" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("perfil", e)}
                    >
                      Mi Perfil
                    </a>
                  </>
                )}
                {currentRole === "empleador" && (
                  <>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "dashboard" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("dashboard", e)}
                    >
                      Dashboard
                    </a>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "publicar" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("publicar", e)}
                    >
                      Publicar Oferta
                    </a>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "candidatos" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("candidatos", e)}
                    >
                      Candidatos
                    </a>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "empresa" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("empresa", e)}
                    >
                      Mi Empresa
                    </a>
                  </>
                )}
                {currentRole === "administrador" && (
                  <>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "panel" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("panel", e)}
                    >
                      Panel de Control
                    </a>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "usuarios" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("usuarios", e)}
                    >
                      Usuarios
                    </a>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "ofertas" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("ofertas", e)}
                    >
                      Ofertas
                    </a>
                    <a 
                      href="#" 
                      className={`text-sm transition-colors ${currentView === "reportes" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                      onClick={(e) => handleNavClick("reportes", e)}
                    >
                      Reportes
                    </a>
                  </>
                )}
              </nav>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {!currentRole ? (
              <>
                <Button 
                  variant="ghost" 
                  className="hidden md:inline-flex"
                  onClick={() => setLoginOpen(true)}
                >
                  Iniciar Sesión
                </Button>
                <Button 
                  className="hidden md:inline-flex"
                  onClick={() => setRegisterOpen(true)}
                >
                  Registrarse
                </Button>
                {/* Mobile Menu Button - Not Logged In */}
                <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="md:hidden">
                      <Menu className="w-5 h-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-80">
                    <SheetHeader>
                      <SheetTitle>Menú</SheetTitle>
                    </SheetHeader>
                    <div className="flex flex-col gap-4 mt-6">
                      <Button onClick={() => { setMobileMenuOpen(false); setLoginOpen(true); }}>
                        Iniciar Sesión
                      </Button>
                      <Button variant="outline" onClick={() => { setMobileMenuOpen(false); setRegisterOpen(true); }}>
                        Registrarse
                      </Button>
                      <Separator />
                      <nav className="flex flex-col gap-1">
                        <a 
                          href="#" 
                          className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "buscar-empleo" ? "bg-blue-100 text-blue-900" : "text-gray-600 hover:bg-gray-100"}`}
                          onClick={(e) => handlePublicPageClick("buscar-empleo", e)}
                        >
                          Buscar Empleo
                        </a>
                        <a 
                          href="#" 
                          className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "recursos" ? "bg-blue-100 text-blue-900" : "text-gray-600 hover:bg-gray-100"}`}
                          onClick={(e) => handlePublicPageClick("recursos", e)}
                        >
                          Recursos
                        </a>
                        <a 
                          href="#" 
                          className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "nosotros" ? "bg-blue-100 text-blue-900" : "text-gray-600 hover:bg-gray-100"}`}
                          onClick={(e) => handlePublicPageClick("nosotros", e)}
                        >
                          Nosotros
                        </a>
                      </nav>
                    </div>
                  </SheetContent>
                </Sheet>
              </>
            ) : (
              <>
                {/* Notifications */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative">
                      <Bell className="w-5 h-5" />
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                        3
                      </Badge>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <DropdownMenuLabel>Notificaciones</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <div className="max-h-80 overflow-y-auto">
                      <div className="p-3 hover:bg-gray-50 cursor-pointer border-b">
                        <p className="text-sm mb-1">Nueva postulación recibida</p>
                        <p className="text-xs text-gray-500">Hace 2 horas</p>
                      </div>
                      <div className="p-3 hover:bg-gray-50 cursor-pointer border-b">
                        <p className="text-sm mb-1">Tu perfil fue visto por 5 empresas</p>
                        <p className="text-xs text-gray-500">Hace 1 día</p>
                      </div>
                      <div className="p-3 hover:bg-gray-50 cursor-pointer">
                        <p className="text-sm mb-1">Recordatorio: Completa tu perfil</p>
                        <p className="text-xs text-gray-500">Hace 2 días</p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="justify-center text-blue-600">
                      Ver todas las notificaciones
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Desktop User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="gap-2 hidden md:flex">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className={
                          currentRole === "postulante" ? "bg-blue-100 text-blue-600" :
                          currentRole === "empleador" ? "bg-green-100 text-green-600" :
                          "bg-purple-100 text-purple-600"
                        }>
                          {currentRole === "postulante" && <User className="w-4 h-4" />}
                          {currentRole === "empleador" && <Building2 className="w-4 h-4" />}
                          {currentRole === "administrador" && <Shield className="w-4 h-4" />}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">
                        {currentRole === "postulante" && "Postulante"}
                        {currentRole === "empleador" && "Empleador"}
                        {currentRole === "administrador" && "Admin"}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      {currentRole === "postulante" && "Usuario Postulante"}
                      {currentRole === "empleador" && "Usuario Empleador"}
                      {currentRole === "administrador" && "Administrador"}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Settings className="w-4 h-4 mr-2" />
                      Configuración
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <HelpCircle className="w-4 h-4 mr-2" />
                      Ayuda
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600 focus:bg-red-50">
                      <LogOut className="w-4 h-4 mr-2" />
                      Cerrar Sesión
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                
                {/* Desktop Logout Button - Visible */}
                <Button 
                  variant="outline" 
                  className={`hidden lg:flex gap-2 ${
                    currentRole === "postulante" ? "border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300" :
                    currentRole === "empleador" ? "border-green-200 text-green-700 hover:bg-green-50 hover:border-green-300" :
                    "border-purple-200 text-purple-700 hover:bg-purple-50 hover:border-purple-300"
                  }`}
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4" />
                  Cerrar Sesión
                </Button>

                {/* Mobile Menu Button - Logged In */}
                <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="md:hidden">
                      <Menu className="w-5 h-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-80">
                    <SheetHeader>
                      <SheetTitle>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback className={
                              currentRole === "postulante" ? "bg-blue-100 text-blue-600" :
                              currentRole === "empleador" ? "bg-green-100 text-green-600" :
                              "bg-purple-100 text-purple-600"
                            }>
                              {currentRole === "postulante" && <User className="w-5 h-5" />}
                              {currentRole === "empleador" && <Building2 className="w-5 h-5" />}
                              {currentRole === "administrador" && <Shield className="w-5 h-5" />}
                            </AvatarFallback>
                          </Avatar>
                          <div className="text-left">
                            <p className="text-sm">
                              {currentRole === "postulante" && "Postulante"}
                              {currentRole === "empleador" && "Empleador"}
                              {currentRole === "administrador" && "Administrador"}
                            </p>
                          </div>
                        </div>
                      </SheetTitle>
                    </SheetHeader>
                    <div className="flex flex-col gap-3 mt-6">
                      {/* Navigation Links */}
                      <nav className="flex flex-col gap-1">
                        {currentRole === "postulante" && (
                          <>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "busqueda" ? "bg-blue-100 text-blue-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("busqueda", e)}
                            >
                              Búsqueda
                            </a>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "postulaciones" ? "bg-blue-100 text-blue-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("postulaciones", e)}
                            >
                              Mis Postulaciones
                            </a>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "cv" ? "bg-blue-100 text-blue-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("cv", e)}
                            >
                              Mi CV
                            </a>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "perfil" ? "bg-blue-100 text-blue-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("perfil", e)}
                            >
                              Mi Perfil
                            </a>
                          </>
                        )}
                        {currentRole === "empleador" && (
                          <>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "dashboard" ? "bg-green-100 text-green-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("dashboard", e)}
                            >
                              Dashboard
                            </a>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "publicar" ? "bg-green-100 text-green-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("publicar", e)}
                            >
                              Publicar Oferta
                            </a>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "candidatos" ? "bg-green-100 text-green-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("candidatos", e)}
                            >
                              Candidatos
                            </a>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "empresa" ? "bg-green-100 text-green-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("empresa", e)}
                            >
                              Mi Empresa
                            </a>
                          </>
                        )}
                        {currentRole === "administrador" && (
                          <>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "panel" ? "bg-purple-100 text-purple-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("panel", e)}
                            >
                              Panel de Control
                            </a>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "usuarios" ? "bg-purple-100 text-purple-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("usuarios", e)}
                            >
                              Usuarios
                            </a>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "ofertas" ? "bg-purple-100 text-purple-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("ofertas", e)}
                            >
                              Ofertas
                            </a>
                            <a 
                              href="#" 
                              className={`text-sm py-3 px-3 rounded-lg transition-colors ${currentView === "reportes" ? "bg-purple-100 text-purple-900" : "text-gray-600 hover:bg-gray-100"}`}
                              onClick={(e) => handleNavClick("reportes", e)}
                            >
                              Reportes
                            </a>
                          </>
                        )}
                      </nav>

                      <Separator />

                      {/* Account Options */}
                      <div className="flex flex-col gap-1">
                        <Button variant="ghost" className="justify-start">
                          <Settings className="w-4 h-4 mr-2" />
                          Configuración
                        </Button>
                        <Button variant="ghost" className="justify-start">
                          <HelpCircle className="w-4 h-4 mr-2" />
                          Ayuda
                        </Button>
                      </div>

                      <Separator />

                      <Button 
                        variant="outline" 
                        onClick={handleLogout} 
                        className={`w-full ${
                          currentRole === "postulante" ? "border-blue-200 text-blue-700 hover:bg-blue-50" :
                          currentRole === "empleador" ? "border-green-200 text-green-700 hover:bg-green-50" :
                          "border-purple-200 text-purple-700 hover:bg-purple-50"
                        }`}
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Cerrar Sesión
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </>
            )}
          </div>
        </div>
      </header>

      <LoginDialog
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onLogin={handleLogin}
        onSwitchToRegister={() => {
          setLoginOpen(false);
          setRegisterOpen(true);
        }}
      />

      <RegisterDialog
        open={registerOpen}
        onOpenChange={setRegisterOpen}
        onRegister={handleRegister}
        onSwitchToLogin={() => {
          setRegisterOpen(false);
          setLoginOpen(true);
        }}
      />
    </>
  );
}
