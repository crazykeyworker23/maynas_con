# 📁 Estructura del Proyecto - Maynas Conecta

## 🎯 Nueva Organización por Roles

La plataforma ha sido completamente reorganizada con una estructura modular y escalable, separando los componentes por roles para mejor mantenimiento y desarrollo.

```
📦 Maynas Conecta
├── 📄 App.tsx                           # Componente principal de la aplicación
├── 📁 components/
│   ├── 📁 administrador/               # 🛡️ MÓDULO ADMINISTRADOR
│   │   └── DashboardAdmin.tsx          # Dashboard completo con CRUD de usuarios
│   │
│   ├── 📁 postulante/                  # 👤 MÓDULO POSTULANTE
│   │   ├── DashboardPostulante.tsx     # Orquestador principal
│   │   ├── BusquedaEmpleos.tsx         # Vista de búsqueda de empleos
│   │   ├── MisPostulaciones.tsx        # Gestión de postulaciones
│   │   └── MiPerfil.tsx                # Perfil del postulante
│   │
│   ├── 📁 empleador/                   # 🏢 MÓDULO EMPLEADOR
│   │   ├── DashboardEmpleador.tsx      # Orquestador principal
│   │   ├── PanelEmpleador.tsx          # Panel de control con estadísticas
│   │   ├── MisOfertas.tsx              # Gestión CRUD de ofertas
│   │   ├── GestionCandidatos.tsx       # Gestión de candidatos
│   │   └── PerfilEmpresa.tsx           # Perfil de la empresa
│   │
│   ├── 📁 shared/                      # 🔄 COMPONENTES COMPARTIDOS
│   │   ├── Header.tsx                  # Navegación principal
│   │   ├── LandingPage.tsx             # Página de inicio pública
│   │   ├── LoginDialog.tsx             # Diálogo de inicio de sesión
│   │   ├── RegisterDialog.tsx          # Diálogo de registro
│   │   ├── BuscarEmpleoPage.tsx        # Búsqueda pública de empleo
│   │   ├── RecursosPage.tsx            # Página de recursos
│   │   ├── NosotrosPage.tsx            # Sobre nosotros
│   │   └── CVBuilder.tsx               # Generador de CV profesional
│   │
│   ├── 📁 ui/                          # 🎨 COMPONENTES UI (ShadCN)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── table.tsx
│   │   ├── select.tsx
│   │   ├── textarea.tsx
│   │   ├── avatar.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── toast.tsx (sonner)
│   │   └── ... (40+ componentes UI)
│   │
│   └── 📁 figma/
│       └── ImageWithFallback.tsx        # Componente para imágenes
│
├── 📁 styles/
│   └── globals.css                      # Estilos globales + Tailwind
│
└── 📁 guidelines/
    └── Guidelines.md                    # Guías de desarrollo

```

---

## 🎨 Características de Diseño Responsive

### ✅ Diseño Completamente Adaptable

Todos los componentes incluyen:

1. **Grid Responsivo**
   - `grid-cols-1` → Móvil
   - `sm:grid-cols-2` → Tablet
   - `lg:grid-cols-4` → Desktop

2. **Breakpoints Tailwind**
   - `sm:` → 640px (Móvil grande / Tablet pequeña)
   - `md:` → 768px (Tablet)
   - `lg:` → 1024px (Desktop)
   - `xl:` → 1280px (Desktop grande)

3. **Componentes Adaptables**
   - Tablas → Cards en móvil
   - Botones full-width en móvil
   - Diálogos con padding responsive
   - Textos escalables

4. **Espaciado Dinámico**
   - `px-4 sm:px-6 lg:px-8` → Padding horizontal
   - `py-6 sm:py-8 lg:py-12` → Padding vertical
   - `gap-3 sm:gap-4 lg:gap-6` → Espacios entre elementos

---

## 🛡️ Módulo Administrador

### Funcionalidades:

✅ **Panel de Control**
- Estadísticas en tiempo real
- Vista general de la plataforma
- Gráficos de actividad

✅ **Gestión de Usuarios** (CRUD Completo)
- Ver, editar, eliminar usuarios
- Cambiar estados (Activo, Suspendido, Bloqueado)
- Filtros por rol y estado
- Búsqueda en tiempo real
- Vista de tabla (desktop) y cards (móvil)

✅ **Gestión de Ofertas**
- Moderar ofertas de trabajo
- Cambiar estados de ofertas
- Ver estadísticas de postulantes

✅ **Gestión de Reportes**
- Revisar reportes de usuarios
- Cambiar estados de reportes
- Tomar acciones administrativas

---

## 👤 Módulo Postulante

### Funcionalidades:

✅ **Búsqueda de Empleos**
- Búsqueda avanzada con filtros
- Postulación directa con carta de presentación
- Guardar trabajos favoritos ❤️
- Estadísticas personales
- Vista responsive de ofertas

✅ **Mis Postulaciones**
- Ver todas las postulaciones
- Estados visuales (En revisión, Entrevista, Rechazado)
- Retirar postulaciones
- Estadísticas de aplicaciones

✅ **Mi Perfil**
- Editar información personal
- Gestionar habilidades
- Información de contacto
- Educación y experiencia

✅ **Generador de CV**
- Crear CV profesional
- Plantillas prediseñadas
- Exportar a PDF

---

## 🏢 Módulo Empleador

### Funcionalidades:

