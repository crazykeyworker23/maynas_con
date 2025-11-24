import { useState } from "react";
import { Edit, Building2, Users, MapPin, Mail, Phone, Globe } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { toast } from "sonner@2.0.3";

interface CompanyProfile {
  name: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  email: string;
  phone: string;
  description: string;
}

export function PerfilEmpresa() {
  const [profile, setProfile] = useState<CompanyProfile>({
    name: "Tech Solutions SAC",
    industry: "Tecnología",
    size: "11-50 empleados",
    location: "Iquitos, Loreto, Perú",
    website: "www.techsolutions.pe",
    email: "contacto@techsolutions.pe",
    phone: "+51 965 111 222",
    description: "Empresa líder en soluciones tecnológicas para la Amazonía peruana. Nos especializamos en desarrollo de software, consultoría TI y transformación digital."
  });

  const [editDialog, setEditDialog] = useState(false);

  const handleSave = () => {
    toast.success("Perfil actualizado", {
      description: "Los datos de tu empresa han sido actualizados"
    });
    setEditDialog(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-4xl">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2">Perfil de Empresa</h1>
            <p className="text-gray-600 text-sm sm:text-base">Administra la información de tu empresa</p>
          </div>
          <Button className="w-full sm:w-auto" onClick={() => setEditDialog(true)}>
            <Edit className="w-4 h-4 mr-2" />
            Editar Perfil
          </Button>
        </div>

        {/* Company Header */}
        <Card className="mb-6 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0 shadow-lg">
                {profile.name.substring(0, 2).toUpperCase()}
              </div>
              <div className="flex-1 text-center sm:text-left w-full">
                <h2 className="text-xl sm:text-2xl mb-3">{profile.name}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <Building2 className="w-4 h-4 flex-shrink-0" />
                    <span>{profile.industry}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <Users className="w-4 h-4 flex-shrink-0" />
                    <span>{profile.size}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    <span>{profile.location}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{profile.email}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company Description */}
        <Card className="mb-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">Sobre la Empresa</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{profile.description}</p>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">Información de Contacto</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm text-gray-600">Sitio Web</Label>
                <p className="text-sm sm:text-base mt-1 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gray-400" />
                  {profile.website}
                </p>
              </div>
              <div>
                <Label className="text-sm text-gray-600">Teléfono</Label>
                <p className="text-sm sm:text-base mt-1 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  {profile.phone}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Edit Company Dialog */}
        <Dialog open={editDialog} onOpenChange={setEditDialog}>
          <DialogContent className="max-w-2xl mx-4 max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Editar Perfil de Empresa</DialogTitle>
              <DialogDescription>
                Actualiza la información de tu empresa
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="company-name">Nombre de la Empresa</Label>
                <Input
                  id="company-name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company-industry">Industria</Label>
                  <Input
                    id="company-industry"
                    value={profile.industry}
                    onChange={(e) => setProfile({ ...profile, industry: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="company-size">Tamaño</Label>
                  <Select value={profile.size} onValueChange={(value) => setProfile({ ...profile, size: value })}>
                    <SelectTrigger id="company-size">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10 empleados">1-10 empleados</SelectItem>
                      <SelectItem value="11-50 empleados">11-50 empleados</SelectItem>
                      <SelectItem value="51-200 empleados">51-200 empleados</SelectItem>
                      <SelectItem value="201-500 empleados">201-500 empleados</SelectItem>
                      <SelectItem value="500+ empleados">500+ empleados</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="company-location">Ubicación</Label>
                <Input
                  id="company-location"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company-website">Sitio Web</Label>
                  <Input
                    id="company-website"
                    value={profile.website}
                    onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="company-phone">Teléfono</Label>
                  <Input
                    id="company-phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="company-email">Email</Label>
                <Input
                  id="company-email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="company-description">Descripción</Label>
                <Textarea
                  id="company-description"
                  className="min-h-32"
                  value={profile.description}
                  onChange={(e) => setProfile({ ...profile, description: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button variant="outline" onClick={() => setEditDialog(false)} className="w-full sm:w-auto">
                Cancelar
              </Button>
              <Button onClick={handleSave} className="w-full sm:w-auto">
                Guardar Cambios
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
