# 🎨 Sistema de Diseño - Maynas Conecta

## 📐 Principios de Diseño

### 1. **Mobile-First**
Todos los componentes están diseñados primero para móviles y luego se adaptan progresivamente a pantallas más grandes.

### 2. **Accesibilidad**
- Contraste WCAG AA mínimo
- Componentes navegables por teclado
- ARIA labels apropiados
- Tamaños touch-friendly (44x44px mínimo)

### 3. **Consistencia Visual**
- Espaciado uniforme usando escala de Tailwind
- Bordes redondeados consistentes
- Sombras y elevaciones coherentes

---

## 🎨 Paleta de Colores

### Colores Primarios

```css
/* Azul - Color Principal */
--blue-50: #eff6ff;
--blue-100: #dbeafe;
--blue-500: #3b82f6;
--blue-600: #2563eb;  /* Principal */
--blue-700: #1d4ed8;

/* Púrpura - Acento */
--purple-50: #faf5ff;
--purple-100: #f3e8ff;
--purple-500: #a855f7;
--purple-600: #9333ea; /* Acento */
--purple-700: #7e22ce;

/* Verde - Éxito */
--green-50: #f0fdf4;
--green-100: #dcfce7;
--green-600: #16a34a;
--green-700: #15803d;

/* Naranja - Advertencia */
--orange-50: #fff7ed;
--orange-100: #ffedd5;
--orange-600: #ea580c;
--orange-700: #c2410c;

/* Rojo - Error */
--red-50: #fef2f2;
--red-100: #fee2e2;
--red-600: #dc2626;
--red-700: #b91c1c;
```

### Colores por Rol

```css
/* Administrador - Azul/Morado */
.admin-gradient {
  background: linear-gradient(
    to bottom right, 
    var(--gray-50) 0%, 
    var(--blue-50) 50%, 
    var(--gray-50) 100%
  );
}

/* Postulante - Azul/Púrpura */
.postulante-gradient {
  background: linear-gradient(
    to bottom right, 
    var(--gray-50) 0%, 
    var(--purple-50) 50%, 
    var(--gray-50) 100%
  );
}

/* Empleador - Naranja/Amarillo */
.empleador-gradient {
  background: linear-gradient(
    to bottom right, 
    var(--gray-50) 0%, 
    var(--orange-50) 50%, 
    var(--gray-50) 100%
  );
}
```

### Escala de Grises

```css
--gray-50: #f9fafb;   /* Fondos muy claros */
--gray-100: #f3f4f6;  /* Fondos claros */
--gray-200: #e5e7eb;  /* Bordes suaves */
--gray-300: #d1d5db;  /* Bordes medios */
--gray-400: #9ca3af;  /* Texto deshabilitado */
--gray-500: #6b7280;  /* Texto secundario */
--gray-600: #4b5563;  /* Texto primario */
--gray-700: #374151;  /* Texto enfatizado */
--gray-800: #1f2937;  /* Texto muy oscuro */
--gray-900: #111827;  /* Negro casi puro */
```

---

## 📏 Espaciado

### Escala de Espaciado (px)

```
0   → 0px
1   → 4px
2   → 8px
3   → 12px
4   → 16px
5   → 20px
6   → 24px
8   → 32px
10  → 40px
12  → 48px
16  → 64px
20  → 80px
24  → 96px
```

### Padding Responsive

```css
/* Contenedores */
.container-padding {
  @apply px-4 sm:px-6 lg:px-8;
  /* Móvil: 16px, Tablet: 24px, Desktop: 32px */
}

.container-padding-y {
  @apply py-6 sm:py-8 lg:py-12;
  /* Móvil: 24px, Tablet: 32px, Desktop: 48px */
}

/* Cards */
.card-padding {
  @apply p-4 sm:p-6;
  /* Móvil: 16px, Desktop: 24px */
}
```

### Gaps (Espacios entre elementos)

```css
/* Gap pequeño */
.gap-small {
  @apply gap-2 sm:gap-3;
  /* 8px → 12px */
}

/* Gap medio */
.gap-medium {
  @apply gap-3 sm:gap-4 lg:gap-6;
  /* 12px → 16px → 24px */
}

/* Gap grande */
.gap-large {
  @apply gap-4 sm:gap-6 lg:gap-8;
  /* 16px → 24px → 32px */
}
```

---

## 📝 Tipografía

### Escalas de Texto Responsive

