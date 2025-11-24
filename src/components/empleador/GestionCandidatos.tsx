import { useState } from "react";
import { Search, Eye, Users, Star, MapPin, Briefcase, Calendar, Mail, Phone, Download, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { toast } from "sonner@2.0.3";

interface Candidate {
  id: number;
  name: string;
  email: string;
  phone: string;
  jobId: number;
  position: string;
  experience: string;
  location: string;
  skills: string[];
  status: "Nuevo" | "En revisión" | "Entrevista" | "Preseleccionado" | "Rechazado" | "Contratado";
  appliedDate: string;
  rating: number;
}

interface GestionCandidatosProps {
  candidates: Candidate[];
  setCandidates: (candidates: Candidate[]) => void;
}

export function GestionCandidatos({ candidates, setCandidates }: GestionCandidatosProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewDialog, setViewDialog] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  const handleViewCandidate = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setViewDialog(true);
  };

  const handleChangeStatus = (candidateId: number, newStatus: Candidate["status"]) => {
    setCandidates(candidates.map(c => c.id === candidateId ? { ...c, status: newStatus } : c));
    toast.success("Estado actualizado", {
      description: `El candidato ha sido marcado como ${newStatus.toLowerCase()}`
    });
  };

  const handleDeleteCandidate = (candidateId: number) => {
    setCandidates(candidates.filter(c => c.id !== candidateId));
    toast.success("Candidato eliminado", {
      description: "El candidato ha sido eliminado de la lista"
    });
    setViewDialog(false);
  };

  // Filtros
  const filteredCandidates = candidates.filter(candidate => {
    const matchesStatus = statusFilter === "all" || candidate.status === statusFilter;
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.position.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2">Gestión de Candidatos</h1>
          <p className="text-gray-600 text-sm sm:text-base">Revisa y gestiona las postulaciones recibidas</p>
        </div>

        {/* Filters */}
        <Card className="mb-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Buscar candidato</Label>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    placeholder="Nombre o puesto..." 
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <Label>Filtrar por estado</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="Nuevo">Nuevos</SelectItem>
                    <SelectItem value="En revisión">En Revisión</SelectItem>
                    <SelectItem value="Entrevista">Entrevista</SelectItem>
                    <SelectItem value="Preseleccionado">Preseleccionados</SelectItem>
                    <SelectItem value="Rechazado">Rechazados</SelectItem>
                    <SelectItem value="Contratado">Contratados</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Candidates List */}
        <div className="space-y-4">
          {filteredCandidates.map((candidate) => (
            <Card key={candidate.id} className="hover:shadow-xl transition-all border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <Avatar className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-lg">
                        {candidate.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="text-base sm:text-lg">{candidate.name}</h3>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: candidate.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <Badge 
                          variant={
                            candidate.status === "Nuevo" ? "default" : 
                            candidate.status === "Preseleccionado" ? "default" : 
                            candidate.status === "Rechazado" ? "destructive" :
                            "secondary"
                          }
                        >
                          {candidate.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{candidate.position}</p>
                      <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-2">
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          {candidate.experience}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          <span className="truncate">{candidate.location}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          {candidate.appliedDate}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {candidate.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewCandidate(candidate)}
                      className="w-full sm:flex-1 lg:w-auto"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Ver Perfil
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="w-full sm:flex-1 lg:w-auto">
                          Cambiar Estado
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleChangeStatus(candidate.id, "En revisión")}>
                          En Revisión
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleChangeStatus(candidate.id, "Entrevista")}>
                          Programar Entrevista
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleChangeStatus(candidate.id, "Preseleccionado")}>
                          Preseleccionar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleChangeStatus(candidate.id, "Contratado")}>
                          Contratar
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleChangeStatus(candidate.id, "Rechazado")}
                          className="text-red-600"
                        >
                          Rechazar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredCandidates.length === 0 && (
            <Card className="shadow-lg border-0">
              <CardContent className="py-12 sm:py-16 text-center">
                <Users className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg sm:text-xl mb-2">No se encontraron candidatos</h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Ajusta los filtros o espera a que lleguen nuevas postulaciones
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* View Candidate Dialog */}
        <Dialog open={viewDialog} onOpenChange={setViewDialog}>
          <DialogContent className="max-w-2xl mx-4">
            <DialogHeader>
              <DialogTitle>Perfil del Candidato</DialogTitle>
              <DialogDescription>
                Información completa del postulante
              </DialogDescription>
            </DialogHeader>
            {selectedCandidate && (
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className="text-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                      {selectedCandidate.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg">{selectedCandidate.name}</h3>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: selectedCandidate.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 mb-2">{selectedCandidate.position}</p>
                    <Badge>{selectedCandidate.status}</Badge>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Email</Label>
                    <p className="text-sm mt-1 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      {selectedCandidate.email}
                    </p>
                  </div>
                  <div>
                    <Label>Teléfono</Label>
                    <p className="text-sm mt-1 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      {selectedCandidate.phone}
                    </p>
                  </div>
                  <div>
                    <Label>Ubicación</Label>
                    <p className="text-sm mt-1 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      {selectedCandidate.location}
                    </p>
                  </div>
                  <div>
                    <Label>Experiencia</Label>
                    <p className="text-sm mt-1 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-gray-400" />
                      {selectedCandidate.experience}
                    </p>
                  </div>
                </div>

                <div>
                  <Label>Habilidades</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedCandidate.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Fecha de Postulación</Label>
                  <p className="text-sm mt-1">{selectedCandidate.appliedDate}</p>
                </div>
              </div>
            )}
            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button 
                variant="outline" 
                onClick={() => {
                  if (selectedCandidate) handleDeleteCandidate(selectedCandidate.id);
                }}
                className="w-full sm:w-auto"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Eliminar
              </Button>
              <Button variant="outline" className="w-full sm:w-auto">
                <Download className="w-4 h-4 mr-2" />
                Descargar CV
              </Button>
              <Button onClick={() => setViewDialog(false)} className="w-full sm:w-auto">
                Cerrar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
