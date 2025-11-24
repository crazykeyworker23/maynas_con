# 📏 Guía de Padding Mínimo - Maynas Conecta

## 🎯 Objetivo

Asegurar que **todo el contenido** de la aplicación tenga un **padding mínimo** en los costados para evitar que toque los bordes de la pantalla, especialmente en dispositivos móviles.

---

## ✅ Cambios Implementados

### 1. **Estilos Globales** (`/styles/globals.css`)

Se agregó un padding mínimo global:

```css
@layer base {
  /* Padding mínimo global para evitar que el contenido toque los bordes */
  #root {
    @apply min-h-screen;
  }
  
  /* Asegurar padding mínimo en todos los contenedores principales */
  .app-container {
    @apply px-4 sm:px-6 lg:px-8;
  }
}
```

### 2. **Header Component** (`/components/Header.tsx`)

Se actualizó el container del header:

```tsx
// ANTES
<div className="container flex h-16 items-center justify-between">

// DESPUÉS
<div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
```

### 3. **Todos los Dashboards**

Los siguientes componentes ya incluyen padding responsive:

#### ✅ Dashboard Administrador
- `/components/administrador/DashboardAdmin.tsx`

```tsx
<div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
```

#### ✅ Dashboard Postulante
- `/components/postulante/BusquedaEmpleos.tsx`
- `/components/postulante/MisPostulaciones.tsx`
- `/components/postulante/MiPerfil.tsx`

```tsx
<div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
```

#### ✅ Dashboard Empleador
- `/components/empleador/PanelEmpleador.tsx`
- `/components/empleador/MisOfertas.tsx`
- `/components/empleador/GestionCandidatos.tsx`
- `/components/empleador/PerfilEmpresa.tsx`

```tsx
<div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
```

---

## 📱 Valores de Padding por Breakpoint

### Horizontal (px-X)

| Breakpoint | Clase Tailwind | Valor | Dispositivo |
|------------|---------------|-------|-------------|
| Mobile | `px-4` | 16px | < 640px |
| Tablet | `sm:px-6` | 24px | ≥ 640px |
| Desktop | `lg:px-8` | 32px | ≥ 1024px |

### Vertical (py-X)

| Breakpoint | Clase Tailwind | Valor | Dispositivo |
|------------|---------------|-------|-------------|
| Mobile | `py-6` | 24px | < 640px |
| Tablet | `sm:py-8` | 32px | ≥ 640px |
| Desktop | `lg:py-12` | 48px | ≥ 1024px |

---

## 🎨 Patrón de Implementación

### ✅ Correcto - Container Responsive

```tsx
<div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
    {/* Contenido aquí */}
  </div>
</div>
```

### ❌ Incorrecto - Sin Padding

```tsx
<div className="min-h-screen">
  <div className="container">
    {/* El contenido puede tocar los bordes en móvil */}
  </div>
</div>
```

### ❌ Incorrecto - Padding Fijo

```tsx
<div className="px-8"> {/* Solo 32px en todos los tamaños */}
  {/* No se adapta a móviles */}
</div>
```

---

## 🔧 Componentes con Padding Implementado

### ✅ Componentes Principales

1. **Header** - `px-4 sm:px-6 lg:px-8`
2. **LandingPage** - Debe tener padding en sus secciones
3. **BuscarEmpleoPage** - Debe tener padding
4. **RecursosPage** - Debe tener padding
5. **NosotrosPage** - Debe tener padding

### ✅ Dashboards

6. **DashboardAdmin** - `px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12`
7. **BusquedaEmpleos** - `px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12`
8. **MisPostulaciones** - `px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12`
9. **MiPerfil** - `px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12`
10. **PanelEmpleador** - `px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12`
11. **MisOfertas** - `px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12`
12. **GestionCandidatos** - `px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12`
13. **PerfilEmpresa** - `px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12`

---

## 📝 Checklist para Nuevos Componentes

Al crear un nuevo componente de página completa, verificar:

- [ ] ✅ Container principal tiene `mx-auto` para centrar
- [ ] ✅ Container tiene `px-4 sm:px-6 lg:px-8` para padding horizontal responsive
- [ ] ✅ Container tiene `py-6 sm:py-8 lg:py-12` para padding vertical responsive
- [ ] ✅ El contenido se ve bien en móvil (320px)
- [ ] ✅ El contenido se ve bien en tablet (768px)
- [ ] ✅ El contenido se ve bien en desktop (1024px+)
- [ ] ✅ No hay scroll horizontal en ningún breakpoint

---

## 🎯 Ejemplos de Uso

### 1. Página Completa

