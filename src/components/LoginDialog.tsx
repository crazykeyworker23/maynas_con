import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { toast } from "sonner@2.0.3";

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLogin: (role: "postulante" | "empleador" | "administrador") => void;
  onSwitchToRegister: () => void;
}

export function LoginDialog({ open, onOpenChange, onLogin, onSwitchToRegister }: LoginDialogProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Credenciales del administrador (simuladas - en producción vendrían del backend)
  const ADMIN_CREDENTIALS = {
    email: "admin@maynasconecta.com",
    password: "Admin2024*"
  };

  // Simulación de cuentas de usuario (en producción esto vendría del backend)
  const MOCK_USERS = {
    "postulante@test.com": { password: "test123", role: "postulante" as const, name: "Juan Pérez" },
    "empleador@test.com": { password: "test123", role: "empleador" as const, name: "Empresa ABC" }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Verificar si son credenciales de administrador
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      toast.success(`¡Bienvenido Administrador!`, {
        description: `Accediendo al panel de control de Maynas Conecta`
      });
      
      onLogin("administrador");
      onOpenChange(false);
      setEmail("");
      setPassword("");
      return;
    }
    
    // Verificar si es un usuario de prueba
    const mockUser = MOCK_USERS[email as keyof typeof MOCK_USERS];
    if (mockUser && mockUser.password === password) {
      const roleNames = {
        postulante: "Postulante",
        empleador: "Empleador"
      };
      
      toast.success(`¡Bienvenido ${mockUser.name}!`, {
        description: `Has iniciado sesión como ${roleNames[mockUser.role]}`
      });
      
      onLogin(mockUser.role);
      onOpenChange(false);
      setEmail("");
      setPassword("");
      return;
    }
    
    // Si no coincide con ninguna cuenta, simular login como postulante por defecto
    // En producción, aquí se validaría con el backend
    toast.success(`¡Bienvenido!`, {
      description: `Has iniciado sesión como Postulante`
    });
    
    onLogin("postulante");
    onOpenChange(false);
    setEmail("");
    setPassword("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Iniciar Sesión</DialogTitle>
          <DialogDescription>
            Ingresa tus credenciales para acceder a Maynas Conecta
          </DialogDescription>
        </DialogHeader>
        
        {/* Info sobre autenticación automática */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-2.5 text-xs text-blue-800">
          <p className="flex items-center gap-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span>El sistema identifica automáticamente tu tipo de cuenta</span>
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="space-y-2">
            <Label htmlFor="login-email">Correo Electrónico</Label>
            <Input
              id="login-email"
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="login-password">Contraseña</Label>
            <Input
              id="login-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <a href="#" className="text-blue-600 hover:underline">
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          <Button type="submit" className="w-full">
            Iniciar Sesión
          </Button>

          <div className="text-center text-sm text-gray-600">
            ¿No tienes cuenta?{" "}
            <button
              type="button"
              onClick={() => {
                onOpenChange(false);
                onSwitchToRegister();
              }}
              className="text-blue-600 hover:underline"
            >
              Regístrate aquí
            </button>
          </div>
        </form>

        {/* Credenciales de prueba para desarrollo */}
        <div className="border-t pt-3">
          <details className="text-xs group">
            <summary className="cursor-pointer text-gray-600 hover:text-gray-900 mb-2 flex items-center gap-1.5">
              <span className="group-open:rotate-90 transition-transform text-[10px]">▶</span>
              <span className="text-[11px]">🔐 Credenciales de Prueba</span>
            </summary>
            <div className="space-y-2 mt-2">
              
              {/* Administrador */}
              <div className="bg-purple-50 p-2 rounded border border-purple-200">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-purple-900 text-[11px]">Administrador</span>
                </div>
                <div className="space-y-1">
                  <code className="bg-white px-1.5 py-0.5 rounded border border-purple-200 text-purple-700 text-[10px] select-all block">admin@maynasconecta.com</code>
                  <code className="bg-white px-1.5 py-0.5 rounded border border-purple-200 text-purple-700 text-[10px] select-all block">Admin2024*</code>
                </div>
              </div>

              {/* Postulante */}
              <div className="bg-blue-50 p-2 rounded border border-blue-200">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <span className="text-blue-900 text-[11px]">Postulante</span>
                </div>
                <div className="space-y-1">
                  <code className="bg-white px-1.5 py-0.5 rounded border border-blue-200 text-blue-700 text-[10px] select-all block">postulante@test.com</code>
                  <code className="bg-white px-1.5 py-0.5 rounded border border-blue-200 text-blue-700 text-[10px] select-all block">test123</code>
                </div>
              </div>

              {/* Empleador */}
              <div className="bg-green-50 p-2 rounded border border-green-200">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <span className="text-green-900 text-[11px]">Empleador</span>
                </div>
                <div className="space-y-1">
                  <code className="bg-white px-1.5 py-0.5 rounded border border-green-200 text-green-700 text-[10px] select-all block">empleador@test.com</code>
                  <code className="bg-white px-1.5 py-0.5 rounded border border-green-200 text-green-700 text-[10px] select-all block">test123</code>
                </div>
              </div>

              <p className="text-gray-600 italic text-center bg-gray-50 rounded p-1.5 text-[10px]">
                ✨ El sistema detecta tu tipo de cuenta
              </p>
            </div>
          </details>
        </div>
      </DialogContent>
    </Dialog>
  );
}
