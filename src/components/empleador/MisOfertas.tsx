import { useState } from "react";
import { Plus, Edit, Trash2, MoreVertical, MapPin, Briefcase, DollarSign, Clock, Users, Eye } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { toast } from "sonner@2.0.3";
import { publicarConvocatoria } from "../../api/api";
import { crearConvocatoria } from "../../api/api";

interface Job {
  id: number;
  title: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string;
  posted: string;
  applicants: number;
  views: number;
  status: "Activa" | "Pausada" | "Cerrada";
}

interface MisOfertasProps {
  jobs: Job[];
  setJobs: (jobs: Job[]) => void;
}

export function MisOfertas({ jobs, setJobs }: MisOfertasProps) {
  const [createDialog, setCreateDialog] = useState(false);
  const [editDialog, setEditDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  // Adecuar los campos según la API
  const [newJob, setNewJob] = useState({
    titulo: "",
    descripcion: "",
    area: "",
    modalidad: "Presencial",
    tipo_contrato: "Indeterminado",
    salario_min: "",
    salario_max: "",
    fecha_fin_postulacion: "",
    requisitos: [
      { descripcion: "", obligatorio: true }
    ]
  });

  const handleCreate = () => {
    if (!newJob.titulo || !newJob.descripcion || !newJob.area || !newJob.modalidad || !newJob.tipo_contrato || !newJob.salario_min || !newJob.salario_max || !newJob.fecha_fin_postulacion) {
      toast.error("Campos incompletos", {
        description: "Por favor completa todos los campos obligatorios"
      });
      return;
    }

    // Llamada a la API para crear la convocatoria
    crearConvocatoria({
      titulo: newJob.titulo,
      descripcion: newJob.descripcion,
      area: newJob.area,
      modalidad: newJob.modalidad,
      tipo_contrato: newJob.tipo_contrato,
      salario_min: newJob.salario_min,
      salario_max: newJob.salario_max,
      fecha_fin_postulacion: newJob.fecha_fin_postulacion,
      requisitos: newJob.requisitos
    })
      .then((convocatoria) => {
        toast.success("Oferta creada exitosamente", {
          description: `La oferta "${convocatoria.titulo}" ha sido publicada`
        });
        // Opcional: refrescar lista desde la API o agregar la nueva oferta
        setJobs([{
          id: convocatoria.id,
          title: convocatoria.titulo,
          location: convocatoria.area,
          type: convocatoria.tipo_contrato,
          salary: `${convocatoria.salario_min} - ${convocatoria.salario_max}`,
          description: convocatoria.descripcion,
          requirements: convocatoria.requisitos,
          posted: "Hace 1 minuto",
          applicants: 0,
          views: 0,
          status: "Activa"
        }, ...jobs]);
        setCreateDialog(false);
        setNewJob({
          titulo: "",
          descripcion: "",
          area: "",
          modalidad: "Presencial",
          tipo_contrato: "Indeterminado",
          salario_min: "",
          salario_max: "",
          fecha_fin_postulacion: "",
          requisitos: [
            { descripcion: "", obligatorio: true }
          ]
        });
      })
      .catch((e: any) => {
        toast.error("Error al crear la oferta", {
          description: e.message || "Intenta nuevamente"
        });
      });
  };

  const handleEdit = (job: Job) => {
    setSelectedJob(job);
    setEditDialog(true);
  };

  const handleSave = () => {
    if (!selectedJob) return;
    setJobs(jobs.map(j => j.id === selectedJob.id ? selectedJob : j));
    toast.success("Oferta actualizada", {
      description: `Los cambios en "${selectedJob.title}" han sido guardados`
    });
    setEditDialog(false);
  };

  const handleDelete = (job: Job) => {
    setSelectedJob(job);
    setDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (!selectedJob) return;
    setJobs(jobs.filter(j => j.id !== selectedJob.id));
    toast.success("Oferta eliminada", {
      description: `La oferta "${selectedJob.title}" ha sido eliminada`
    });
    setDeleteDialog(false);
  };

  const handlePublicar = async (jobId: number) => {
    try {
      await publicarConvocatoria(jobId);
      toast.success("Oferta publicada exitosamente", { description: `La oferta ha sido publicada` });
      // Opcional: refrescar lista de ofertas desde la API
    } catch (e: any) {
      toast.error("Error al publicar la oferta", { description: e.message });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2">Mis Ofertas de Trabajo</h1>
            <p className="text-gray-600 text-sm sm:text-base">Gestiona tus ofertas laborales publicadas</p>
          </div>
          <Button onClick={() => setCreateDialog(true)} className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Publicar Nueva
          </Button>
        </div>

        <div className="space-y-4">
          {jobs.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-4">No hay ofertas publicadas.</p>
          )}
          {jobs.map((job) => (
            <Card key={job.id} className="hover:shadow-xl transition-all border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                      <h3 className="text-base sm:text-lg">{job.title}</h3>
                      <Badge variant={job.status === "Activa" ? "default" : job.status === "Pausada" ? "secondary" : "outline"}>
                        {job.status}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span className="truncate">{job.location}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span className="truncate">{job.salary}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        {job.posted}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm">
                      <span className="flex items-center gap-1 text-blue-600">
                        <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                        {job.applicants} postulantes
                      </span>
                      <span className="flex items-center gap-1 text-purple-600">
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                        {job.views} vistas
                      </span>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="flex-shrink-0">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(job)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(job)} className="text-red-600">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create Dialog */}
        <Dialog open={createDialog} onOpenChange={setCreateDialog}>
          <DialogContent className="max-w-3xl mx-4 max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Publicar Nueva Oferta</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Título del Puesto *</Label>
                <Input placeholder="Ej: Desarrollador Backend" value={newJob.titulo} onChange={(e) => setNewJob({ ...newJob, titulo: e.target.value })} />
              </div>
              <div>
                <Label>Descripción *</Label>
                <Textarea className="min-h-24" placeholder="Describe el puesto..." value={newJob.descripcion} onChange={(e) => setNewJob({ ...newJob, descripcion: e.target.value })} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label>Área *</Label>
                  <Input placeholder="Ej: TI" value={newJob.area} onChange={(e) => setNewJob({ ...newJob, area: e.target.value })} />
                </div>
                <div>
                  <Label>Modalidad *</Label>
                  <Select value={newJob.modalidad} onValueChange={(value) => setNewJob({ ...newJob, modalidad: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Presencial">Presencial</SelectItem>
                      <SelectItem value="Remoto">Remoto</SelectItem>
                      <SelectItem value="Híbrido">Híbrido</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label>Tipo de Contrato *</Label>
                  <Select value={newJob.tipo_contrato} onValueChange={(value) => setNewJob({ ...newJob, tipo_contrato: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Indeterminado">Indeterminado</SelectItem>
                      <SelectItem value="Plazo Fijo">Plazo Fijo</SelectItem>
                      <SelectItem value="Prácticas">Prácticas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Fecha fin de postulación *</Label>
                  <Input type="datetime-local" value={newJob.fecha_fin_postulacion} onChange={(e) => setNewJob({ ...newJob, fecha_fin_postulacion: e.target.value })} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label>Salario mínimo *</Label>
                  <Input type="number" placeholder="1000.00" value={newJob.salario_min} onChange={(e) => setNewJob({ ...newJob, salario_min: e.target.value })} />
                </div>
                <div>
                  <Label>Salario máximo *</Label>
                  <Input type="number" placeholder="2500.00" value={newJob.salario_max} onChange={(e) => setNewJob({ ...newJob, salario_max: e.target.value })} />
                </div>
              </div>
              <div>
                <Label>Requisitos *</Label>
                {newJob.requisitos.map((req, idx) => (
                  <div key={idx} className="flex gap-2 mb-2">
                    <Input
                      placeholder="Descripción del requisito"
                      value={req.descripcion}
                      onChange={e => {
                        const requisitos = [...newJob.requisitos];
                        requisitos[idx].descripcion = e.target.value;
                        setNewJob({ ...newJob, requisitos });
                      }}
                    />
                    <Select
                      value={req.obligatorio ? "true" : "false"}
                      onValueChange={value => {
                        const requisitos = [...newJob.requisitos];
                        requisitos[idx].obligatorio = value === "true";
                        setNewJob({ ...newJob, requisitos });
                      }}
                    >
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="true">Obligatorio</SelectItem>
                        <SelectItem value="false">Opcional</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="destructive" size="icon" onClick={() => {
                      const requisitos = newJob.requisitos.filter((_, i) => i !== idx);
                      setNewJob({ ...newJob, requisitos });
                    }}>-</Button>
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={() => setNewJob({ ...newJob, requisitos: [...newJob.requisitos, { descripcion: "", obligatorio: true }] })}>
                  + Agregar requisito
                </Button>
              </div>
            </div>
            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button variant="outline" onClick={() => setCreateDialog(false)} className="w-full sm:w-auto">Cancelar</Button>
              <Button onClick={handleCreate} className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">Publicar Oferta</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog - Similar structure */}
        <Dialog open={editDialog} onOpenChange={setEditDialog}>
          <DialogContent className="max-w-3xl mx-4 max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Editar Oferta</DialogTitle>
              <DialogDescription>Modifica la información de la oferta laboral</DialogDescription>
            </DialogHeader>
            {selectedJob && (
              <div className="space-y-4">
                <div>
                  <Label>Título del Puesto *</Label>
                  <Input value={selectedJob.title} onChange={(e) => setSelectedJob({ ...selectedJob, title: e.target.value })} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Ubicación *</Label>
                    <Input value={selectedJob.location} onChange={(e) => setSelectedJob({ ...selectedJob, location: e.target.value })} />
                  </div>
                  <div>
                    <Label>Tipo</Label>
                    <Select value={selectedJob.type} onValueChange={(value) => setSelectedJob({ ...selectedJob, type: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Tiempo Completo">Tiempo Completo</SelectItem>
                        <SelectItem value="Medio Tiempo">Medio Tiempo</SelectItem>
                        <SelectItem value="Por Contrato">Por Contrato</SelectItem>
                        <SelectItem value="Prácticas">Prácticas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Salario *</Label>
                  <Input value={selectedJob.salary} onChange={(e) => setSelectedJob({ ...selectedJob, salary: e.target.value })} />
                </div>
                <div>
                  <Label>Descripción *</Label>
                  <Textarea className="min-h-24" value={selectedJob.description} onChange={(e) => setSelectedJob({ ...selectedJob, description: e.target.value })} />
                </div>
                <div>
                  <Label>Requisitos</Label>
                  <Textarea className="min-h-24" value={selectedJob.requirements} onChange={(e) => setSelectedJob({ ...selectedJob, requirements: e.target.value })} />
                </div>
                <div>
                  <Label>Estado</Label>
                  <Select value={selectedJob.status} onValueChange={(value: "Activa" | "Pausada" | "Cerrada") => setSelectedJob({ ...selectedJob, status: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Activa">Activa</SelectItem>
                      <SelectItem value="Pausada">Pausada</SelectItem>
                      <SelectItem value="Cerrada">Cerrada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button variant="outline" onClick={() => setEditDialog(false)} className="w-full sm:w-auto">Cancelar</Button>
              <Button onClick={handleSave} className="w-full sm:w-auto">Guardar Cambios</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Dialog */}
        <Dialog open={deleteDialog} onOpenChange={setDeleteDialog}>
          <DialogContent className="max-w-md mx-4">
            <DialogHeader>
              <DialogTitle>Eliminar Oferta</DialogTitle>
              <DialogDescription>¿Estás seguro de que deseas eliminar esta oferta de trabajo? Esta acción no se puede deshacer.</DialogDescription>
            </DialogHeader>
            {selectedJob && (
              <div className="py-4">
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm mb-1">{selectedJob.title}</p>
                  <p className="text-xs text-gray-500">{selectedJob.location}</p>
                  <p className="text-xs text-gray-500 mt-2">{selectedJob.applicants} candidatos serán notificados</p>
                </div>
              </div>
            )}
            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button variant="outline" onClick={() => setDeleteDialog(false)} className="w-full sm:w-auto">Cancelar</Button>
              <Button variant="destructive" onClick={confirmDelete} className="w-full sm:w-auto">Eliminar Oferta</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
