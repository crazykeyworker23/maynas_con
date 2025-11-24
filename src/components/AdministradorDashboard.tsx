import { useState } from "react";
import { Users, Briefcase, TrendingUp, AlertCircle, Search, MoreVertical, Eye, Ban, UserCheck, Edit, Trash2, Plus, X, UserX, CheckCircle, XCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner@2.0.3";

interface User {
  id: number;
  name: string;
  email: string;
  role: "Postulante" | "Empleador";
  status: "Activo" | "Suspendido" | "Bloqueado";
  joined: string;
  applications?: number;
  jobs?: number;
}

interface Job {
  id: number;
  title: string;
  company: string;
  status: "Activa" | "Cerrada" | "Suspendida";
  posted: string;
  applicants: number;
  reports: number;
  salary: string;
  location: string;
}

interface Report {
  id: number;
  type: "Usuario" | "Oferta";
  subject: string;
  reporter: string;
  reported: string;
  date: string;
  status: "Pendiente" | "En revisión" | "Resuelto" | "Rechazado";
  description: string;
}

interface AdministradorDashboardProps {
  currentView: "panel" | "usuarios" | "ofertas" | "reportes";
}

export function AdministradorDashboard({ currentView }: AdministradorDashboardProps) {
  // Estados para usuarios
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "María García", email: "maria@email.com", role: "Postulante", status: "Activo", joined: "28 Oct 2025", applications: 12 },
    { id: 2, name: "Tech Solutions SAC", email: "contacto@tech.pe", role: "Empleador", status: "Activo", joined: "27 Oct 2025", jobs: 8 },
    { id: 3, name: "Carlos Mendoza", email: "carlos@email.com", role: "Postulante", status: "Activo", joined: "26 Oct 2025", applications: 5 },
    { id: 4, name: "Ana Torres", email: "ana@email.com", role: "Postulante", status: "Suspendido", joined: "25 Oct 2025", applications: 3 },
    { id: 5, name: "Comercial del Oriente", email: "info@comercial.pe", role: "Empleador", status: "Activo", joined: "24 Oct 2025", jobs: 5 },
    { id: 6, name: "Luis Ramirez", email: "luis@email.com", role: "Postulante", status: "Activo", joined: "23 Oct 2025", applications: 8 },
  ]);

  // Estados para ofertas
  const [jobs, setJobs] = useState<Job[]>([
    { id: 1, title: "Desarrollador Full Stack", company: "Tech Solutions SAC", status: "Activa", posted: "28 Oct 2025", applicants: 15, reports: 0, salary: "S/. 3,500 - 5,000", location: "Iquitos, Loreto" },
    { id: 2, title: "Contador Senior", company: "Consultoría Amazónica", status: "Activa", posted: "26 Oct 2025", applicants: 8, reports: 0, salary: "S/. 2,800 - 4,000", location: "Yurimaguas, Loreto" },
    { id: 3, title: "Gerente de Ventas", company: "Comercial del Oriente", status: "Cerrada", posted: "20 Oct 2025", applicants: 23, reports: 1, salary: "S/. 4,000 - 6,000", location: "Iquitos, Loreto" },
    { id: 4, title: "Diseñador UX/UI", company: "Digital Amazonia", status: "Activa", posted: "27 Oct 2025", applicants: 12, reports: 0, salary: "S/. 3,000 - 4,500", location: "Remoto" },
    { id: 5, title: "Analista de Datos", company: "Tech Solutions SAC", status: "Activa", posted: "29 Oct 2025", applicants: 6, reports: 0, salary: "S/. 3,200 - 4,800", location: "Iquitos, Loreto" },
  ]);

  // Estados para reportes
  const [reports, setReports] = useState<Report[]>([
    { id: 1, type: "Usuario", subject: "Comportamiento inapropiado", reporter: "Ana Torres", reported: "Carlos Mendoza", date: "29 Oct 2025", status: "Pendiente", description: "El usuario ha enviado mensajes inapropiados a través del chat de la plataforma." },
    { id: 2, type: "Oferta", subject: "Contenido engañoso", reporter: "María García", reported: "Oferta: Vendedor Comisionista", date: "28 Oct 2025", status: "En revisión", description: "La oferta promete salarios que no se condicen con la realidad del mercado." },
    { id: 3, type: "Usuario", subject: "Spam", reporter: "Juan Pérez", reported: "Tech Spam Inc", date: "27 Oct 2025", status: "Resuelto", description: "La empresa envía correos masivos no solicitados." },
    { id: 4, type: "Oferta", subject: "Información falsa", reporter: "Luis Ramirez", reported: "Oferta: Gerente General", date: "26 Oct 2025", status: "Pendiente", description: "Los requisitos y beneficios no coinciden con la realidad de la empresa." },
  ]);

  // Estados para diálogos
  const [editUserDialog, setEditUserDialog] = useState(false);
  const [deleteUserDialog, setDeleteUserDialog] = useState(false);
  const [editJobDialog, setEditJobDialog] = useState(false);
  const [deleteJobDialog, setDeleteJobDialog] = useState(false);
  const [viewReportDialog, setViewReportDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  // Estados para filtros
  const [userSearchTerm, setUserSearchTerm] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("all");
  const [userStatusFilter, setUserStatusFilter] = useState("all");
  const [jobSearchTerm, setJobSearchTerm] = useState("");
  const [jobStatusFilter, setJobStatusFilter] = useState("all");
  const [reportStatusFilter, setReportStatusFilter] = useState("all");

  // CRUD Usuarios
  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setEditUserDialog(true);
  };

  const handleSaveUser = () => {
    if (selectedUser) {
      setUsers(users.map(u => u.id === selectedUser.id ? selectedUser : u));
      toast.success("Usuario actualizado", {
        description: `Los datos de ${selectedUser.name} han sido actualizados correctamente.`
      });
      setEditUserDialog(false);
      setSelectedUser(null);
    }
  };

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user);
    setDeleteUserDialog(true);
  };

  const confirmDeleteUser = () => {
    if (selectedUser) {
      setUsers(users.filter(u => u.id !== selectedUser.id));
      toast.success("Usuario eliminado", {
        description: `${selectedUser.name} ha sido eliminado del sistema.`
      });
      setDeleteUserDialog(false);
      setSelectedUser(null);
    }
  };

  const handleChangeUserStatus = (userId: number, newStatus: User["status"]) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: newStatus } : u));
    const statusMessages = {
      "Activo": "activado",
      "Suspendido": "suspendido",
      "Bloqueado": "bloqueado"
    };
    toast.success(`Usuario ${statusMessages[newStatus]}`, {
      description: `El usuario ha sido ${statusMessages[newStatus]} correctamente.`
    });
  };

  // CRUD Ofertas
  const handleEditJob = (job: Job) => {
    setSelectedJob(job);
    setEditJobDialog(true);
  };

  const handleSaveJob = () => {
    if (selectedJob) {
      setJobs(jobs.map(j => j.id === selectedJob.id ? selectedJob : j));
      toast.success("Oferta actualizada", {
        description: `La oferta "${selectedJob.title}" ha sido actualizada correctamente.`
      });
      setEditJobDialog(false);
      setSelectedJob(null);
    }
  };

  const handleDeleteJob = (job: Job) => {
    setSelectedJob(job);
    setDeleteJobDialog(true);
  };

  const confirmDeleteJob = () => {
    if (selectedJob) {
      setJobs(jobs.filter(j => j.id !== selectedJob.id));
      toast.success("Oferta eliminada", {
        description: `La oferta "${selectedJob.title}" ha sido eliminada del sistema.`
      });
      setDeleteJobDialog(false);
      setSelectedJob(null);
    }
  };

  const handleChangeJobStatus = (jobId: number, newStatus: Job["status"]) => {
    setJobs(jobs.map(j => j.id === jobId ? { ...j, status: newStatus } : j));
    const statusMessages = {
      "Activa": "activada",
      "Cerrada": "cerrada",
      "Suspendida": "suspendida"
    };
    toast.success(`Oferta ${statusMessages[newStatus]}`, {
      description: `La oferta ha sido ${statusMessages[newStatus]} correctamente.`
    });
  };

  // CRUD Reportes
  const handleViewReport = (report: Report) => {
    setSelectedReport(report);
    setViewReportDialog(true);
  };

  const handleChangeReportStatus = (reportId: number, newStatus: Report["status"]) => {
    setReports(reports.map(r => r.id === reportId ? { ...r, status: newStatus } : r));
    toast.success("Reporte actualizado", {
      description: `El reporte ha sido marcado como ${newStatus.toLowerCase()}.`
    });
    setViewReportDialog(false);
  };

  const handleDeleteReport = (reportId: number) => {
    setReports(reports.filter(r => r.id !== reportId));
    toast.success("Reporte eliminado", {
      description: "El reporte ha sido eliminado del sistema."
    });
    setViewReportDialog(false);
  };

  // Filtros
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(userSearchTerm.toLowerCase()) || 
                         user.email.toLowerCase().includes(userSearchTerm.toLowerCase());
    const matchesRole = userRoleFilter === "all" || user.role === userRoleFilter;
    const matchesStatus = userStatusFilter === "all" || user.status === userStatusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(jobSearchTerm.toLowerCase()) || 
                         job.company.toLowerCase().includes(jobSearchTerm.toLowerCase());
    const matchesStatus = jobStatusFilter === "all" || job.status === jobStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredReports = reports.filter(report => {
    const matchesStatus = reportStatusFilter === "all" || report.status === reportStatusFilter;
    return matchesStatus;
  });

  // Estadísticas
  const stats = [
    { 
      icon: Users, 
      label: "Total Usuarios", 
      value: users.length.toString(), 
      change: `${users.filter(u => u.status === "Activo").length} activos`, 
      color: "text-blue-600 bg-blue-100" 
    },
    { 
      icon: Briefcase, 
      label: "Ofertas Activas", 
      value: jobs.filter(j => j.status === "Activa").length.toString(), 
      change: `${jobs.length} ofertas totales`, 
      color: "text-green-600 bg-green-100" 
    },
    { 
      icon: TrendingUp, 
      label: "Postulaciones", 
      value: jobs.reduce((acc, job) => acc + job.applicants, 0).toString(), 
      change: "En todas las ofertas", 
      color: "text-purple-600 bg-purple-100" 
    },
    { 
      icon: AlertCircle, 
      label: "Reportes Pendientes", 
      value: reports.filter(r => r.status === "Pendiente").length.toString(), 
      change: "Requieren atención", 
      color: "text-red-600 bg-red-100" 
    }
  ];

  // Vista Panel de Control
  if (currentView === "panel") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <h1 className="text-3xl mb-2">Panel de Administración</h1>
            <p className="text-gray-600">Vista general de la plataforma Maynas Conecta</p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-6">
            {stats.map((stat, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow relative overflow-hidden">
                <div className={`absolute inset-0 opacity-5 ${stat.color.replace('text-', 'bg-').split(' ')[0]}`}></div>
                <CardContent className="pt-6 relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-14 h-14 rounded-xl ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-7 h-7" />
                    </div>
                  </div>
                  <p className="text-3xl mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600 mb-2">{stat.label}</p>
                  <p className="text-xs text-gray-500">{stat.change}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Recent Users */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Usuarios Recientes</CardTitle>
                    <CardDescription>Últimos registros en la plataforma</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.slice(0, 5).map((user) => (
                    <div key={user.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{user.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.role} • {user.joined}</p>
                        </div>
                      </div>
                      <Badge variant={user.status === "Activo" ? "default" : "secondary"}>
                        {user.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Reports */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Reportes Recientes</CardTitle>
                    <CardDescription>Últimos reportes de usuarios</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reports.slice(0, 4).map((report) => (
                    <div key={report.id} className="flex items-start justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">{report.type}</Badge>
                          <Badge 
                            variant={
                              report.status === "Pendiente" ? "destructive" : 
                              report.status === "En revisión" ? "default" : 
                              "secondary"
                            }
                            className="text-xs"
                          >
                            {report.status}
                          </Badge>
                        </div>
                        <p className="text-sm mb-1">{report.subject}</p>
                        <p className="text-xs text-gray-500">Reportado: {report.reported}</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleViewReport(report)}
                      >
                        Ver
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Vista Usuarios
  if (currentView === "usuarios") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <h1 className="text-3xl mb-2">Gestión de Usuarios</h1>
            <p className="text-gray-600">Administra los usuarios de la plataforma</p>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="search-user">Buscar usuario</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      id="search-user" 
                      placeholder="Nombre o email..." 
                      className="pl-10" 
                      value={userSearchTerm}
                      onChange={(e) => setUserSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="filter-role">Rol</Label>
                  <Select value={userRoleFilter} onValueChange={setUserRoleFilter}>
                    <SelectTrigger id="filter-role">
                      <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="Postulante">Postulante</SelectItem>
                      <SelectItem value="Empleador">Empleador</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="filter-status">Estado</Label>
                  <Select value={userStatusFilter} onValueChange={setUserStatusFilter}>
                    <SelectTrigger id="filter-status">
                      <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="Activo">Activo</SelectItem>
                      <SelectItem value="Suspendido">Suspendido</SelectItem>
                      <SelectItem value="Bloqueado">Bloqueado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Users Table */}
          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Rol</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Fecha Registro</TableHead>
                    <TableHead>Actividad</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{user.role}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            user.status === "Activo" ? "default" : 
                            user.status === "Suspendido" ? "secondary" : 
                            "destructive"
                          }
                        >
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">{user.joined}</TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {user.applications ? `${user.applications} postulaciones` : `${user.jobs} ofertas`}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEditUser(user)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleChangeUserStatus(user.id, "Activo")}
                              disabled={user.status === "Activo"}
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Activar
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleChangeUserStatus(user.id, "Suspendido")}
                              className="text-orange-600"
                              disabled={user.status === "Suspendido"}
                            >
                              <AlertCircle className="w-4 h-4 mr-2" />
                              Suspender
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleChangeUserStatus(user.id, "Bloqueado")}
                              className="text-red-600"
                              disabled={user.status === "Bloqueado"}
                            >
                              <Ban className="w-4 h-4 mr-2" />
                              Bloquear
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleDeleteUser(user)}
                              className="text-red-600"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Eliminar
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {filteredUsers.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <UserX className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No se encontraron usuarios</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Edit User Dialog */}
        <Dialog open={editUserDialog} onOpenChange={setEditUserDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Editar Usuario</DialogTitle>
              <DialogDescription>
                Modifica la información del usuario
              </DialogDescription>
            </DialogHeader>
            {selectedUser && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="edit-name">Nombre</Label>
                  <Input
                    id="edit-name"
                    value={selectedUser.name}
                    onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-email">Email</Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={selectedUser.email}
                    onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-role">Rol</Label>
                  <Select 
                    value={selectedUser.role} 
                    onValueChange={(value) => setSelectedUser({ ...selectedUser, role: value as User["role"] })}
                  >
                    <SelectTrigger id="edit-role">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Postulante">Postulante</SelectItem>
                      <SelectItem value="Empleador">Empleador</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-status">Estado</Label>
                  <Select 
                    value={selectedUser.status} 
                    onValueChange={(value) => setSelectedUser({ ...selectedUser, status: value as User["status"] })}
                  >
                    <SelectTrigger id="edit-status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Activo">Activo</SelectItem>
                      <SelectItem value="Suspendido">Suspendido</SelectItem>
                      <SelectItem value="Bloqueado">Bloqueado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditUserDialog(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSaveUser}>
                Guardar Cambios
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete User Dialog */}
        <Dialog open={deleteUserDialog} onOpenChange={setDeleteUserDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Eliminar Usuario</DialogTitle>
              <DialogDescription>
                ¿Estás seguro de que deseas eliminar este usuario? Esta acción no se puede deshacer.
              </DialogDescription>
            </DialogHeader>
            {selectedUser && (
              <div className="py-4">
                <div className="flex items-center gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
                  <Avatar>
                    <AvatarFallback>{selectedUser.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm">{selectedUser.name}</p>
                    <p className="text-xs text-gray-500">{selectedUser.email}</p>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteUserDialog(false)}>
                Cancelar
              </Button>
              <Button variant="destructive" onClick={confirmDeleteUser}>
                Eliminar Usuario
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Vista Ofertas
  if (currentView === "ofertas") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <h1 className="text-3xl mb-2">Gestión de Ofertas</h1>
            <p className="text-gray-600">Modera y administra las ofertas de trabajo</p>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="search-job">Buscar oferta</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      id="search-job" 
                      placeholder="Título o empresa..." 
                      className="pl-10"
                      value={jobSearchTerm}
                      onChange={(e) => setJobSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="filter-job-status">Estado</Label>
                  <Select value={jobStatusFilter} onValueChange={setJobStatusFilter}>
                    <SelectTrigger id="filter-job-status">
                      <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="Activa">Activa</SelectItem>
                      <SelectItem value="Cerrada">Cerrada</SelectItem>
                      <SelectItem value="Suspendida">Suspendida</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Jobs List */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg mb-1">{job.title}</h3>
                          <p className="text-gray-600 mb-2">{job.company}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>📍 {job.location}</span>
                            <span>💰 {job.salary}</span>
                            <span>👥 {job.applicants} postulantes</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge 
                            variant={
                              job.status === "Activa" ? "default" : 
                              job.status === "Cerrada" ? "secondary" : 
                              "destructive"
                            }
                          >
                            {job.status}
                          </Badge>
                          {job.reports > 0 && (
                            <Badge variant="destructive">
                              {job.reports} reporte{job.reports !== 1 ? 's' : ''}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span>Publicado: {job.posted}</span>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="ml-4">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditJob(job)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleChangeJobStatus(job.id, "Activa")}
                          disabled={job.status === "Activa"}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Activar
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleChangeJobStatus(job.id, "Suspendida")}
                          className="text-orange-600"
                          disabled={job.status === "Suspendida"}
                        >
                          <AlertCircle className="w-4 h-4 mr-2" />
                          Suspender
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleChangeJobStatus(job.id, "Cerrada")}
                          disabled={job.status === "Cerrada"}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Cerrar
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDeleteJob(job)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredJobs.length === 0 && (
              <Card>
                <CardContent className="text-center py-12 text-gray-500">
                  <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No se encontraron ofertas</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Edit Job Dialog */}
        <Dialog open={editJobDialog} onOpenChange={setEditJobDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Editar Oferta</DialogTitle>
              <DialogDescription>
                Modifica la información de la oferta de trabajo
              </DialogDescription>
            </DialogHeader>
            {selectedJob && (
              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                <div>
                  <Label htmlFor="edit-job-title">Título</Label>
                  <Input
                    id="edit-job-title"
                    value={selectedJob.title}
                    onChange={(e) => setSelectedJob({ ...selectedJob, title: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-job-company">Empresa</Label>
                  <Input
                    id="edit-job-company"
                    value={selectedJob.company}
                    onChange={(e) => setSelectedJob({ ...selectedJob, company: e.target.value })}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-job-location">Ubicación</Label>
                    <Input
                      id="edit-job-location"
                      value={selectedJob.location}
                      onChange={(e) => setSelectedJob({ ...selectedJob, location: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="edit-job-salary">Salario</Label>
                    <Input
                      id="edit-job-salary"
                      value={selectedJob.salary}
                      onChange={(e) => setSelectedJob({ ...selectedJob, salary: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="edit-job-status">Estado</Label>
                  <Select 
                    value={selectedJob.status} 
                    onValueChange={(value) => setSelectedJob({ ...selectedJob, status: value as Job["status"] })}
                  >
                    <SelectTrigger id="edit-job-status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Activa">Activa</SelectItem>
                      <SelectItem value="Cerrada">Cerrada</SelectItem>
                      <SelectItem value="Suspendida">Suspendida</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditJobDialog(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSaveJob}>
                Guardar Cambios
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Job Dialog */}
        <Dialog open={deleteJobDialog} onOpenChange={setDeleteJobDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Eliminar Oferta</DialogTitle>
              <DialogDescription>
                ¿Estás seguro de que deseas eliminar esta oferta? Esta acción no se puede deshacer.
              </DialogDescription>
            </DialogHeader>
            {selectedJob && (
              <div className="py-4">
                <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm mb-1">{selectedJob.title}</p>
                  <p className="text-xs text-gray-500">{selectedJob.company}</p>
                  <p className="text-xs text-gray-500 mt-2">{selectedJob.applicants} postulantes afectados</p>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteJobDialog(false)}>
                Cancelar
              </Button>
              <Button variant="destructive" onClick={confirmDeleteJob}>
                Eliminar Oferta
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Vista Reportes
  if (currentView === "reportes") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <h1 className="text-3xl mb-2">Gestión de Reportes</h1>
            <p className="text-gray-600">Revisa y gestiona los reportes de usuarios</p>
          </div>

          {/* Filter */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="filter-report-status">Estado</Label>
                  <Select value={reportStatusFilter} onValueChange={setReportStatusFilter}>
                    <SelectTrigger id="filter-report-status">
                      <SelectValue placeholder="Todos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="Pendiente">Pendiente</SelectItem>
                      <SelectItem value="En revisión">En revisión</SelectItem>
                      <SelectItem value="Resuelto">Resuelto</SelectItem>
                      <SelectItem value="Rechazado">Rechazado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reports List */}
          <div className="space-y-4">
            {filteredReports.map((report) => (
              <Card key={report.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="outline">{report.type}</Badge>
                        <Badge 
                          variant={
                            report.status === "Pendiente" ? "destructive" : 
                            report.status === "En revisión" ? "default" : 
                            report.status === "Resuelto" ? "secondary" :
                            "outline"
                          }
                        >
                          {report.status}
                        </Badge>
                      </div>
                      <h3 className="text-lg mb-2">{report.subject}</h3>
                      <div className="space-y-1 text-sm text-gray-600 mb-3">
                        <p>📝 Reportado: <span className="text-gray-900">{report.reported}</span></p>
                        <p>👤 Reportado por: <span className="text-gray-900">{report.reporter}</span></p>
                        <p>📅 Fecha: <span className="text-gray-900">{report.date}</span></p>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">{report.description}</p>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewReport(report)}
                      className="ml-4"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Ver Detalles
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredReports.length === 0 && (
              <Card>
                <CardContent className="text-center py-12 text-gray-500">
                  <AlertCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No se encontraron reportes</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* View Report Dialog */}
        <Dialog open={viewReportDialog} onOpenChange={setViewReportDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Detalles del Reporte</DialogTitle>
              <DialogDescription>
                Revisa la información completa del reporte
              </DialogDescription>
            </DialogHeader>
            {selectedReport && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{selectedReport.type}</Badge>
                  <Badge 
                    variant={
                      selectedReport.status === "Pendiente" ? "destructive" : 
                      selectedReport.status === "En revisión" ? "default" : 
                      selectedReport.status === "Resuelto" ? "secondary" :
                      "outline"
                    }
                  >
                    {selectedReport.status}
                  </Badge>
                </div>
                
                <div>
                  <Label>Asunto</Label>
                  <p className="text-sm mt-1">{selectedReport.subject}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Reportado</Label>
                    <p className="text-sm mt-1">{selectedReport.reported}</p>
                  </div>
                  <div>
                    <Label>Reportado por</Label>
                    <p className="text-sm mt-1">{selectedReport.reporter}</p>
                  </div>
                </div>

                <div>
                  <Label>Fecha</Label>
                  <p className="text-sm mt-1">{selectedReport.date}</p>
                </div>

                <div>
                  <Label>Descripción</Label>
                  <p className="text-sm mt-1 p-3 bg-gray-50 rounded-lg border">
                    {selectedReport.description}
                  </p>
                </div>

                <div className="border-t pt-4">
                  <Label>Cambiar Estado</Label>
                  <div className="flex gap-2 mt-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleChangeReportStatus(selectedReport.id, "En revisión")}
                      disabled={selectedReport.status === "En revisión"}
                    >
                      En Revisión
                    </Button>
                    <Button 
                      size="sm" 
                      variant="default"
                      onClick={() => handleChangeReportStatus(selectedReport.id, "Resuelto")}
                      disabled={selectedReport.status === "Resuelto"}
                    >
                      Marcar como Resuelto
                    </Button>
                    <Button 
                      size="sm" 
                      variant="secondary"
                      onClick={() => handleChangeReportStatus(selectedReport.id, "Rechazado")}
                      disabled={selectedReport.status === "Rechazado"}
                    >
                      Rechazar
                    </Button>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => {
                  if (selectedReport) handleDeleteReport(selectedReport.id);
                }}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Eliminar Reporte
              </Button>
              <Button onClick={() => setViewReportDialog(false)}>
                Cerrar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return null;
}
