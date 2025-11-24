import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogOverlay,
  AlertDialogPortal,
} from "./ui/alert-dialog";
import { Lock, UserPlus, LogIn, CheckCircle2, X } from "lucide-react";
import { Button } from "./ui/button";

interface RequireLoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLogin: () => void;
  onRegister: () => void;
  jobTitle?: string;
}

export function RequireLoginDialog({ 
  open, 
  onOpenChange, 
  onLogin, 
  onRegister,
  jobTitle 
}: RequireLoginDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogPortal>
        <AlertDialogOverlay className="bg-black/70 backdrop-blur-sm" />
        <AlertDialogContent className="max-w-md border-2 border-blue-100 shadow-2xl max-h-[85vh] overflow-y-auto">
          <button
            onClick={() => onOpenChange(false)}
            className="absolute right-3 top-3 rounded-full p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors z-10"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
          
          <AlertDialogHeader>
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white mx-auto mb-3 shadow-lg">
              <Lock className="w-7 h-7" />
            </div>
            <AlertDialogTitle className="text-center text-xl">
              Inicia Sesión para Postular
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="text-center space-y-3 pt-2">
                <p className="text-gray-700 text-sm">
                  {jobTitle ? (
                    <>Para postular a <span className="text-blue-600">{jobTitle}</span>, necesitas una cuenta de postulante.</>
                  ) : (
                    <>Para postular a esta oferta laboral, necesitas una cuenta de postulante.</>
                  )}
                </p>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-3 text-left">
                  <div className="text-sm text-blue-900 mb-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <strong>Con una cuenta podrás:</strong>
                  </div>
                  <ul className="text-xs text-blue-800 space-y-1 ml-5">
                    <li className="flex items-start gap-1.5">
                      <span className="text-blue-600 mt-0.5">•</span>
                      <span>Postular a ofertas laborales</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-blue-600 mt-0.5">•</span>
                      <span>Guardar tus ofertas favoritas</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-blue-600 mt-0.5">•</span>
                      <span>Hacer seguimiento a tus postulaciones</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-blue-600 mt-0.5">•</span>
                      <span>Crear y actualizar tu CV profesional</span>
                    </li>
                  </ul>
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-col gap-2.5 mt-1">
            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700 h-11 shadow-md hover:shadow-lg transition-all"
              onClick={() => {
                onOpenChange(false);
                onLogin();
              }}
            >
              <LogIn className="w-4 h-4 mr-2" />
              Iniciar Sesión
            </Button>
            <Button 
              variant="outline"
              className="w-full h-11 border-2 hover:bg-blue-50 hover:border-blue-300 transition-all"
              onClick={() => {
                onOpenChange(false);
                onRegister();
              }}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Registrarse como Postulante
            </Button>
            <Button
              variant="ghost"
              className="w-full text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialogPortal>
    </AlertDialog>
  );
}
