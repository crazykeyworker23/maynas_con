import { BookOpen, FileText, Video, Download, TrendingUp, Users, Lightbulb, Award, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export function RecursosPage() {
  const articles = [
    {
      id: 1,
      title: "Cómo Preparar el CV Perfecto",
      category: "CV y Cartas",
      description: "Guía completa para crear un currículum que destaque entre cientos de aplicaciones.",
      readTime: "8 min",
      featured: true
    },
    {
      id: 2,
      title: "10 Preguntas Frecuentes en Entrevistas",
      category: "Entrevistas",
      description: "Prepárate para las preguntas más comunes y cómo responderlas efectivamente.",
      readTime: "6 min",
      featured: true
    },
    {
      id: 3,
      title: "Negociación Salarial: Guía Práctica",
      category: "Negociación",
      description: "Estrategias para negociar tu salario de manera profesional y exitosa.",
      readTime: "10 min",
      featured: false
    },
    {
      id: 4,
      title: "LinkedIn: Optimiza tu Perfil Profesional",
      category: "Redes Profesionales",
      description: "Consejos para crear un perfil de LinkedIn que atraiga reclutadores.",
      readTime: "7 min",
      featured: false
    }
  ];

  const videos = [
    {
      id: 1,
      title: "Cómo Destacar en una Entrevista Virtual",
      duration: "12:34",
      views: "2.3k"
    },
    {
      id: 2,
      title: "Técnicas de Búsqueda de Empleo Efectivas",
      duration: "15:20",
      views: "1.8k"
    },
    {
      id: 3,
      title: "Lenguaje Corporal en Entrevistas",
      duration: "9:45",
      views: "3.1k"
    }
  ];

  const guides = [
    {
      icon: FileText,
      title: "Plantillas de CV",
      description: "Descarga plantillas profesionales gratuitas",
      items: "12 plantillas"
    },
    {
      icon: BookOpen,
      title: "Guía de Carrera",
      description: "Recursos para cada etapa de tu carrera",
      items: "8 guías"
    },
    {
      icon: Award,
      title: "Certificaciones",
      description: "Cursos y certificaciones recomendadas",
      items: "15 cursos"
    },
    {
      icon: TrendingUp,
      title: "Tendencias Laborales",
      description: "Insights del mercado laboral amazónico",
      items: "5 reportes"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-purple-800 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="bg-purple-500/20 text-white border-white/20 mb-4">
              Centro de Recursos
            </Badge>
            <h1 className="text-4xl md:text-5xl mb-4">
              Impulsa Tu Carrera Profesional
            </h1>
            <p className="text-lg text-purple-100 mb-6">
              Accede a guías, consejos y recursos gratuitos para conseguir el trabajo de tus sueños
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs defaultValue="articulos" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md mb-8">
            <TabsTrigger value="articulos">
              <FileText className="w-4 h-4 mr-2" />
              Artículos
            </TabsTrigger>
            <TabsTrigger value="videos">
              <Video className="w-4 h-4 mr-2" />
              Videos
            </TabsTrigger>
            <TabsTrigger value="guias">
              <Download className="w-4 h-4 mr-2" />
              Guías
            </TabsTrigger>
          </TabsList>

          {/* Artículos */}
          <TabsContent value="articulos" className="space-y-6">
            <div>
              <h2 className="text-2xl mb-4">Artículos Destacados</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {articles.filter(a => a.featured).map((article) => (
                  <Card key={article.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="secondary">{article.category}</Badge>
                        <span className="text-sm text-gray-500">{article.readTime} lectura</span>
                      </div>
                      <CardTitle>{article.title}</CardTitle>
                      <CardDescription>{article.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button variant="ghost" className="group">
                        Leer Artículo
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl mb-4 mt-8">Todos los Artículos</h2>
              <div className="space-y-4">
                {articles.map((article) => (
                  <Card key={article.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant="outline">{article.category}</Badge>
                            <span className="text-sm text-gray-500">{article.readTime} lectura</span>
                          </div>
                          <h3 className="text-lg mb-2">{article.title}</h3>
                          <p className="text-gray-600 text-sm">{article.description}</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          Leer
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Videos */}
          <TabsContent value="videos" className="space-y-6">
            <div>
              <h2 className="text-2xl mb-4">Videos Educativos</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {videos.map((video) => (
                  <Card key={video.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
                    <div className="aspect-video bg-gradient-to-br from-purple-100 to-purple-200 rounded-t-lg flex items-center justify-center relative overflow-hidden">
                      <Video className="w-16 h-16 text-purple-600 group-hover:scale-110 transition-transform" />
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                        {video.duration}
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-base">{video.title}</CardTitle>
                      <CardDescription>{video.views} visualizaciones</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Guías */}
          <TabsContent value="guias" className="space-y-6">
            <div>
              <h2 className="text-2xl mb-4">Recursos Descargables</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {guides.map((guide, index) => {
                  const Icon = guide.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-6 h-6 text-purple-600" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-lg mb-1">{guide.title}</CardTitle>
                            <CardDescription>{guide.description}</CardDescription>
                            <p className="text-sm text-purple-600 mt-2">{guide.items}</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Button variant="outline" className="w-full">
                          <Download className="w-4 h-4 mr-2" />
                          Descargar
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="mt-12 bg-gradient-to-r from-purple-600 to-purple-700 text-white border-0">
          <CardContent className="p-8 text-center">
            <Lightbulb className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl mb-2">¿Listo para aplicar estos conocimientos?</h3>
            <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
              Crea tu perfil profesional y comienza a postular a las mejores ofertas de trabajo en la región
            </p>
            <Button size="lg" className="bg-white text-purple-600 hover:bg-purple-50">
              Crear Mi Perfil
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
