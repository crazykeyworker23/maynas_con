# 🌴 Maynas Conecta

> Plataforma profesional de empleo para la región amazónica del Perú

[![React](https://img.shields.io/badge/React-18-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)](https://tailwindcss.com/)
[![ShadCN UI](https://img.shields.io/badge/ShadCN-UI-black)](https://ui.shadcn.com/)

---

## 🎯 Descripción

**Maynas Conecta** es una plataforma integral de empleos diseñada específicamente para conectar talento con oportunidades laborales en la región amazónica del Perú, con foco especial en Loreto e Iquitos.

### ✨ Características Principales

- 🔐 **Sistema de Autenticación Inteligente** con detección automática de roles
- 👤 **Dashboard de Postulante** con búsqueda avanzada y gestión de postulaciones
- 🏢 **Dashboard de Empleador** con CRUD completo de ofertas y gestión de candidatos
- 🛡️ **Panel de Administración** con gestión total de usuarios, ofertas y reportes
- 📱 **Diseño 100% Responsive** - Mobile-first design
- 🎨 **UI/UX Moderna** con animaciones suaves y microinteracciones
- 🔔 **Sistema de Notificaciones** con toasts informativos
- 📊 **Estadísticas en Tiempo Real** para cada rol

---

## 🚀 Inicio Rápido

### Pre-requisitos

- Node.js 18+ 
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/maynas-conecta.git

# Entrar al directorio
cd maynas-conecta

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Credenciales de Prueba

Ver el archivo [CREDENCIALES.md](./CREDENCIALES.md) para acceder con diferentes roles:

- 👤 **Postulante**: `postulante@demo.com` / `Demo2024*`
- 🏢 **Empleador**: `empleador@demo.com` / `Demo2024*`
- 🛡️ **Administrador**: `admin@maynasconecta.com` / `Admin2024*`

---

## 📁 Estructura del Proyecto

```
maynas-conecta/
├── components/
│   ├── administrador/      # 🛡️ Módulo de Administración
│   ├── postulante/         # 👤 Módulo de Postulantes
│   ├── empleador/          # 🏢 Módulo de Empleadores
│   ├── shared/             # 🔄 Componentes Compartidos
│   ├── ui/                 # 🎨 Componentes UI (ShadCN)
│   └── figma/              # 🖼️ Componentes de Figma
├── styles/                 # 🎨 Estilos globales
├── guidelines/             # 📚 Guías de desarrollo
└── App.tsx                 # 🎯 Componente principal
```

Para más detalles ver [ESTRUCTURA.md](./ESTRUCTURA.md)

---

## 🎨 Tecnologías

### Frontend
- **React 18** - Framework UI
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first CSS
- **Vite** - Build tool ultra-rápido

### Componentes UI
- **ShadCN UI** - Componentes accesibles y personalizables
- **Lucide Icons** - Iconografía moderna
- **Sonner** - Sistema de toasts elegante

### Herramientas de Desarrollo
- **ESLint** - Linting
- **Prettier** - Formateo de código
- **TypeScript** - Tipado estático

---

## 📱 Características Responsive

### Breakpoints

| Dispositivo | Tamaño | Breakpoint |
|------------|--------|------------|
| 📱 Móvil | < 640px | Base |
| 📱 Tablet | 640px - 1024px | `sm:` / `md:` |
| 💻 Desktop | > 1024px | `lg:` / `xl:` |

### Adaptaciones

- ✅ **Tablas** → Cards en móvil
- ✅ **Navegación** → Menú hamburguesa
- ✅ **Botones** → Full-width en móvil
- ✅ **Grids** → Columnas adaptables (1 → 2 → 4)
- ✅ **Diálogos** → Padding y tamaño responsive
- ✅ **Tipografía** → Escalas de texto adaptables

---

## 👥 Roles y Funcionalidades

### 👤 Postulante

**Funcionalidades:**
- 🔍 Búsqueda avanzada de empleos
- 📝 Postulación con carta de presentación
- ❤️ Guardar trabajos favoritos
- 📊 Gestión de postulaciones
- 👤 Perfil profesional completo
- 📄 Generador de CV profesional

### 🏢 Empleador

**Funcionalidades:**
- ➕ Crear y publicar ofertas de trabajo
- ✏️ Editar ofertas existentes
- 👥 Gestionar candidatos
- ⭐ Calificar postulantes
- 📊 Estadísticas de ofertas
- 🏢 Perfil de empresa

### 🛡️ Administrador

**Funcionalidades:**
- 👥 Gestión completa de usuarios (CRUD)
- 💼 Moderación de ofertas
- 📝 Gestión de reportes
- 📊 Estadísticas de la plataforma
- 🔐 Control de accesos
- ⚙️ Configuración del sistema

---

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Build
npm run build        # Construye para producción
npm run preview      # Vista previa de la build

# Calidad de Código
npm run lint         # Ejecuta ESLint
npm run format       # Formatea código con Prettier
```

---

## 🎨 Guía de Estilos

### Paleta de Colores

```css
/* Primarios */
--blue-600: #2563eb;    /* Principal */
--purple-600: #9333ea;  /* Acento */
--green-600: #16a34a;   /* Éxito */
--orange-600: #ea580c;  /* Advertencia */
--red-600: #dc2626;     /* Error */

/* Neutros */
--gray-50 a --gray-900  /* Escala de grises */
```

### Gradientes por Rol

```css
/* Administrador */
background: linear-gradient(to bottom right, from-gray-50 via-blue-50 to-gray-50);

/* Postulante */
background: linear-gradient(to bottom right, from-gray-50 via-purple-50 to-gray-50);

/* Empleador */
background: linear-gradient(to bottom right, from-gray-50 via-orange-50 to-gray-50);
```

---

## 📚 Documentación

- 📖 [Estructura del Proyecto](./ESTRUCTURA.md)
- 🔑 [Credenciales de Prueba](./CREDENCIALES.md)
- 📝 [Guías de Desarrollo](./guidelines/Guidelines.md)
- 📄 [Atribuciones](./Attributions.md)

---

## 🤝 Contribuir

Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

## 👨‍💻 Autor

Desarrollado con ❤️ para la Amazonía Peruana

**Maynas Conecta** - Conectando talento con oportunidades en Loreto 🌴

---

## 🙏 Agradecimientos

- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [ShadCN UI](https://ui.shadcn.com/)
- [Lucide Icons](https://lucide.dev/)
- [Vite](https://vitejs.dev/)
- Comunidad open source 💙

---

## 📞 Contacto

- 🌐 Website: [maynasconecta.com](https://maynasconecta.com)
- 📧 Email: contacto@maynasconecta.com
- 📱 Twitter: [@MaynasConecta](https://twitter.com/maynasconecta)

---

<div align="center">
  <p>Hecho con ❤️ en Iquitos, Loreto, Perú 🇵🇪</p>
  <p><strong>Maynas Conecta</strong> © 2025</p>
</div>
