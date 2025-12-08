import { useState, useEffect } from "react";
import { Users, Briefcase, TrendingUp, AlertCircle, Search, MoreVertical, Eye, Ban, UserCheck, Edit, Trash2, CheckCircle, XCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { toast } from "sonner@2.0.3";
import { getUsuarios, getRoles } from "../../api/api";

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

interface AdministradorDashboardProps {
  currentView: "panel" | "usuarios" | "ofertas" | "reportes";
}

export function DashboardAdmin({ currentView }: AdministradorDashboardProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState([]);
  const [editUserDialog, setEditUserDialog] = useState(false);
  const [deleteUserDialog, setDeleteUserDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userSearchTerm, setUserSearchTerm] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("all");
  const [userStatusFilter, setUserStatusFilter] = useState("all");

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

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(userSearchTerm.toLowerCase()) || 
                         user.email.toLowerCase().includes(userSearchTerm.toLowerCase());
    const matchesRole = userRoleFilter === "all" || user.role === userRoleFilter;
    const matchesStatus = userStatusFilter === "all" || user.status === userStatusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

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
      value: "856", 
      change: "Total ofertas", 
      color: "text-green-600 bg-green-100" 
    },
    { 
      icon: TrendingUp, 
      label: "Postulaciones", 
      value: "12,456", 
      change: "Total aplicaciones", 
      color: "text-purple-600 bg-purple-100" 
    },
    { 
      icon: AlertCircle, 
      label: "Reportes Pendientes", 
      value: "8", 
      change: "Requieren atención", 
      color: "text-red-600 bg-red-100" 
    }
  ];

  useEffect(() => {
    if (currentView === "usuarios") {
      let rolesDataCache = [];
      getRoles()
        .then((rolesData) => {
          setRoles(rolesData);
          rolesDataCache = rolesData;
          return getUsuarios();
        })
        .then((data) => {
          // Mapear los datos de la API al formato del frontend
          const mapped = data.map((u) => {
            let userRoles = [];
            if (u.roles && u.roles.length > 0 && rolesDataCache.length > 0) {
              userRoles = u.roles.map(roleKey => {
                const found = rolesDataCache.find(r => r.name === roleKey || r.id === roleKey);
                if (found) {
                  if (found.name === "employers") return "Empleador";
                  if (found.name === "applicants") return "Postulante";
                  if (found.name === "administrator") return "Administrador";
                  return found.name;
                }
                return roleKey;
              });
            } else {
              userRoles = ["Desconocido"];
            }
            return {
              id: u.id,
              name: u.ususis_vc_ema, // Cambia por nombre real si tienes ese campo
              email: u.ususis_vc_ema,
              role: userRoles.join(", "),
              status: u.is_active ? "Activo" : "Suspendido",
              joined: u.ususis_dt_fecnac || "-",
              applications: 0,
              jobs: 0,
            };
          });
          setUsers(mapped);
        })
        .catch((err) => {
          setUsers([]);
          toast.error("No se pudo cargar la lista de usuarios", {
            description: err.message || "Error de autenticación o conexión"
          });
        });
    }
  }, [currentView]);

  if (currentView === "panel") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
          <div className="mb-8 sm:mb-10">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2">Panel de Administración</h1>
            <p className="text-gray-600 text-sm sm:text-base">Vista general de la plataforma Maynas Conecta</p>
          </div>

          {/* Stats Grid - Responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
            {stats.map((stat, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 relative overflow-hidden border-0 shadow-lg">
                <div className={`absolute inset-0 opacity-5 ${stat.color.replace('text-', 'bg-').split(' ')[0]}`}></div>
                <CardContent className="pt-6 relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${stat.color} flex items-center justify-center shadow-lg`}>
                      <stat.icon className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl mb-1">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-gray-600 mb-2">{stat.label}</p>
                  <p className="text-xs text-gray-500">{stat.change}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Content Grid - Responsive */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Users */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Usuarios Recientes</CardTitle>
                <CardDescription className="text-sm">Últimos registros en la plataforma</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.slice(0, 5).map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <Avatar className="flex-shrink-0">
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                            {user.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm truncate">{user.name}</p>
                          <p className="text-xs text-gray-500 truncate">{user.role} • {user.joined}</p>
                        </div>
                      </div>
                      <Badge variant={user.status === "Activo" ? "default" : "secondary"} className="ml-2 flex-shrink-0">
                        {user.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Activity Chart Placeholder */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Actividad Reciente</CardTitle>
                <CardDescription className="text-sm">Últimas 24 horas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
                  <p className="text-gray-500 text-sm">Gráfico de actividad</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === "usuarios") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2">Gestión de Usuarios</h1>
            <p className="text-gray-600 text-sm sm:text-base">Administra los usuarios de la plataforma</p>
          </div>

          {/* Filters - Responsive */}
          <Card className="mb-6 shadow-lg border-0">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <Label htmlFor="search-user" className="text-sm">Buscar usuario</Label>
                  <div className="relative mt-1.5">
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
                  <Label htmlFor="filter-role" className="text-sm">Rol</Label>
                  <Select value={userRoleFilter} onValueChange={setUserRoleFilter}>
                    <SelectTrigger id="filter-role" className="mt-1.5">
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
                  <Label htmlFor="filter-status" className="text-sm">Estado</Label>
                  <Select value={userStatusFilter} onValueChange={setUserStatusFilter}>
                    <SelectTrigger id="filter-status" className="mt-1.5">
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

          {/* Users Table - Responsive */}
          <Card className="shadow-lg border-0 overflow-hidden">
            <CardContent className="p-0">
              {/* Desktop Table */}
              <div className="hidden lg:block overflow-x-auto">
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
                              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                                {user.name[0]}
                              </AvatarFallback>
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
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden divide-y">
                {filteredUsers.map((user) => (
                  <div key={user.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <Avatar>
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                            {user.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm truncate">{user.name}</p>
                          <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="flex-shrink-0">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEditUser(user)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDeleteUser(user)} className="text-red-600">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">{user.role}</Badge>
                      <Badge 
                        variant={
                          user.status === "Activo" ? "default" : 
                          user.status === "Suspendido" ? "secondary" : 
                          "destructive"
                        }
                        className="text-xs"
                      >
                        {user.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500">
                      Registrado: {user.joined} • {user.applications ? `${user.applications} postulaciones` : `${user.jobs} ofertas`}
                    </p>
                  </div>
                ))}
              </div>

              {filteredUsers.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No se encontraron usuarios</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Edit User Dialog */}
        <Dialog open={editUserDialog} onOpenChange={setEditUserDialog}>
          <DialogContent className="max-w-md mx-4">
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
            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button variant="outline" onClick={() => setEditUserDialog(false)} className="w-full sm:w-auto">
                Cancelar
              </Button>
              <Button onClick={handleSaveUser} className="w-full sm:w-auto">
                Guardar Cambios
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete User Dialog */}
        <Dialog open={deleteUserDialog} onOpenChange={setDeleteUserDialog}>
          <DialogContent className="max-w-md mx-4">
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
            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button variant="outline" onClick={() => setDeleteUserDialog(false)} className="w-full sm:w-auto">
                Cancelar
              </Button>
              <Button variant="destructive" onClick={confirmDeleteUser} className="w-full sm:w-auto">
                Eliminar Usuario
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <div className="text-center py-20">
          <h2 className="text-2xl sm:text-3xl mb-4">Vista en Desarrollo</h2>
          <p className="text-gray-600">Esta sección estará disponible próximamente</p>
        </div>
      </div>
    </div>
  );
}
