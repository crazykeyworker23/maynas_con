import { Target, Users, Award, TrendingUp, MapPin, Heart, Shield, Zap, CheckCircle2, Mail, Phone, Briefcase } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function NosotrosPage() {
  const values = [
    {
      icon: Target,
      title: "Misión",
      description: "Conectar el talento amazónico con oportunidades laborales de calidad, impulsando el desarrollo económico de la región."
    },
    {
      icon: TrendingUp,
      title: "Visión",
      description: "Ser la plataforma líder de empleo en la Amazonía Peruana, reconocida por su impacto positivo en la comunidad."
    },
    {
      icon: Heart,
      title: "Valores",
      description: "Transparencia, inclusión, excelencia y compromiso con el desarrollo profesional de nuestra comunidad."
    }
  ];

  const stats = [
    { value: "15,000+", label: "Profesionales Registrados" },
    { value: "800+", label: "Empresas Activas" },
    { value: "2,500+", label: "Ofertas Publicadas" },
    { value: "92%", label: "Tasa de Satisfacción" }
  ];

  const team = [
    { name: "Ana Torres", role: "CEO & Fundadora", initials: "AT", color: "bg-blue-100 text-blue-600" },
    { name: "Carlos Ruiz", role: "Director de Tecnología", initials: "CR", color: "bg-green-100 text-green-600" },
    { name: "María Gonzales", role: "Directora de Operaciones", initials: "MG", color: "bg-purple-100 text-purple-600" },
    { name: "Luis Vásquez", role: "Gerente de Marketing", initials: "LV", color: "bg-orange-100 text-orange-600" }
  ];

  const benefits = [
    {
      icon: Shield,
      title: "Verificación Rigurosa",
      description: "Todas las empresas y ofertas son verificadas para garantizar autenticidad y calidad."
    },
    {
      icon: Users,
      title: "Red de Talento Local",
      description: "Conectamos empresas con profesionales que conocen y entienden la región amazónica."
    },
    {
      icon: Zap,
      title: "Proceso Ágil",
      description: "Plataforma intuitiva que facilita la búsqueda y postulación a ofertas de trabajo."
    },
    {
      icon: Award,
      title: "Oportunidades de Calidad",
      description: "Trabajamos solo con empresas comprometidas con el desarrollo profesional."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="bg-blue-500/20 text-white border-white/20 mb-4">
              Sobre Nosotros
            </Badge>
            <h1 className="text-4xl md:text-5xl mb-6">
              Conectando Talento con Oportunidades en la Amazonía
            </h1>
            <p className="text-lg text-blue-100">
              Somos la plataforma de empleo líder en la región amazónica, comprometidos con el desarrollo profesional y económico de nuestra comunidad.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl text-blue-600 mb-2">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Mission, Vision, Values */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-3">Nuestra Esencia</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Conoce los principios que guían nuestro trabajo y compromiso con la comunidad
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Story Section */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl mb-4">Nuestra Historia</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Maynas Conecta nació en 2020 con una visión clara: transformar el mercado laboral de la Amazonía Peruana. Identificamos una necesidad crítica de conectar el talento local con empresas que buscan profesionales comprometidos con la región.
                </p>
                <p>
                  Desde nuestros inicios en Iquitos, hemos crecido hasta convertirnos en la plataforma de empleo más confiable de la región, ayudando a miles de profesionales a encontrar oportunidades que impulsen sus carreras.
                </p>
                <p>
                  Hoy, trabajamos con más de 800 empresas y tenemos una comunidad activa de más de 15,000 profesionales, consolidándonos como el puente entre el talento amazónico y las mejores oportunidades laborales.
                </p>
              </div>
              <div className="flex gap-3 mt-6">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Ver Ofertas
                </Button>
                <Button variant="outline">
                  Contactar
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwbWVldGluZ3xlbnwwfHx8fDE3MzA0MTAwMDB8MA&ixlib=rb-4.0.3&q=80&w=1080"
                  alt="Equipo Maynas Conecta"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-lg shadow-xl max-w-xs">
                <MapPin className="w-8 h-8 mb-2" />
                <p className="text-sm">
                  Orgullosamente amazónicos, trabajando para la región desde Iquitos, Loreto
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-3">¿Por Qué Elegirnos?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Somos más que una plataforma de empleo, somos tu aliado en el desarrollo profesional
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="mb-2">{benefit.title}</h3>
                        <p className="text-sm text-gray-600">{benefit.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-3">Nuestro Equipo</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Profesionales apasionados comprometidos con tu éxito
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <Avatar className="w-20 h-20 mx-auto mb-4">
                    <AvatarFallback className={member.color}>
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="mb-1">{member.name}</h3>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <Card className="bg-gradient-to-r from-blue-600 to-blue-800 text-white border-0">
          <CardContent className="p-12 text-center">
            <h3 className="text-3xl mb-4">¿Tienes Preguntas?</h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Nuestro equipo está aquí para ayudarte. Contáctanos y te responderemos a la brevedad.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                <Mail className="w-4 h-4 mr-2" />
                Enviar Email
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Phone className="w-4 h-4 mr-2" />
                Llamar
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 justify-center text-sm text-blue-100">
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                contacto@maynasconecta.com
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +51 965 123 456
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Iquitos, Loreto - Perú
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
