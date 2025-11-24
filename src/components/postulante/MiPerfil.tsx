import { useState } from "react";
import { Edit, Mail, Phone, MapPinIcon, Briefcase, Award, GraduationCap } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { toast } from "sonner@2.0.3";

export function MiPerfil() {
  const [profileData, setProfileData] = useState({
    name: "Juan Pérez",
    email: "juan.perez@email.com",
    phone: "+51 965 123 456",
    location: "Iquitos, Loreto",
    about: "Profesional con más de 5 años de experiencia en desarrollo de software y tecnologías web. Apasionado por crear soluciones innovadoras que generen impacto positivo.",
    skills: ["JavaScript", "React", "Node.js", "Python", "SQL"],
    experience: "5 años",
    education: "Ingeniería de Sistemas - UNAP"
  });

  const [editProfileDialog, setEditProfileDialog] = useState(false);

  const handleSaveProfile = () => {
    toast.success("Perfil actualizado", {
      description: "Tus datos han sido actualizados correctamente"
    });
    setEditProfileDialog(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-4xl">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2">Mi Perfil</h1>
            <p className="text-gray-600 text-sm sm:text-base">Administra tu información personal y profesional</p>
          </div>
          <Button onClick={() => setEditProfileDialog(true)} className="w-full sm:w-auto">
            <Edit className="w-4 h-4 mr-2" />
            Editar Perfil
          </Button>
        </div>

        {/* Profile Header Card - Responsive */}
        <Card className="mb-6 shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0 shadow-lg">
                {profileData.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1 text-center sm:text-left w-full min-w-0">
                <h2 className="text-xl sm:text-2xl mb-3">{profileData.name}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600">
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{profileData.email}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    <span>{profileData.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <MapPinIcon className="w-4 h-4 flex-shrink-0" />
                    <span>{profileData.location}</span>
                  </div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <Briefcase className="w-4 h-4 flex-shrink-0" />
                    <span>{profileData.experience} de experiencia</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* About Section */}
        <Card className="mb-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">Sobre Mí</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{profileData.about}</p>
          </CardContent>
        </Card>

        {/* Skills Section */}
        <Card className="mb-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">Habilidades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {profileData.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-xs sm:text-sm bg-blue-50 text-blue-700 hover:bg-blue-100">
                  <Award className="w-3 h-3 mr-1" />
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Education Section */}
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">Educación</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm sm:text-base">{profileData.education}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit Profile Dialog - Responsive */}
      <Dialog open={editProfileDialog} onOpenChange={setEditProfileDialog}>
        <DialogContent className="max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Editar Perfil</DialogTitle>
            <DialogDescription className="text-sm">
              Actualiza tu información personal y profesional
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-name" className="text-sm">Nombre Completo</Label>
              <Input
                id="edit-name"
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-email" className="text-sm">Email</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="edit-phone" className="text-sm">Teléfono</Label>
                <Input
                  id="edit-phone"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="mt-1.5"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="edit-location" className="text-sm">Ubicación</Label>
              <Input
                id="edit-location"
                value={profileData.location}
                onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="edit-experience" className="text-sm">Años de Experiencia</Label>
              <Input
                id="edit-experience"
                value={profileData.experience}
                onChange={(e) => setProfileData({ ...profileData, experience: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="edit-education" className="text-sm">Educación</Label>
              <Input
                id="edit-education"
                value={profileData.education}
                onChange={(e) => setProfileData({ ...profileData, education: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="edit-about" className="text-sm">Sobre Mí</Label>
              <Textarea
                id="edit-about"
                className="min-h-24 sm:min-h-32 mt-1.5 text-sm"
                value={profileData.about}
                onChange={(e) => setProfileData({ ...profileData, about: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setEditProfileDialog(false)} className="w-full sm:w-auto">
              Cancelar
            </Button>
            <Button onClick={handleSaveProfile} className="w-full sm:w-auto">
              Guardar Cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