```css
/* Títulos Principales */
.heading-1 {
  @apply text-2xl sm:text-3xl lg:text-4xl;
  /* 24px → 30px → 36px */
  font-weight: 700;
  line-height: 1.2;
}

.heading-2 {
  @apply text-xl sm:text-2xl lg:text-3xl;
  /* 20px → 24px → 30px */
  font-weight: 600;
  line-height: 1.3;
}

.heading-3 {
  @apply text-lg sm:text-xl lg:text-2xl;
  /* 18px → 20px → 24px */
  font-weight: 600;
  line-height: 1.4;
}

/* Texto de Cuerpo */
.body-large {
  @apply text-base sm:text-lg;
  /* 16px → 18px */
}

.body-normal {
  @apply text-sm sm:text-base;
  /* 14px → 16px */
}

.body-small {
  @apply text-xs sm:text-sm;
  /* 12px → 14px */
}

/* Texto Secundario */
.text-secondary {
  @apply text-gray-600;
}

.text-tertiary {
  @apply text-gray-500;
}

.text-muted {
  @apply text-gray-400;
}
```

---

## 🔘 Componentes

### Botones

```css
/* Botón Primario */
.btn-primary {
  @apply bg-blue-600 hover:bg-blue-700 text-white;
  @apply px-4 py-2 rounded-lg;
  @apply transition-colors duration-200;
  @apply shadow-sm hover:shadow-md;
}

/* Botón Secundario */
.btn-secondary {
  @apply bg-white border border-gray-300 hover:bg-gray-50;
  @apply text-gray-700;
  @apply px-4 py-2 rounded-lg;
  @apply transition-colors duration-200;
}

/* Botón Destructivo */
.btn-destructive {
  @apply bg-red-600 hover:bg-red-700 text-white;
  @apply px-4 py-2 rounded-lg;
  @apply transition-colors duration-200;
}

/* Tamaños */
.btn-sm {
  @apply px-3 py-1.5 text-sm;
}

.btn-lg {
  @apply px-6 py-3 text-lg;
}

/* Full width en móvil */
.btn-responsive {
  @apply w-full sm:w-auto;
}
```

### Cards

```css
.card {
  @apply bg-white rounded-xl;
  @apply shadow-lg hover:shadow-xl;
  @apply transition-shadow duration-300;
  @apply border-0;
}

.card-content {
  @apply p-4 sm:p-6;
}

/* Card con efecto glassmorphism */
.card-glass {
  @apply bg-white/80 backdrop-blur-sm;
  @apply rounded-xl shadow-lg;
}
```

### Badges

```css
/* Badge por Estado */
.badge-success {
  @apply bg-green-100 text-green-800;
  @apply px-2.5 py-0.5 rounded-full text-xs;
}

.badge-warning {
  @apply bg-yellow-100 text-yellow-800;
  @apply px-2.5 py-0.5 rounded-full text-xs;
}

.badge-error {
  @apply bg-red-100 text-red-800;
  @apply px-2.5 py-0.5 rounded-full text-xs;
}

.badge-info {
  @apply bg-blue-100 text-blue-800;
  @apply px-2.5 py-0.5 rounded-full text-xs;
}
```

### Inputs

```css
.input {
  @apply w-full px-3 py-2;
  @apply border border-gray-300 rounded-lg;
  @apply focus:ring-2 focus:ring-blue-500 focus:border-transparent;
  @apply transition-all duration-200;
  @apply text-sm sm:text-base;
}

.input-error {
  @apply border-red-500 focus:ring-red-500;
}

/* Input con icono */
.input-with-icon {
  @apply pl-10;
}
```

---

## 🎭 Efectos Visuales

### Sombras

```css
/* Elevaciones */
.elevation-1 {
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}

.elevation-2 {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.elevation-3 {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.elevation-4 {
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
```

### Bordes Redondeados

```css
.rounded-sm → 2px
.rounded → 4px
.rounded-md → 6px
.rounded-lg → 8px
.rounded-xl → 12px
.rounded-2xl → 16px
.rounded-full → 9999px
```

### Transiciones

```css
/* Transiciones Estándar */
.transition-default {
  transition: all 200ms ease-in-out;
}

.transition-smooth {
  transition: all 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

/* Propiedades Específicas */
.transition-colors {
  transition: color, background-color 200ms;
}

.transition-shadow {
  transition: box-shadow 300ms;
}
```

### Animaciones

```css
/* Fade In */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fade-in {
  animation: fadeIn 300ms ease-in;
}

/* Slide Up */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-up {
  animation: slideUp 300ms ease-out;
}
```

### Backdrop Blur (Glassmorphism)

```css
.glass-light {
  @apply bg-white/70 backdrop-blur-sm;
}

.glass-medium {
  @apply bg-white/80 backdrop-blur-md;
}

.glass-strong {
  @apply bg-white/90 backdrop-blur-lg;
}
```

---

## 📱 Grid Responsive

### Sistema de Grid

