import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { User, Building2 } from "lucide-react";
import { Checkbox } from "./ui/checkbox";
import { toast } from "sonner@2.0.3";

interface RegisterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRegister: (role: "postulante" | "empleador") => void;
  onSwitchToLogin: () => void;
  preselectedRole?: "postulante" | "empleador";
}

export function RegisterDialog({ open, onOpenChange, onRegister, onSwitchToLogin, preselectedRole = "postulante" }: RegisterDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<"postulante" | "empleador">(preselectedRole);
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Actualizar el rol seleccionado cuando cambie el preseleccionado
  useEffect(() => {
    setSelectedRole(preselectedRole);
  }, [preselectedRole]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast.error("Error", {
        description: "Las contraseñas no coinciden"
      });
      return;
    }

    if (!acceptTerms) {
      toast.error("Error", {
        description: "Debes aceptar los términos y condiciones"
      });
      return;
    }

    // Aquí iría la lógica de registro real
    // Por ahora, simplemente redirigimos según el rol seleccionado
    const roleNames = {
      postulante: "Postulante",
      empleador: "Empleador"
    };
    
    toast.success(`¡Cuenta creada exitosamente!`, {
      description: `Bienvenido a Maynas Conecta como ${roleNames[selectedRole]}`
    });
    
    onRegister(selectedRole);
    onOpenChange(false);
    // Reset form
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setSelectedRole("postulante");
    setAcceptTerms(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Crear Cuenta</DialogTitle>
          <DialogDescription>
            Regístrate en Maynas Conecta y comienza tu búsqueda
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="space-y-2">
            <Label htmlFor="register-name">Nombre Completo</Label>
            <Input
              id="register-name"
              type="text"
              placeholder="Juan Pérez"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="register-email">Correo Electrónico</Label>
            <Input
              id="register-email"
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="register-password">Contraseña</Label>
            <Input
              id="register-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
            <p className="text-xs text-gray-500">Mínimo 6 caracteres</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="register-confirm-password">Confirmar Contraseña</Label>
            <Input
              id="register-confirm-password"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          <div className="space-y-2.5">
            <Label>Tipo de Cuenta</Label>
            <RadioGroup value={selectedRole} onValueChange={(value) => setSelectedRole(value as any)}>
              <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="postulante" id="register-postulante" />
                <Label htmlFor="register-postulante" className="flex items-center gap-2 cursor-pointer flex-1">
                  <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm">Postulante</div>
                    <div className="text-xs text-gray-500">Busco oportunidades laborales</div>
                  </div>
                </Label>
              </div>

              <div className="flex items-center space-x-2 p-2.5 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value="empleador" id="register-empleador" />
                <Label htmlFor="register-empleador" className="flex items-center gap-2 cursor-pointer flex-1">
                  <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center">
                    <Building2 className="w-3.5 h-3.5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm">Empleador</div>
                    <div className="text-xs text-gray-500">Busco profesionales para mi empresa</div>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="flex items-start space-x-2">
            <Checkbox 
              id="terms" 
              checked={acceptTerms}
              onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
            />
            <Label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer">
              Acepto los{" "}
              <a href="#" className="text-blue-600 hover:underline">
                términos y condiciones
              </a>{" "}
              y la{" "}
              <a href="#" className="text-blue-600 hover:underline">
                política de privacidad
              </a>
            </Label>
          </div>

          <Button type="submit" className="w-full">
            Crear Cuenta
          </Button>

          <div className="text-center text-sm text-gray-600">
            ¿Ya tienes cuenta?{" "}
            <button
              type="button"
              onClick={() => {
                onOpenChange(false);
                onSwitchToLogin();
              }}
              className="text-blue-600 hover:underline"
            >
              Inicia sesión aquí
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