✅ **Panel de Empleador**
- Estadísticas de ofertas y candidatos
- Tasa de conversión
- Visualizaciones totales
- Resumen de actividad

✅ **Mis Ofertas** (CRUD Completo)
- Crear nuevas ofertas de trabajo
- Editar ofertas existentes
- Eliminar ofertas
- Cambiar estados (Activa, Pausada, Cerrada)
- Ver estadísticas por oferta

✅ **Gestión de Candidatos**
- Ver todos los candidatos
- Filtrar por estado
- Cambiar estado de candidatos
- Ver perfil completo
- Sistema de calificación con estrellas ⭐

✅ **Perfil de Empresa**
- Información corporativa
- Datos de contacto
- Descripción de la empresa
- Editar perfil empresarial

---

## 🔄 Componentes Compartidos

### Header.tsx
- Navegación adaptable por rol
- Menú móvil hamburguesa
- Botones de autenticación
- Logo responsivo

### LandingPage.tsx
- Hero section con gradientes
- Sección de características
- Call-to-actions
- Footer informativo

### Diálogos de Autenticación
- LoginDialog: Inicio de sesión con detección automática de rol
- RegisterDialog: Registro diferenciado por tipo de usuario

---

## 🎨 Sistema de Diseño

### Colores por Rol:
- **Administrador**: Azul/Morado (`from-blue-50 via-blue-50`)
- **Postulante**: Azul/Púrpura (`from-blue-50 via-purple-50`)
- **Empleador**: Naranja/Amarillo (`from-orange-50 via-yellow-50`)

### Efectos Visuales:
- **Backdrop blur**: `bg-white/80 backdrop-blur-sm`
- **Gradientes suaves**: `bg-gradient-to-br`
- **Sombras elevadas**: `shadow-lg hover:shadow-xl`
- **Transiciones**: `transition-all duration-300`

### Iconografía:
- **Lucide Icons**: Librería completa de iconos modernos
- Tamaños responsive: `w-4 h-4 sm:w-6 sm:h-6`

---

## 🚀 Funcionalidades Implementadas

### ✅ CRUD Completo en Todos los Módulos
- **Create**: Crear nuevos registros
- **Read**: Ver y filtrar datos
- **Update**: Editar información
- **Delete**: Eliminar con confirmación

### ✅ Toasts Informativos
- Feedback visual inmediato
- Mensajes descriptivos
- Confirmaciones de acciones

### ✅ Diálogos de Confirmación
- Prevención de acciones destructivas
- Información clara del impacto
- Opciones de cancelar

### ✅ Filtros y Búsquedas
- Filtros múltiples
- Búsqueda en tiempo real
- Limpiar filtros fácilmente

### ✅ Estadísticas Dinámicas
- Actualización automática
- Visualización clara
- Indicadores de cambio

---

## 📱 Responsive Design

### Mobile First
- Diseño pensado primero para móviles
- Optimización progresiva para pantallas grandes
- Touch-friendly buttons y controles

### Adaptaciones por Pantalla:

#### 📱 Móvil (< 640px)
- Cards en lugar de tablas
- Botones full-width
- Stack vertical
- Menú hamburguesa

#### 📱 Tablet (640px - 1024px)
- Grid de 2 columnas
- Mezcla de table/cards
- Navegación compacta

#### 💻 Desktop (> 1024px)
- Grid de 4 columnas
- Tablas completas
- Navegación horizontal
- Sidebars opcionales

---

## 🔧 Tecnologías Utilizadas

- **React 18**: Framework principal
- **TypeScript**: Type safety
- **Tailwind CSS v4**: Estilos utility-first
- **ShadCN UI**: Componentes accesibles
- **Lucide Icons**: Iconografía moderna
- **Sonner**: Sistema de toasts
- **Vite**: Build tool rápido

---

## 📝 Convenciones de Código

### Nombres de Archivos:
- **PascalCase**: Componentes React (`DashboardAdmin.tsx`)
- **camelCase**: Utilidades y hooks
- **kebab-case**: Archivos de configuración

### Estructura de Componentes:
```tsx
// 1. Imports
import { useState } from "react";
import { Button } from "../ui/button";

// 2. Interfaces/Types
interface Props {
  data: string;
}

// 3. Component
export function ComponentName({ data }: Props) {
  // 4. Estados
  const [state, setState] = useState();
  
  // 5. Funciones
  const handleAction = () => {};
  
  // 6. Render
  return <div>Content</div>;
}
```

---

## 🎯 Próximas Mejoras

### Fase 1: Backend Integration
- [ ] Conectar con API real
- [ ] Autenticación JWT
- [ ] Base de datos

### Fase 2: Funcionalidades Avanzadas
- [ ] Chat en tiempo real
- [ ] Notificaciones push
- [ ] Sistema de mensajería

### Fase 3: Analytics
- [ ] Dashboard de métricas
- [ ] Reportes exportables
- [ ] Gráficos avanzados

---

## 📚 Documentación Adicional

- [CREDENCIALES.md](./CREDENCIALES.md) - Credenciales de prueba
- [Guidelines.md](./guidelines/Guidelines.md) - Guías de desarrollo
- [Attributions.md](./Attributions.md) - Atribuciones y licencias

---

## ✨ Hecho con ❤️ para la Amazonía Peruana

**Maynas Conecta** - Conectando talento con oportunidades en Loreto 🌴