```css
/* Grid Adaptable */
.grid-responsive {
  @apply grid;
  @apply grid-cols-1;           /* Móvil: 1 columna */
  @apply sm:grid-cols-2;        /* Tablet: 2 columnas */
  @apply lg:grid-cols-3;        /* Desktop: 3 columnas */
  @apply xl:grid-cols-4;        /* Desktop grande: 4 columnas */
  @apply gap-4 sm:gap-6;
}

/* Grid para Stats/Métricas */
.stats-grid {
  @apply grid;
  @apply grid-cols-2;           /* Móvil: 2 columnas */
  @apply lg:grid-cols-4;        /* Desktop: 4 columnas */
  @apply gap-3 sm:gap-4;
}

/* Grid para Contenido */
.content-grid {
  @apply grid;
  @apply grid-cols-1;           /* Móvil: 1 columna */
  @apply lg:grid-cols-2;        /* Desktop: 2 columnas */
  @apply gap-6;
}
```

---

## 🎯 Iconografía

### Tamaños de Iconos

```css
.icon-xs {
  @apply w-3 h-3;   /* 12px */
}

.icon-sm {
  @apply w-4 h-4;   /* 16px */
}

.icon-md {
  @apply w-5 h-5;   /* 20px */
}

.icon-lg {
  @apply w-6 h-6;   /* 24px */
}

.icon-xl {
  @apply w-8 h-8;   /* 32px */
}

/* Responsive */
.icon-responsive {
  @apply w-4 h-4 sm:w-6 sm:h-6;
  /* 16px → 24px */
}
```

### Iconos con Círculo

```css
.icon-circle {
  @apply rounded-full;
  @apply flex items-center justify-center;
  @apply w-10 h-10 sm:w-12 sm:h-12;
}

.icon-circle-primary {
  @apply bg-blue-100 text-blue-600;
}

.icon-circle-success {
  @apply bg-green-100 text-green-600;
}
```

---

## 📐 Breakpoints

```javascript
// Tailwind CSS Breakpoints
const breakpoints = {
  sm: '640px',   // Tablet pequeña
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop
  xl: '1280px',  // Desktop grande
  '2xl': '1536px' // Desktop muy grande
};
```

### Uso en Componentes

```tsx
// Ejemplo de componente responsive
<div className="
  w-full
  px-4 sm:px-6 lg:px-8
  py-6 sm:py-8 lg:py-12
  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
  gap-4 sm:gap-6
">
  {/* Contenido */}
</div>
```

---

## 🎨 Temas por Rol

### Admin Theme

```css
/* Gradiente de fondo */
background: linear-gradient(135deg, #f9fafb 0%, #dbeafe 50%, #f9fafb 100%);

/* Elementos */
- Cards: bg-white/80 backdrop-blur-sm
- Badges: blue-600
- Buttons: blue-600 hover:blue-700
- Icons: blue-600 bg-blue-100
```

### Postulante Theme

```css
/* Gradiente de fondo */
background: linear-gradient(135deg, #f9fafb 0%, #f3e8ff 50%, #f9fafb 100%);

/* Elementos */
- Cards: bg-white/80 backdrop-blur-sm
- Badges: purple-600
- Buttons: blue-600 hover:blue-700
- Icons: purple-600 bg-purple-100
```

### Empleador Theme

```css
/* Gradiente de fondo */
background: linear-gradient(135deg, #f9fafb 0%, #ffedd5 50%, #f9fafb 100%);

/* Elementos */
- Cards: bg-white/80 backdrop-blur-sm
- Badges: orange-600
- Buttons: blue-600 hover:blue-700
- Icons: orange-600 bg-orange-100
```

---

## ✅ Checklist de Componentes

Al crear un nuevo componente, verificar:

- [ ] ✅ Responsive (móvil → tablet → desktop)
- [ ] ✅ Accesible (ARIA, keyboard navigation)
- [ ] ✅ Hover states
- [ ] ✅ Focus states
- [ ] ✅ Loading states
- [ ] ✅ Error states
- [ ] ✅ Empty states
- [ ] ✅ Transiciones suaves
- [ ] ✅ Colores consistentes con el tema
- [ ] ✅ Espaciado consistente
- [ ] ✅ Tipografía apropiada

---

## 🎯 Mejores Prácticas

### 1. Usar Clases de Tailwind

```tsx
// ✅ Bueno
<div className="px-4 sm:px-6 lg:px-8">

// ❌ Malo
<div style={{padding: '16px'}}>
```

### 2. Componentes Reutilizables

```tsx
// ✅ Bueno - Componente reutilizable
export function StatCard({ icon: Icon, label, value, color }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className={`w-12 h-12 rounded-xl ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
        <p className="text-3xl">{value}</p>
        <p className="text-sm text-gray-600">{label}</p>
      </CardContent>
    </Card>
  );
}
```

### 3. Mobile-First

```tsx
// ✅ Bueno - Mobile first
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

// ❌ Malo - Desktop first
<div className="grid grid-cols-4 sm:grid-cols-2 mobile:grid-cols-1">
```

---

<div align="center">
  <p><strong>Maynas Conecta</strong> Design System v1.0</p>
  <p>Hecho con ❤️ para la Amazonía Peruana</p>
</div>