```tsx
export function MiComponente() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      {/* Container con padding responsive */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-8">Título</h1>
        
        {/* Grid responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Cards */}
        </div>
      </div>
    </div>
  );
}
```

### 2. Sección con Max Width

```tsx
export function SeccionLimitada() {
  return (
    <div className="w-full">
      {/* Container con max-width y padding */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-4xl">
        <p>Contenido con ancho máximo limitado</p>
      </div>
    </div>
  );
}
```

### 3. Card Interna (NO necesita padding de container)

```tsx
export function MiCard() {
  return (
    <Card className="shadow-lg">
      {/* Las cards ya tienen su propio padding interno */}
      <CardContent className="p-4 sm:p-6">
        <p>Contenido de la card</p>
      </CardContent>
    </Card>
  );
}
```

---

## 🚨 Errores Comunes a Evitar

### ❌ Error 1: Olvidar el padding horizontal

```tsx
// MAL - Sin padding
<div className="container mx-auto py-6">
  <p>El contenido toca los bordes en móvil</p>
</div>

// BIEN - Con padding horizontal
<div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
  <p>El contenido tiene espacio en todos los lados</p>
</div>
```

### ❌ Error 2: Padding fijo no responsive

```tsx
// MAL - Padding fijo
<div className="px-8 py-8">
  <p>Demasiado padding en móvil, poco en desktop</p>
</div>

// BIEN - Padding responsive
<div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
  <p>Padding apropiado para cada tamaño</p>
</div>
```

### ❌ Error 3: Olvidar mx-auto

```tsx
// MAL - No centrado
<div className="container px-4">
  <p>No está centrado en pantallas grandes</p>
</div>

// BIEN - Centrado
<div className="container mx-auto px-4">
  <p>Siempre centrado</p>
</div>
```

---

## 🔍 Verificación Visual

### Herramientas de Desarrollo

1. **Inspeccionar en DevTools**
   - Abrir Chrome DevTools (F12)
   - Activar "Device Toolbar" (Ctrl+Shift+M)
   - Probar en diferentes tamaños: 320px, 768px, 1024px, 1440px

2. **Breakpoints a Probar**
   - 📱 iPhone SE (375px)
   - 📱 iPhone 12 Pro (390px)
   - 📱 iPad Mini (768px)
   - 💻 Desktop (1024px)
   - 💻 Desktop HD (1440px)

3. **Verificar que NO hay:**
   - ❌ Scroll horizontal
   - ❌ Contenido cortado
   - ❌ Texto pegado a los bordes
   - ❌ Botones que tocan los bordes

4. **Verificar que SÍ hay:**
   - ✅ Espacio en los costados
   - ✅ Contenido legible
   - ✅ Layout balanceado
   - ✅ Adaptación suave entre breakpoints

---

## 📊 Tabla Resumen de Padding

| Contexto | Móvil | Tablet | Desktop |
|----------|-------|--------|---------|
| **Container Horizontal** | 16px | 24px | 32px |
| **Container Vertical** | 24px | 32px | 48px |
| **Card Interna** | 16px | 24px | 24px |
| **Diálogo** | 16px | 24px | 24px |
| **Gaps entre elementos** | 12px | 16px | 24px |

---

## 🎓 Reglas de Oro

### 1. **Siempre usar padding responsive**
```tsx
px-4 sm:px-6 lg:px-8
```

### 2. **Combinar con container y mx-auto**
```tsx
container mx-auto px-4 sm:px-6 lg:px-8
```

### 3. **Padding vertical también responsive**
```tsx
py-6 sm:py-8 lg:py-12
```

### 4. **Mobile-first approach**
```tsx
// Empieza con móvil, luego escala
px-4 → sm:px-6 → lg:px-8
```

---

## 🔄 Consistencia en Toda la App

**IMPORTANTE:** Todos los componentes de página completa deben usar el mismo patrón:

```tsx
<div className="min-h-screen bg-[tu-gradiente]">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
    {/* Tu contenido aquí */}
  </div>
</div>
```

Esto asegura:
- ✅ Consistencia visual
- ✅ Experiencia uniforme
- ✅ Fácil mantenimiento
- ✅ Código predecible

---

## 📚 Referencias

- **Tailwind Spacing**: https://tailwindcss.com/docs/padding
- **Responsive Design**: https://tailwindcss.com/docs/responsive-design
- **Container**: https://tailwindcss.com/docs/container

---

<div align="center">
  <p><strong>Maynas Conecta</strong> - Padding Guide v1.0</p>
  <p>Hecho con ❤️ para una experiencia visual perfecta</p>
</div>
