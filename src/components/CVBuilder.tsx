import { useState } from "react";
import { Plus, Trash2, Download, Eye, Save, FileText, User, Briefcase, GraduationCap, Languages, Award, Phone, Mail, MapPin, Calendar, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { toast } from "sonner@2.0.3";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  photo?: string;
}

interface Experience {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

interface Skill {
  id: string;
  name: string;
  level: "basico" | "intermedio" | "avanzado" | "experto";
}

interface Language {
  id: string;
  language: string;
  level: "basico" | "intermedio" | "avanzado" | "nativo";
}

interface Reference {
  id: string;
  name: string;
  position: string;
  company: string;
  phone: string;
  email: string;
}

export function CVBuilder() {
  const [activeTab, setActiveTab] = useState("personal");
  const [showPreview, setShowPreview] = useState(false);

  // Personal Information
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
  });

  // Experience
  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: "1",
      position: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    },
  ]);

  // Education
  const [education, setEducation] = useState<Education[]>([
    {
      id: "1",
      degree: "",
      institution: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    },
  ]);

  // Skills
  const [skills, setSkills] = useState<Skill[]>([]);
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillLevel, setNewSkillLevel] = useState<"basico" | "intermedio" | "avanzado" | "experto">("intermedio");

  // Languages
  const [languages, setLanguages] = useState<Language[]>([]);
  const [newLanguage, setNewLanguage] = useState("");
  const [newLanguageLevel, setNewLanguageLevel] = useState<"basico" | "intermedio" | "avanzado" | "nativo">("intermedio");

  // References
  const [references, setReferences] = useState<Reference[]>([]);

  // Experience handlers
  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        id: Date.now().toString(),
        position: "",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
      },
    ]);
  };

  const removeExperience = (id: string) => {
    setExperiences(experiences.filter((exp) => exp.id !== id));
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    setExperiences(
      experiences.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    );
  };

  // Education handlers
  const addEducation = () => {
    setEducation([
      ...education,
      {
        id: Date.now().toString(),
        degree: "",
        institution: "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
      },
    ]);
  };

  const removeEducation = (id: string) => {
    setEducation(education.filter((edu) => edu.id !== id));
  };

  const updateEducation = (id: string, field: keyof Education, value: any) => {
    setEducation(
      education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    );
  };

  // Skill handlers
  const addSkill = () => {
    if (newSkillName.trim()) {
      setSkills([
        ...skills,
        {
          id: Date.now().toString(),
          name: newSkillName,
          level: newSkillLevel,
        },
      ]);
      setNewSkillName("");
    }
  };

  const removeSkill = (id: string) => {
    setSkills(skills.filter((skill) => skill.id !== id));
  };

  // Language handlers
  const addLanguage = () => {
    if (newLanguage.trim()) {
      setLanguages([
        ...languages,
        {
          id: Date.now().toString(),
          language: newLanguage,
          level: newLanguageLevel,
        },
      ]);
      setNewLanguage("");
    }
  };

  const removeLanguage = (id: string) => {
    setLanguages(languages.filter((lang) => lang.id !== id));
  };

  // Reference handlers
  const addReference = () => {
    setReferences([
      ...references,
      {
        id: Date.now().toString(),
        name: "",
        position: "",
        company: "",
        phone: "",
        email: "",
      },
    ]);
  };

  const removeReference = (id: string) => {
    setReferences(references.filter((ref) => ref.id !== id));
  };

  const updateReference = (id: string, field: keyof Reference, value: string) => {
    setReferences(
      references.map((ref) =>
        ref.id === id ? { ...ref, [field]: value } : ref
      )
    );
  };

  const handleSave = () => {
    toast.success("CV guardado exitosamente");
  };

  const handleDownload = () => {
    toast.success("CV descargado en formato PDF");
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "basico":
        return "bg-gray-100 text-gray-700";
      case "intermedio":
        return "bg-blue-100 text-blue-700";
      case "avanzado":
        return "bg-green-100 text-green-700";
      case "experto":
      case "nativo":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (showPreview) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl">Vista Previa del CV</h1>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowPreview(false)}>
                <Eye className="w-4 h-4 mr-2" />
                Editar
              </Button>
              <Button onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Descargar PDF
              </Button>
            </div>
          </div>

          {/* CV Preview */}
          <Card className="bg-white shadow-lg">
            <CardContent className="p-8">
              {/* Header */}
              <div className="mb-6">
                <h1 className="text-3xl mb-2">{personalInfo.fullName || "Tu Nombre"}</h1>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  {personalInfo.email && (
                    <div className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {personalInfo.email}
                    </div>
                  )}
                  {personalInfo.phone && (
                    <div className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {personalInfo.phone}
                    </div>
                  )}
                  {personalInfo.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {personalInfo.location}
                    </div>
                  )}
                </div>
              </div>

              {/* Summary */}
              {personalInfo.summary && (
                <>
                  <Separator className="my-6" />
                  <div>
                    <h2 className="text-xl mb-3 flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Perfil Profesional
                    </h2>
                    <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
                  </div>
                </>
              )}

              {/* Experience */}
              {experiences.some((exp) => exp.position) && (
                <>
                  <Separator className="my-6" />
                  <div>
                    <h2 className="text-xl mb-4 flex items-center gap-2">
                      <Briefcase className="w-5 h-5" />
                      Experiencia Laboral
                    </h2>
                    <div className="space-y-4">
                      {experiences
                        .filter((exp) => exp.position)
                        .map((exp) => (
                          <div key={exp.id}>
                            <h3 className="font-medium">{exp.position}</h3>
                            <p className="text-sm text-gray-600">
                              {exp.company} {exp.location && `• ${exp.location}`}
                            </p>
                            <p className="text-sm text-gray-500 mb-2">
                              {exp.startDate} - {exp.current ? "Presente" : exp.endDate}
                            </p>
                            {exp.description && (
                              <p className="text-sm text-gray-700 whitespace-pre-line">
                                {exp.description}
                              </p>
                            )}
                          </div>
                        ))}
                    </div>
                  </div>
                </>
              )}

              {/* Education */}
              {education.some((edu) => edu.degree) && (
                <>
                  <Separator className="my-6" />
                  <div>
                    <h2 className="text-xl mb-4 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5" />
                      Educación
                    </h2>
                    <div className="space-y-4">
                      {education
                        .filter((edu) => edu.degree)
                        .map((edu) => (
                          <div key={edu.id}>
                            <h3 className="font-medium">{edu.degree}</h3>
                            <p className="text-sm text-gray-600">
                              {edu.institution} {edu.location && `• ${edu.location}`}
                            </p>
                            <p className="text-sm text-gray-500 mb-2">
                              {edu.startDate} - {edu.current ? "Presente" : edu.endDate}
                            </p>
                            {edu.description && (
                              <p className="text-sm text-gray-700">{edu.description}</p>
                            )}
                          </div>
                        ))}
                    </div>
                  </div>
                </>
              )}

              {/* Skills */}
              {skills.length > 0 && (
                <>
                  <Separator className="my-6" />
                  <div>
                    <h2 className="text-xl mb-4 flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Habilidades
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <Badge key={skill.id} className={getLevelColor(skill.level)}>
                          {skill.name} • {skill.level}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Languages */}
              {languages.length > 0 && (
                <>
                  <Separator className="my-6" />
                  <div>
                    <h2 className="text-xl mb-4 flex items-center gap-2">
                      <Languages className="w-5 h-5" />
                      Idiomas
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {languages.map((lang) => (
                        <Badge key={lang.id} className={getLevelColor(lang.level)}>
                          {lang.language} • {lang.level}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* References */}
              {references.some((ref) => ref.name) && (
                <>
                  <Separator className="my-6" />
                  <div>
                    <h2 className="text-xl mb-4">Referencias</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      {references
                        .filter((ref) => ref.name)
                        .map((ref) => (
                          <div key={ref.id} className="text-sm">
                            <p className="font-medium">{ref.name}</p>
                            <p className="text-gray-600">
                              {ref.position} {ref.company && `• ${ref.company}`}
                            </p>
                            {ref.phone && <p className="text-gray-600">{ref.phone}</p>}
                            {ref.email && <p className="text-gray-600">{ref.email}</p>}
                          </div>
                        ))}
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl mb-2">Crear Mi CV</h1>
            <p className="text-gray-600">
              Completa la información para generar tu currículum profesional
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Guardar
            </Button>
            <Button onClick={() => setShowPreview(true)}>
              <Eye className="w-4 h-4 mr-2" />
              Vista Previa
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6 mb-6">
            <TabsTrigger value="personal">
              <User className="w-4 h-4 mr-2 hidden sm:block" />
              Personal
            </TabsTrigger>
            <TabsTrigger value="experience">
              <Briefcase className="w-4 h-4 mr-2 hidden sm:block" />
              Experiencia
            </TabsTrigger>
            <TabsTrigger value="education">
              <GraduationCap className="w-4 h-4 mr-2 hidden sm:block" />
              Educación
            </TabsTrigger>
            <TabsTrigger value="skills">
              <Award className="w-4 h-4 mr-2 hidden sm:block" />
              Habilidades
            </TabsTrigger>
            <TabsTrigger value="languages">
              <Languages className="w-4 h-4 mr-2 hidden sm:block" />
              Idiomas
            </TabsTrigger>
            <TabsTrigger value="references">
              <FileText className="w-4 h-4 mr-2 hidden sm:block" />
              Referencias
            </TabsTrigger>
          </TabsList>

          {/* Personal Information Tab */}
          <TabsContent value="personal">
            <Card>
              <CardHeader>
                <CardTitle>Información Personal</CardTitle>
                <CardDescription>
                  Proporciona tu información de contacto y un resumen profesional
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Nombre Completo *</Label>
                    <Input
                      id="fullName"
                      value={personalInfo.fullName}
                      onChange={(e) =>
                        setPersonalInfo({ ...personalInfo, fullName: e.target.value })
                      }
                      placeholder="Juan Pérez García"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Correo Electrónico *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={personalInfo.email}
                      onChange={(e) =>
                        setPersonalInfo({ ...personalInfo, email: e.target.value })
                      }
                      placeholder="juan.perez@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Teléfono *</Label>
                    <Input
                      id="phone"
                      value={personalInfo.phone}
                      onChange={(e) =>
                        setPersonalInfo({ ...personalInfo, phone: e.target.value })
                      }
                      placeholder="+51 999 999 999"
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Ubicación *</Label>
                    <Input
                      id="location"
                      value={personalInfo.location}
                      onChange={(e) =>
                        setPersonalInfo({ ...personalInfo, location: e.target.value })
                      }
                      placeholder="Iquitos, Loreto, Perú"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="summary">Perfil Profesional</Label>
                  <Textarea
                    id="summary"
                    value={personalInfo.summary}
                    onChange={(e) =>
                      setPersonalInfo({ ...personalInfo, summary: e.target.value })
                    }
                    placeholder="Describe brevemente tu perfil profesional, experiencia y objetivos..."
                    rows={5}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Escribe un resumen que destaque tus fortalezas y experiencia
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Experience Tab */}
          <TabsContent value="experience">
            <Card>
              <CardHeader>
                <CardTitle>Experiencia Laboral</CardTitle>
                <CardDescription>
                  Agrega tus experiencias laborales más relevantes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {experiences.map((exp, index) => (
                  <div key={exp.id} className="p-4 border rounded-lg space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium">Experiencia {index + 1}</h3>
                      {experiences.length > 1 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeExperience(exp.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Cargo / Posición *</Label>
                        <Input
                          value={exp.position}
                          onChange={(e) =>
                            updateExperience(exp.id, "position", e.target.value)
                          }
                          placeholder="Desarrollador Full Stack"
                        />
                      </div>
                      <div>
                        <Label>Empresa *</Label>
                        <Input
                          value={exp.company}
                          onChange={(e) =>
                            updateExperience(exp.id, "company", e.target.value)
                          }
                          placeholder="Tech Solutions SAC"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label>Ubicación</Label>
                        <Input
                          value={exp.location}
                          onChange={(e) =>
                            updateExperience(exp.id, "location", e.target.value)
                          }
                          placeholder="Iquitos, Loreto"
                        />
                      </div>
                      <div>
                        <Label>Fecha Inicio *</Label>
                        <Input
                          type="month"
                          value={exp.startDate}
                          onChange={(e) =>
                            updateExperience(exp.id, "startDate", e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label>Fecha Fin</Label>
                        <Input
                          type="month"
                          value={exp.endDate}
                          onChange={(e) =>
                            updateExperience(exp.id, "endDate", e.target.value)
                          }
                          disabled={exp.current}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`current-${exp.id}`}
                        checked={exp.current}
                        onChange={(e) =>
                          updateExperience(exp.id, "current", e.target.checked)
                        }
                        className="rounded"
                      />
                      <Label htmlFor={`current-${exp.id}`} className="cursor-pointer">
                        Trabajo aquí actualmente
                      </Label>
                    </div>

                    <div>
                      <Label>Descripción de Responsabilidades</Label>
                      <Textarea
                        value={exp.description}
                        onChange={(e) =>
                          updateExperience(exp.id, "description", e.target.value)
                        }
                        placeholder="Describe tus responsabilidades y logros principales..."
                        rows={4}
                      />
                    </div>
                  </div>
                ))}

                <Button onClick={addExperience} variant="outline" className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar Experiencia
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Education Tab */}
          <TabsContent value="education">
            <Card>
              <CardHeader>
                <CardTitle>Educación</CardTitle>
                <CardDescription>
                  Agrega tu formación académica y certificaciones
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {education.map((edu, index) => (
                  <div key={edu.id} className="p-4 border rounded-lg space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium">Educación {index + 1}</h3>
                      {education.length > 1 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeEducation(edu.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Título / Grado *</Label>
                        <Input
                          value={edu.degree}
                          onChange={(e) =>
                            updateEducation(edu.id, "degree", e.target.value)
                          }
                          placeholder="Ingeniería de Sistemas"
                        />
                      </div>
                      <div>
                        <Label>Institución *</Label>
                        <Input
                          value={edu.institution}
                          onChange={(e) =>
                            updateEducation(edu.id, "institution", e.target.value)
                          }
                          placeholder="Universidad Nacional de la Amazonía Peruana"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label>Ubicación</Label>
                        <Input
                          value={edu.location}
                          onChange={(e) =>
                            updateEducation(edu.id, "location", e.target.value)
                          }
                          placeholder="Iquitos, Loreto"
                        />
                      </div>
                      <div>
                        <Label>Fecha Inicio *</Label>
                        <Input
                          type="month"
                          value={edu.startDate}
                          onChange={(e) =>
                            updateEducation(edu.id, "startDate", e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label>Fecha Fin</Label>
                        <Input
                          type="month"
                          value={edu.endDate}
                          onChange={(e) =>
                            updateEducation(edu.id, "endDate", e.target.value)
                          }
                          disabled={edu.current}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`current-edu-${edu.id}`}
                        checked={edu.current}
                        onChange={(e) =>
                          updateEducation(edu.id, "current", e.target.checked)
                        }
                        className="rounded"
                      />
                      <Label
                        htmlFor={`current-edu-${edu.id}`}
                        className="cursor-pointer"
                      >
                        Estudiando actualmente
                      </Label>
                    </div>

                    <div>
                      <Label>Descripción (Opcional)</Label>
                      <Textarea
                        value={edu.description}
                        onChange={(e) =>
                          updateEducation(edu.id, "description", e.target.value)
                        }
                        placeholder="Menciones honoríficas, proyectos destacados, etc..."
                        rows={3}
                      />
                    </div>
                  </div>
                ))}

                <Button onClick={addEducation} variant="outline" className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar Educación
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills">
            <Card>
              <CardHeader>
                <CardTitle>Habilidades</CardTitle>
                <CardDescription>
                  Agrega tus habilidades técnicas y profesionales
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <div className="flex-1">
                    <Input
                      value={newSkillName}
                      onChange={(e) => setNewSkillName(e.target.value)}
                      placeholder="Nombre de la habilidad"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addSkill();
                        }
                      }}
                    />
                  </div>
                  <Select
                    value={newSkillLevel}
                    onValueChange={(value: any) => setNewSkillLevel(value)}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basico">Básico</SelectItem>
                      <SelectItem value="intermedio">Intermedio</SelectItem>
                      <SelectItem value="avanzado">Avanzado</SelectItem>
                      <SelectItem value="experto">Experto</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button onClick={addSkill}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge
                      key={skill.id}
                      className={`${getLevelColor(skill.level)} pr-1`}
                    >
                      {skill.name} • {skill.level}
                      <button
                        onClick={() => removeSkill(skill.id)}
                        className="ml-2 hover:bg-black/10 rounded p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>

                {skills.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-8">
                    No has agregado habilidades aún. Comienza agregando tus habilidades
                    principales.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Languages Tab */}
          <TabsContent value="languages">
            <Card>
              <CardHeader>
                <CardTitle>Idiomas</CardTitle>
                <CardDescription>Agrega los idiomas que dominas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <div className="flex-1">
                    <Input
                      value={newLanguage}
                      onChange={(e) => setNewLanguage(e.target.value)}
                      placeholder="Nombre del idioma"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addLanguage();
                        }
                      }}
                    />
                  </div>
                  <Select
                    value={newLanguageLevel}
                    onValueChange={(value: any) => setNewLanguageLevel(value)}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basico">Básico</SelectItem>
                      <SelectItem value="intermedio">Intermedio</SelectItem>
                      <SelectItem value="avanzado">Avanzado</SelectItem>
                      <SelectItem value="nativo">Nativo</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button onClick={addLanguage}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <Badge
                      key={lang.id}
                      className={`${getLevelColor(lang.level)} pr-1`}
                    >
                      {lang.language} • {lang.level}
                      <button
                        onClick={() => removeLanguage(lang.id)}
                        className="ml-2 hover:bg-black/10 rounded p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>

                {languages.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-8">
                    No has agregado idiomas aún. Agrega los idiomas que hablas.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* References Tab */}
          <TabsContent value="references">
            <Card>
              <CardHeader>
                <CardTitle>Referencias</CardTitle>
                <CardDescription>
                  Agrega referencias profesionales (opcional)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {references.map((ref, index) => (
                  <div key={ref.id} className="p-4 border rounded-lg space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium">Referencia {index + 1}</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeReference(ref.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Nombre Completo</Label>
                        <Input
                          value={ref.name}
                          onChange={(e) =>
                            updateReference(ref.id, "name", e.target.value)
                          }
                          placeholder="María García"
                        />
                      </div>
                      <div>
                        <Label>Cargo</Label>
                        <Input
                          value={ref.position}
                          onChange={(e) =>
                            updateReference(ref.id, "position", e.target.value)
                          }
                          placeholder="Gerente de Recursos Humanos"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label>Empresa</Label>
                        <Input
                          value={ref.company}
                          onChange={(e) =>
                            updateReference(ref.id, "company", e.target.value)
                          }
                          placeholder="Tech Solutions SAC"
                        />
                      </div>
                      <div>
                        <Label>Teléfono</Label>
                        <Input
                          value={ref.phone}
                          onChange={(e) =>
                            updateReference(ref.id, "phone", e.target.value)
                          }
                          placeholder="+51 999 999 999"
                        />
                      </div>
                      <div>
                        <Label>Email</Label>
                        <Input
                          type="email"
                          value={ref.email}
                          onChange={(e) =>
                            updateReference(ref.id, "email", e.target.value)
                          }
                          placeholder="maria@empresa.com"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                {references.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-8">
                    Las referencias son opcionales pero pueden fortalecer tu aplicación.
                  </p>
                )}

                <Button onClick={addReference} variant="outline" className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar Referencia
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
