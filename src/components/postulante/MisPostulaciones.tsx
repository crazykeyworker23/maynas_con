import { useState } from "react";
import { Briefcase, Clock, Eye, Trash2, Building2, CheckCircle2, X, Users } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { toast } from "sonner@2.0.3";

interface Application {
  id: number;
  jobId: number;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: "En revisión" | "Entrevista programada" | "Rechazado" | "Aceptado";
  message?: string;
}

interface MisPostulacionesProps {
  applications: Application[];
  onWithdraw: (id: number) => void;
}

export function MisPostulaciones({ applications, onWithdraw }: MisPostulacionesProps) {
  const [withdrawDialog, setWithdrawDialog] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);

  const handleWithdraw = (application: Application) => {
    setSelectedApplication(application);
    setWithdrawDialog(true);
  };

  const confirmWithdraw = () => {
    if (!selectedApplication) return;
    onWithdraw(selectedApplication.id);
    toast.success("Postulación retirada", {
      description: `Has retirado tu postulación a ${selectedApplication.jobTitle}`
    });
    setWithdrawDialog(false);
    setSelectedApplication(null);
  };

  const getStatusColor = (status: Application["status"]) => {
    switch (status) {
      case "En revisión":
        return "bg-yellow-100 text-yellow-800";
      case "Entrevista programada":
        return "bg-green-100 text-green-800";
      case "Rechazado":
        return "bg-red-100 text-red-800";
      case "Aceptado":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const stats = [
    {
      icon: Briefcase,
      label: "Total",
      value: applications.length,
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Clock,
      label: "En Revisión",
      value: applications.filter(a => a.status === "En revisión").length,
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      icon: CheckCircle2,
      label: "Entrevistas",
      value: applications.filter(a => a.status === "Entrevista programada").length,
      color: "bg-green-100 text-green-600"
    },
    {
      icon: X,
      label: "Rechazadas",
      value: applications.filter(a => a.status === "Rechazado").length,
      color: "bg-red-100 text-red-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <div className="mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2">Mis Postulaciones</h1>
          <p className="text-gray-600 text-sm sm:text-base">Gestiona y da seguimiento a tus postulaciones</p>
        </div>

        {/* Stats - Responsive Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="pt-4 sm:pt-6 text-center">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${stat.color} flex items-center justify-center mx-auto mb-2`}>
                  <stat.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <p className="text-xl sm:text-2xl">{stat.value}</p>
                <p className="text-xs sm:text-sm text-gray-600">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Applications List - Responsive */}
        <div className="space-y-4">
          {applications.length > 0 ? (
            applications.map((application) => (
              <Card key={application.id} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    {/* Icon and Content */}
                    <div className="flex gap-3 sm:gap-4 flex-1 min-w-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-6 h-6 sm:w-7 sm:h-7 text-purple-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="text-base sm:text-lg truncate">{application.jobTitle}</h3>
                          <Badge className={`${getStatusColor(application.status)} text-xs`}>
                            {application.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2 truncate">{application.company}</p>
                        <p className="text-xs sm:text-sm text-gray-500">
                          Postulado el {application.appliedDate}
                        </p>
                      </div>
                    </div>

                    {/* Actions - Responsive */}
                    <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                      <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
                        <Eye className="w-4 h-4 mr-2" />
                        Ver
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleWithdraw(application)}
                        disabled={application.status === "Rechazado"}
                        className="flex-1 sm:flex-none"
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
            <Card className="shadow-lg border-0">
              <CardContent className="py-16 text-center">
                <Briefcase className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg sm:text-xl mb-2">No tienes postulaciones</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Comienza a buscar ofertas de trabajo y postúlate
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Withdraw Dialog - Responsive */}
      <Dialog open={withdrawDialog} onOpenChange={setWithdrawDialog}>
        <DialogContent className="max-w-md mx-4">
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
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setWithdrawDialog(false)} className="w-full sm:w-auto">
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmWithdraw} className="w-full sm:w-auto">
              Retirar Postulación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
