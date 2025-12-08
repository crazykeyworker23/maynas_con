import { useState, useEffect } from "react";
import { getTipoDocumento } from "../api/api";
import { registerUser } from "../api/api";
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
    const [tiposDoc, setTiposDoc] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<"postulante" | "empleador">(preselectedRole);
  const [acceptTerms, setAcceptTerms] = useState(false);
  // Campos extra
  const [numDoc, setNumDoc] = useState("");
  const [tipDoc, setTipDoc] = useState("1");
  const [direccion, setDireccion] = useState("");
  const [fechaNac, setFechaNac] = useState("");
  const [empresa, setEmpresa] = useState("");

  // Actualizar el rol seleccionado cuando cambie el preseleccionado
  useEffect(() => {
    setSelectedRole(preselectedRole);
  }, [preselectedRole]);

    // Obtener tipos de documento al abrir el diálogo
    useEffect(() => {
      if (open) {
        getTipoDocumento()
          .then((data) => setTiposDoc(data))
          .catch(() => setTiposDoc([]));
      }
    }, [open]);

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
    // Construir datos para la API
    let userData;
    let backendRole = selectedRole === "postulante" ? "applicants" : selectedRole === "empleador" ? "employers" : "administrator";
    if (selectedRole === "postulante") {
      userData = {
        ususis_vc_ema: email,
        first_name: name.split(" ")[0] || name,
        last_name: name.split(" ").slice(1).join(" ") || "",
        ususis_vc_numdoc: numDoc,
        ususis_fk_tipdoc: tipDoc,
        ususis_vc_dir: direccion,
        ususis_dt_fecnac: fechaNac,
        password,
        role: backendRole
      };
    } else if (selectedRole === "empleador") {
      userData = {
        ususis_vc_ema: email,
        first_name: empresa || name,
        last_name: name,
        ususis_vc_numdoc: numDoc,
        ususis_fk_tipdoc: tipDoc,
        ususis_vc_dir: direccion,
        password,
        role: backendRole
      };
    } else if (selectedRole === "administrador") {
      userData = {
        ususis_vc_ema: email,
        first_name: name,
        last_name: "",
        password,
        role: backendRole
      };
    }
    registerUser(userData)
      .then((data) => {
        toast.success("¡Cuenta creada exitosamente!", {
          description: data.message || "Usuario registrado"
        });
        // Redirigir según el rol devuelto
        onRegister(backendRole);
        onOpenChange(false);
        setName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        setSelectedRole("postulante");
        setAcceptTerms(false);
      })
      .catch((error) => {
        toast.error("Error al registrar usuario", {
          description: error.message || "No se pudo registrar"
        });
      });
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
          {/* Selector de tipo de cuenta siempre al inicio */}
          <div className="space-y-2.5">
            <Label>Tipo de cuenta</Label>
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

          {/* Campos para postulante */}
          {selectedRole === "postulante" && (
            <>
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
                <Label htmlFor="register-numdoc">Número de Documento</Label>
                <Input
                  id="register-numdoc"
                  type="text"
                  placeholder="DNI/Carnet de extranjería"
                  value={numDoc}
                  onChange={(e) => setNumDoc(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-tipdoc">Tipo de Documento</Label>
                <select
                  id="register-tipdoc"
                  value={tipDoc}
                  onChange={(e) => setTipDoc(e.target.value)}
                  required
                  className="w-full border rounded px-2 py-1"
                >
                  <option value="">Selecciona tipo de documento</option>
                  <option value="DNI">DNI</option>
                  <option value="CE">Carnet de extranjería</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-direccion">Dirección</Label>
                <Input
                  id="register-direccion"
                  type="text"
                  placeholder="Av. Los Angeles"
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-fechanac">Fecha de Nacimiento</Label>
                <Input
                  id="register-fechanac"
                  type="date"
                  value={fechaNac}
                  onChange={(e) => setFechaNac(e.target.value)}
                  required
                />
              </div>
            </>
          )}
          {/* Campos para empleador */}
          {selectedRole === "empleador" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="register-empresa">Nombre de la Empresa</Label>
                <Input
                  id="register-empresa"
                  type="text"
                  placeholder="Empresa S.A."
                  value={empresa}
                  onChange={(e) => setEmpresa(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-name">Nombre del Representante</Label>
                <Input
                  id="register-name"
                  type="text"
                  placeholder="Luis Nuñes"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-numdoc">RUC</Label>
                <Input
                  id="register-numdoc"
                  type="text"
                  placeholder="RUC"
                  value={numDoc}
                  onChange={(e) => setNumDoc(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-tipdoc">Tipo de Documento</Label>
                <select
                  id="register-tipdoc"
                  value={tipDoc}
                  onChange={(e) => setTipDoc(e.target.value)}
                  required
                  className="w-full border rounded px-2 py-1"
                >
                  <option value="RUC">RUC</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-direccion">Dirección de la Empresa</Label>
                <Input
                  id="register-direccion"
                  type="text"
                  placeholder="Av. Los Angeles"
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                  required
                />
              </div>
            </>
          )}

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
